// Shared helpers for unslopsite scripts. Node 18+.
import { createRequire } from 'node:module';
import { pathToFileURL, fileURLToPath } from 'node:url';
import fs from 'node:fs';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));

export const INSTALL_HINT = `Playwright is not installed.
Install it in your project (one time):
  npm i -D playwright
  npx playwright install chromium
Or set CHROME_PATH to an installed Chrome/Chromium.
No Node at all? Use the manual checklist in references/qa-checklist.md.`;

/** Load Playwright from: the skill folder, the current project, or global node_modules. */
export async function loadPlaywright() {
  const bases = [path.join(here, 'x.js'), path.join(process.cwd(), 'x.js')];
  if (process.env.NODE_PATH) for (const p of process.env.NODE_PATH.split(path.delimiter)) bases.push(path.join(p, 'x.js'));
  // Prefer a full 'playwright' install anywhere (it matches its own downloaded browsers/ffmpeg) over a bare core.
  for (const name of ['playwright', 'playwright-core']) {
    for (const base of bases) {
      try {
        const req = createRequire(base);
        const resolved = req.resolve(name);
        const mod = await import(pathToFileURL(resolved).href);
        return mod.default ?? mod;
      } catch { /* try next */ }
    }
  }
  return null;
}

/** Launch Chromium; falls back to an installed Chrome if Playwright's browser is missing. */
export async function launch(pw) {
  const args = ['--no-sandbox', '--disable-dev-shm-usage', '--hide-scrollbars'];
  const tries = [];
  if (process.env.CHROME_PATH) tries.push({ executablePath: process.env.CHROME_PATH });
  tries.push({});
  tries.push({ channel: 'chrome' });
  for (const p of ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    'C:/Program Files/Google/Chrome/Application/chrome.exe']) {
    if (fs.existsSync(p)) tries.push({ executablePath: p });
  }
  let lastErr;
  for (const opt of tries) {
    try { return await pw.chromium.launch({ headless: true, args, ...opt }); } catch (e) { lastErr = e; }
  }
  throw new Error(`Could not start a browser.\n${INSTALL_HINT}\nLast error: ${lastErr?.message?.split('\n')[0]}`);
}

/** Turn a CLI target (URL, .html file, or folder with index.html) into a URL. */
export function toUrl(target) {
  if (/^https?:\/\//i.test(target) || target.startsWith('file://')) return target;
  if (/^(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/.test(target)) return 'http://' + target;
  const abs = path.resolve(target);
  if (!fs.existsSync(abs)) throw new Error(`Not found: ${target}`);
  if (fs.statSync(abs).isDirectory()) {
    const idx = path.join(abs, 'index.html');
    if (!fs.existsSync(idx)) throw new Error(`No index.html in ${target}. If it's a framework project, start the dev server and pass its URL (e.g. http://localhost:3000).`);
    return pathToFileURL(idx).href;
  }
  return pathToFileURL(abs).href;
}

export function slug(url) {
  try {
    const u = new URL(url);
    let s;
    if (u.protocol === 'file:') {
      const parts = decodeURIComponent(u.pathname).split('/').filter(Boolean);
      const base = (parts.pop() || 'page').replace(/\.html?$/, '');
      s = base === 'index' ? (parts.pop() || 'home') : base;
    } else s = u.pathname.replace(/\/$/, '') || 'home';
    s = s.replace(/^\//, '').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase();
    return s || 'home';
  } catch { return 'page'; }
}

/** Tiny argv parser: positional args + --flag value / --flag. */
export function parseArgs(argv, booleans = []) {
  const out = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const key = a.slice(2);
      if (booleans.includes(key) || i + 1 >= argv.length || argv[i + 1].startsWith('--')) out[key] = true;
      else out[key] = argv[++i];
    } else out._.push(a);
  }
  return out;
}

/** Wait for the page to settle: network idle (bounded), fonts, a short extra delay for loaders. */
export async function settle(page, extraMs = 1200) {
  try { await page.waitForLoadState('networkidle', { timeout: 15000 }); } catch { /* keep going */ }
  try { await page.evaluate(() => document.fonts && document.fonts.ready); } catch {}
  await page.waitForTimeout(extraMs);
}

/** Try to dismiss cookie/consent banners. Returns true if something was clicked. */
export async function dismissConsent(page) {
  return page.evaluate(() => {
    const re = /^(accept|accept all|allow all|agree|i agree|got it|ok|okay|reject|reject all|decline|only necessary|necessary only|সম্মত|ঠিক আছে)$/i;
    const scope = [...document.querySelectorAll('[id*="cookie" i],[class*="cookie" i],[id*="consent" i],[class*="consent" i],[id*="gdpr" i],[class*="gdpr" i],[aria-label*="cookie" i]')];
    const candidates = scope.length ? scope.flatMap(s => [...s.querySelectorAll('button,a,[role=button]')]) : [];
    const btn = candidates.find(b => re.test((b.innerText || '').trim()));
    if (btn) { btn.click(); return true; }
    return false;
  });
}

export function ensureDir(d) { fs.mkdirSync(d, { recursive: true }); return d; }
