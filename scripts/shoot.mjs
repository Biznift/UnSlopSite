#!/usr/bin/env node
// Screenshot a page at desktop (1440x900) and phone (390x844) widths, and check for
// horizontal overflow, console errors, failed requests and broken images.
//
// Usage:
//   node scripts/shoot.mjs <url | file.html | folder> [more targets...] [--out .unslopsite/shots]
//        [--widths 1440,390] [--no-full] [--wait 1200] [--json] [--scale 2] [--reduced-motion] [--video] [--slices]
//   --slices           also save one screenshot per screen height (<name>-<w>-slice-NN.png, max 12). Full-page shots
//                      shrink to a thumbnail when you look at them; slices show detail at real size (self-critique.md).
//   --scale N          device scale for phone widths (default 2, like a real phone). 390px shots are therefore
//                      780px wide on disk; that is expected. Use --scale 1 for 390px-wide files.
//   --reduced-motion   emulate prefers-reduced-motion: reduce (files get a "-reduced" suffix).
//   --video            also record <name>-motion.webm at the first width: first screen for 5s (--video-hold ms),
//                      then a slow scroll. Needs Playwright's ffmpeg once: npx playwright install ffmpeg
// Full-page captures scroll slowly (so scroll reveals run), then jump motion to its end state
// (window.SiteMotion.finish(), finished CSS animations, scroll-driven timelines frozen at the end) and report
// anything that is still invisible: that is content some visitors may never see.
// Needs: Node 18+ and Playwright (npm i -D playwright && npx playwright install chromium).
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { loadPlaywright, launch, toUrl, slug, parseArgs, settle, dismissConsent, ensureDir, INSTALL_HINT } from './_lib.mjs';

const args = parseArgs(process.argv.slice(2), ['no-full', 'json', 'help', 'reduced-motion', 'video', 'slices']);
if (args.help || !args._.length) {
  console.log('Usage: node scripts/shoot.mjs <url|file.html|folder> [...] [--out dir] [--widths 1440,390] [--no-full] [--wait ms] [--json] [--scale 2] [--reduced-motion] [--video]');
  process.exit(args.help ? 0 : 2);
}
// ffprobe check: a recording that is empty, black or 0 s long is worse than none. Needs ffprobe on PATH; skipped otherwise.
function checkVideo(file) {
  try {
    const out = execFileSync('ffprobe', ['-v', 'error', '-count_frames', '-select_streams', 'v:0', '-show_entries', 'stream=nb_read_frames,width,height:format=duration,size', '-of', 'json', file], { encoding: 'utf8' });
    const j = JSON.parse(out); const st = (j.streams || [])[0] || {}; const dur = +((j.format || {}).duration || 0); const frames = +(st.nb_read_frames || 0);
    const ok = dur >= 2 && frames >= 30 && +(j.format || {}).size > 20000;
    return { ok, seconds: +dur.toFixed(1), frames, size: `${st.width}x${st.height}`, note: ok ? 'video looks valid' : 'video is too short, empty or broken: re-record before handing it over' };
  } catch (e) { return { ok: null, note: 'ffprobe not found or failed; open the video once yourself before sharing it' }; }
}
const outDir = ensureDir(path.resolve(args.out || '.unslopsite/shots'));
const widths = String(args.widths || '1440,390').split(',').map(Number).filter(Boolean);
const heights = { 1440: 900, 1280: 800, 390: 844, 375: 812, 768: 1024 };
const extraWait = Number(args.wait || 1200);
const phoneScale = Number(args.scale || 2);
const reduced = !!args['reduced-motion'];
const sfx = reduced ? '-reduced' : '';

const pw = await loadPlaywright();
if (!pw) { console.error(INSTALL_HINT); process.exit(3); }
let browser;
try { browser = await launch(pw); } catch (e) { console.error(e.message); process.exit(3); }

const report = { createdAt: new Date().toISOString(), outDir, pages: [] };
let loadFailures = 0;
const usedNames = new Set();

for (const target of args._) {
  let url;
  try { url = toUrl(target); } catch (e) { console.error(e.message); loadFailures++; continue; }
  let name = slug(url);
  if (usedNames.has(name)) { let i = 2; while (usedNames.has(`${name}-${i}`)) i++; name = `${name}-${i}`; }
  usedNames.add(name);
  const pageReport = { target, url, name, viewports: [] };

  for (const w of widths) {
    const h = heights[w] || Math.round(w * 0.625);
    const mobile = w < 600;
    const ctx = await browser.newContext({
      viewport: { width: w, height: h }, deviceScaleFactor: mobile ? phoneScale : 1, isMobile: mobile, hasTouch: mobile, reducedMotion: reduced ? 'reduce' : 'no-preference',
      userAgent: mobile ? 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1' : undefined,
    });
    const page = await ctx.newPage();
    const consoleErrors = [], failedRequests = [];
    page.on('console', m => { if (m.type() === 'error') consoleErrors.push(m.text().slice(0, 300)); });
    page.on('pageerror', e => consoleErrors.push(('Uncaught: ' + e.message).slice(0, 300)));
    page.on('requestfailed', r => failedRequests.push(`${r.failure()?.errorText || 'failed'} ${r.url().slice(0, 200)}`));
    page.on('response', r => { if (r.status() >= 400) failedRequests.push(`${r.status()} ${r.url().slice(0, 200)}`); });

    const vp = { width: w, height: h, deviceScaleFactor: mobile ? phoneScale : 1, reducedMotion: reduced, files: {} };
    try {
      const resp = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
      vp.status = resp ? resp.status() : null;
      await settle(page, extraWait);

      const first = path.join(outDir, `${name}-${w}${sfx}.png`);
      await page.screenshot({ path: first });
      vp.files.firstScreen = first;

      const dismissed = await dismissConsent(page).catch(() => false);
      vp.consentBannerDismissed = dismissed;
      if (dismissed) {
        await page.waitForTimeout(600);
        const clean = path.join(outDir, `${name}-${w}${sfx}-no-banner.png`);
        await page.screenshot({ path: clean });
        vp.files.firstScreenNoBanner = clean;
      }

      const checks = await page.evaluate(() => {
        const vw = window.innerWidth;
        const doc = document.documentElement;
        const overflowPx = Math.max(doc.scrollWidth, document.body ? document.body.scrollWidth : 0) - vw;
        const offenders = [];
        if (overflowPx > 1) {
          for (const el of document.querySelectorAll('body *')) {
            const r = el.getBoundingClientRect();
            if (r.width > 0 && r.right > vw + 1) {
              const cs = getComputedStyle(el);
              if (cs.position === 'fixed' || cs.visibility === 'hidden') continue;
              const id = el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (el.classList.length ? '.' + [...el.classList].slice(0, 2).join('.') : '');
              offenders.push(`${id} (right edge ${Math.round(r.right)}px)`);
              if (offenders.length >= 8) break;
            }
          }
        }
        const brokenImages = [...document.images].filter(i => i.complete && i.naturalWidth === 0 && (i.currentSrc || i.src)).map(i => (i.currentSrc || i.src).slice(0, 160));
        const h1 = document.querySelector('h1');
        const hr = h1 ? h1.getBoundingClientRect() : null;
        // Main button: the first prominent link/button in the first screen outside the nav, OR any first-screen
        // link/button whose words are an action (incl. Explore, Message, Read, Contact, Visit, Talk, Watch, Subscribe).
        const ctaRe = /start|try|get|sign ?up|join|book|download|demo|buy|install|copy|explore|message|read|contact|visit|see |view|talk|chat|email|hire|subscribe|watch|order|apply|request|শুরু|যোগ|ডাউনলোড|দেখুন|যোগাযোগ|মেসেজ|পড়ুন/i;
        const inFirst = (b) => { const r = b.getBoundingClientRect(); const cs = getComputedStyle(b); return r.width > 40 && r.height >= 20 && r.top >= 0 && r.bottom <= window.innerHeight && cs.visibility !== 'hidden' && Number(cs.opacity) > 0.1; };
        const buttonLike = (b) => { const cs = getComputedStyle(b); const bg = cs.backgroundColor; const filled = bg && !/rgba\(0, 0, 0, 0\)|transparent/.test(bg); const bordered = parseFloat(cs.borderTopWidth) >= 1 && cs.borderTopStyle !== 'none'; return (filled || bordered) && b.getBoundingClientRect().height >= 32; };
        const cands = [...document.querySelectorAll('a[href],button')].filter(b => (b.innerText || '').trim() && inFirst(b));
        const outsideNav = cands.filter(b => !b.closest('nav'));
        const cta = outsideNav.find(b => buttonLike(b)) || outsideNav.find(b => ctaRe.test(b.innerText)) || cands.find(b => buttonLike(b) && ctaRe.test(b.innerText));
        const smallTargets = [...document.querySelectorAll('a,button,input,select,[role=button]')].filter(el => {
          const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && (r.width < 24 || r.height < 24) && !el.closest('p,li,td,label') && (el.innerText || el.value || el.getAttribute('aria-label'));
        }).length;
        return {
          horizontalOverflowPx: Math.max(0, Math.round(overflowPx)), overflowElements: offenders, brokenImages,
          h1Visible: !!(hr && hr.top < window.innerHeight && hr.bottom > 0), h1Text: h1 ? h1.innerText.trim().slice(0, 140) : null,
          ctaInFirstScreen: cta ? cta.innerText.trim().slice(0, 60) : null,
          tapTargetsUnder24px: smallTargets,
          pageHeight: doc.scrollHeight,
        };
      });
      Object.assign(vp, checks);

      if (!args['no-full']) {
        const full = path.join(outDir, `${name}-${w}${sfx}-full.png`);
        // Scroll through slowly (60% of a screen every 160ms) so lazy images load and scroll reveals run.
        await page.evaluate(async () => {
          const step = Math.max(300, Math.round(window.innerHeight * 0.6));
          for (let y = 0; y < document.documentElement.scrollHeight; y += step) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 160)); }
          window.scrollTo(0, document.documentElement.scrollHeight); await new Promise(r => setTimeout(r, 400));
        });
        // Jump motion to its end state, then list content that is STILL invisible (a real problem for visitors).
        vp.motion = await page.evaluate(async () => {
          try { window.SiteMotion && window.SiteMotion.finish && window.SiteMotion.finish(); } catch {}
          const st = document.createElement('style'); st.dataset.shoot = '';
          st.textContent = '@supports (animation-timeline: view()) { *, *::before, *::after { animation-timeline: auto !important; } }';
          document.head.appendChild(st);
          await new Promise(r => setTimeout(r, 50));
          let finished = 0;
          for (const a of document.getAnimations()) { try { const t = a.effect && a.effect.getTiming(); if (t && t.iterations !== Infinity) { a.finish(); finished++; } } catch {} }
          await new Promise(r => setTimeout(r, 700));
          const hidden = [];
          for (const el of document.querySelectorAll('main *, section *, h1, h2, h3, p')) {
            if (!(el.innerText || '').trim() || el.closest('[aria-hidden="true"],[hidden],details:not([open]),[role=tabpanel][hidden]')) continue;
            const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2) continue;
            const cs = getComputedStyle(el);
            if (Number(cs.opacity) < 0.05 && !hidden.some(h => h.el.contains(el))) hidden.push({ el, label: el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/)[0] : '') + ': ' + el.innerText.trim().replace(/\s+/g, ' ').slice(0, 50) });
          }
          window.scrollTo(0, 0); await new Promise(r => setTimeout(r, 300));
          return { animationsFinished: finished, siteMotionApi: !!window.SiteMotion, stillInvisible: hidden.slice(0, 10).map(h => h.label), stillInvisibleCount: hidden.length };
        });
        const pageHeight = await page.evaluate(() => document.documentElement.scrollHeight);
        const height = Math.min(pageHeight, 16000);
        // A full-page capture stretches the viewport, so fixed/sticky bars would float mid-page. Pin them to where a visitor
        // first sees them (top bars at the top, bottom bars hidden), capture, then restore so the slices stay true.
        const pinned = await page.evaluate(() => {
          const changed = [];
          for (const el of document.querySelectorAll('body *')) {
            const cs = getComputedStyle(el); if (cs.position !== 'fixed' && cs.position !== 'sticky') continue;
            const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2) continue;
            changed.push([el, el.getAttribute('style')]);
            if (cs.position === 'sticky') el.style.setProperty('position', 'relative', 'important');
            else if (r.top < window.innerHeight / 2) { el.style.setProperty('position', 'absolute', 'important'); el.style.setProperty('top', (r.top + window.scrollY) + 'px', 'important'); el.style.setProperty('bottom', 'auto', 'important'); }
            else el.style.setProperty('visibility', 'hidden', 'important');
          }
          window.__shootPinned = changed; return changed.length;
        });
        await page.screenshot({ path: full, fullPage: height === pageHeight, clip: height === pageHeight ? undefined : { x: 0, y: 0, width: w, height } });
        await page.evaluate(() => { for (const [el, s] of window.__shootPinned || []) { if (s === null) el.removeAttribute('style'); else el.setAttribute('style', s); } delete window.__shootPinned; });
        vp.files.fullPage = full; vp.pinnedBars = pinned;
        if (args.slices) {
          vp.files.slices = [];
          const n = Math.min(12, Math.ceil(pageHeight / h));
          for (let i = 0; i < n; i++) {
            await page.evaluate(y => window.scrollTo(0, y), i * h); await page.waitForTimeout(450);
            const f = path.join(outDir, `${name}-${w}${sfx}-slice-${String(i + 1).padStart(2, '0')}.png`);
            await page.screenshot({ path: f }); vp.files.slices.push(f);
          }
          await page.evaluate(() => window.scrollTo(0, 0));
        }
      }
    } catch (e) {
      vp.error = e.message.split('\n')[0];
      loadFailures++;
    }
    vp.consoleErrors = [...new Set(consoleErrors)].slice(0, 20);
    vp.failedRequests = [...new Set(failedRequests)].slice(0, 20);
    pageReport.viewports.push(vp);
    await ctx.close();
  }
  if (args.video) {
    const w = widths[0], h = heights[w] || Math.round(w * 0.625), mobile = w < 600;
    const vdir = ensureDir(path.join(outDir, '.video-tmp'));
    const vw = Math.min(w, 1280), vh = Math.round(vw * h / w);
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, isMobile: mobile, hasTouch: mobile, reducedMotion: reduced ? 'reduce' : 'no-preference', recordVideo: { dir: vdir, size: { width: vw, height: vh } } });
    let page;
    try { page = await ctx.newPage(); } catch (e) {
      pageReport.videoError = /ffmpeg/i.test(e.message) ? 'video needs Playwright\'s ffmpeg: run "npx playwright install ffmpeg" once, then retry' : e.message.split('\n')[0];
      await ctx.close(); fs.rmSync(vdir, { recursive: true, force: true }); report.pages.push(pageReport); continue;
    }
    try {
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
      await settle(page, 300);
      await page.waitForTimeout(Number(args['video-hold'] || 5000));
      // Slow, even scroll from top to bottom (about 2.2s per 1000px, 8-24s total), pausing briefly at each screen.
      await page.evaluate(async () => {
        const end = document.documentElement.scrollHeight - innerHeight; const stepPx = innerHeight * 0.8;
        for (let y = 0; y < end; ) { const to = Math.min(end, y + stepPx); const t0 = performance.now(), d = 900;
          await new Promise(res => { const f = (t) => { const p = Math.min((t - t0) / d, 1); const e = 1 - Math.pow(1 - p, 3); scrollTo(0, y + (to - y) * e); p < 1 ? requestAnimationFrame(f) : res(); }; requestAnimationFrame(f); });
          y = to; await new Promise(r => setTimeout(r, 1400)); }
      });
      await page.waitForTimeout(800);
    } catch (e) { pageReport.videoError = e.message.split('\n')[0]; }
    const video = page.video(); await ctx.close();
    if (video) { const dest = path.join(outDir, `${name}${sfx}-motion.webm`); try { await video.saveAs(dest); pageReport.video = dest; } catch (e) { pageReport.videoError = e.message; } }
    if (pageReport.video) pageReport.videoCheck = checkVideo(pageReport.video);
    fs.rmSync(vdir, { recursive: true, force: true });
  }
  report.pages.push(pageReport);
}
await browser.close();
fs.writeFileSync(path.join(outDir, 'shoot-report.json'), JSON.stringify(report, null, 2));

if (args.json) console.log(JSON.stringify(report, null, 2));
else {
  for (const p of report.pages) {
    console.log(`\n== ${p.target}`);
    for (const v of p.viewports) {
      if (v.error) { console.log(`  ${v.width}px  ERROR: ${v.error}`); continue; }
      const issues = [];
      if (v.horizontalOverflowPx) issues.push(`sideways scroll by ${v.horizontalOverflowPx}px: ${v.overflowElements.join(', ')}`);
      if (!v.h1Visible) issues.push('H1 not visible in first screen');
      if (!v.ctaInFirstScreen) issues.push('no obvious main button in first screen');
      if (v.brokenImages.length) issues.push(`${v.brokenImages.length} broken image(s): ${v.brokenImages.slice(0, 3).join(', ')}`);
      if (v.consoleErrors.length) issues.push(`${v.consoleErrors.length} console error(s): ${v.consoleErrors[0]}`);
      if (v.failedRequests.length) issues.push(`${v.failedRequests.length} failed request(s): ${v.failedRequests[0]}`);
      if (v.tapTargetsUnder24px && v.width < 600) issues.push(`${v.tapTargetsUnder24px} tap target(s) smaller than 24px`);
      if (v.motion && v.motion.stillInvisibleCount) issues.push(`${v.motion.stillInvisibleCount} element(s) still invisible after scrolling and finishing animations (content some visitors never see): ${v.motion.stillInvisible.slice(0, 3).join(' | ')}`);
      if (v.consentBannerDismissed) issues.push('a cookie/consent banner was showing on load (check it does not cover the headline or button)');
      console.log(`  ${v.width}px  ${issues.length ? 'CHECK:' : 'OK'}`);
      for (const i of issues) console.log(`     - ${i}`);
      if (v.deviceScaleFactor > 1) console.log(`     note: ${v.width}px shots are saved at ${v.deviceScaleFactor}x (${v.width * v.deviceScaleFactor}px wide), like a real phone screen.`);
      console.log(`     files: ${Object.values(v.files).flat().map(f => path.relative(process.cwd(), f)).join(', ')}`);
    }
    if (p.video) console.log(`  video: ${path.relative(process.cwd(), p.video)}`);
    if (p.videoError) console.log(`  video failed: ${p.videoError}`);
    if (p.videoCheck) console.log(`  video check: ${p.videoCheck.note}${p.videoCheck.seconds ? ` (${p.videoCheck.seconds}s, ${p.videoCheck.frames} frames, ${p.videoCheck.size})` : ''}`);
  }
  console.log(`\nReport: ${path.relative(process.cwd(), path.join(outDir, 'shoot-report.json'))}`);
  console.log('Next: open the screenshots and review them with references/qa-checklist.md §2.');
}
process.exit(loadFailures ? 1 : 0);
