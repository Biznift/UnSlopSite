// Builds every page from data.mjs so each fact lives in one place. Run: node src/build.mjs (from site/).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { clinic as C, dentists, prices, faq, taka } from './data.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://nirbhoy-dental.example';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const waLink = text => `https://wa.me/${C.wa}?text=${encodeURIComponent(text)}`;
const ico = {
  wa: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 2.2A9.7 9.7 0 0 0 3.7 16.9L2.3 21.7l4.9-1.3A9.7 9.7 0 1 0 12 2.2Zm0 17.7a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 19.9Zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8.9c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.6.3 2.7 2.7 0 0 0-.9 2c0 1.2.9 2.4 1 2.5.1.2 1.8 2.7 4.3 3.8 1.6.7 2.2.8 3 .6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.5-.3Z"/></svg>',
  call: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h3.2l1.6 4.4-2.1 1.3a11.5 11.5 0 0 0 7.6 7.6l1.3-2.1L21 15.8V19a2 2 0 0 1-2.2 2A17 17 0 0 1 3 5.2 2 2 0 0 1 5 3Z"/></svg>',
};
const favicon = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#0C5A47"/><rect x="6" y="11" width="20" height="10" rx="3" fill="#F2BC38"/></svg>')}`;
const hoursText = C.hours.map(([d, a, b]) => `${d.slice(0, 3)} ${a}–${b}`).join(', ');

const ld = (extra = {}) => JSON.stringify({
  '@context': 'https://schema.org', '@type': 'Dentist', name: C.name + ' (fictional sample)', url: SITE + '/',
  telephone: C.phone, priceRange: '৳800–৳1,60,000', currenciesAccepted: 'BDT', paymentAccepted: C.pay.join(', '),
  address: { '@type': 'PostalAddress', streetAddress: C.street, addressLocality: `${C.area}, ${C.city}`, postalCode: C.postcode, addressCountry: 'BD' },
  openingHoursSpecification: C.hours.map(([d, a, b]) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: d, opens: a, closes: b })),
  availableLanguage: ['bn', 'en'], ...extra,
});

function head({ title, desc, pathName, lang = 'en', depth = 0, extraLd = '' }) {
  const up = depth ? '../'.repeat(depth) : '';
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE}${pathName}">
<link rel="alternate" hreflang="en" href="${SITE}/"><link rel="alternate" hreflang="bn" href="${SITE}/bn/">
<meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${SITE}/og.png"><meta name="theme-color" content="#0C5A47">
<link rel="icon" href="${favicon}">
<link rel="stylesheet" href="${up}styles.css">
${lang === 'bn' || pathName === '/' ? `<style>@font-face{font-family:"Anek Bangla";src:url(${up}fonts/anek-bangla-sub.woff2) format("woff2");font-weight:400 600;font-display:swap;unicode-range:U+0980-09F2,U+09F4-09FE,U+200C-200D,U+25CC}</style>` : ''}
<script type="application/ld+json">${ld()}</script>${extraLd}
</head>`;
}

function nav(current, depth = 0, lang = 'en') {
  const up = depth ? '../'.repeat(depth) : '';
  const items = lang === 'bn'
    ? [['../treatments.html', 'চিকিৎসা ও দাম'], ['../dentists.html', 'ডেন্টিস্ট'], ['../visit.html', 'ঠিকানা ও সময়'], ['../', 'English']]
    : [['treatments.html', 'Treatments & prices'], ['dentists.html', 'Dentists'], ['visit.html', 'Visit & hours'], ['bn/', 'বাংলা']];
  return `<body>
<a class="skip" href="#main">${lang === 'bn' ? 'মূল অংশে যান' : 'Skip to content'}</a>
<div class="sample"><div class="wrap"><span><b>Sample site.</b> ${lang === 'bn' ? 'কাল্পনিক ক্লিনিক: নাম, মানুষ, ঠিকানা ও দাম সব উদাহরণ।' : 'Nirbhoy Dental is a fictional clinic made to test UnSlopSite v4. Names, people, address and prices are examples.'}</span></div></div>
<header class="nav"><div class="wrap">
<a class="brand" href="${lang === 'bn' ? '../' : up || './'}" aria-label="${C.name} home"><svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="7" fill="#0C5A47"/><rect x="6" y="11" width="20" height="10" rx="3" fill="#F2BC38"/></svg><span>${C.name}<small lang="bn">${C.nameBn}</small></span></a>
<nav aria-label="Main"><ul>${items.map(([h, t]) => `<li><a href="${lang === 'bn' ? h : up + h}"${current === h ? ' aria-current="page"' : ''}${/বাংলা|English/.test(t) ? ` class="lang" lang="${t === 'English' ? 'en' : 'bn'}"` : ''}>${t}</a></li>`).join('')}</ul></nav>
<div class="nav-cta"><a class="btn btn-quiet btn-sm" href="tel:${C.tel}">${ico.call}<span>${lang === 'bn' ? 'কল' : 'Call'}</span></a><a class="btn btn-primary btn-sm" href="${lang === 'bn' ? '../book.html' : up + 'book.html'}">${lang === 'bn' ? 'অ্যাপয়েন্টমেন্ট' : 'Book a visit'}</a></div>
</div></header>`;
}

function foot(depth = 0, lang = 'en') {
  const up = depth ? '../'.repeat(depth) : '';
  return `<footer class="foot"><div class="wrap">
<div><h2>${lang === 'bn' ? 'দাম জেনে, সময় ঠিক করে আসুন।' : 'Know the price. Pick the time. Then come in.'}</h2><a class="btn btn-saffron" href="${up}book.html">${lang === 'bn' ? 'অ্যাপয়েন্টমেন্ট নিন' : 'Book a visit'}</a></div>
<div><h3>Visit</h3><p>${esc(C.street)}<br>${C.area}, ${C.city} ${C.postcode}<br>${C.landmark}</p></div>
<div><h3>Hours</h3><p>Sat–Thu 10:00–21:00<br>Fri 15:00–21:00<br>Emergency calls until ${C.emergencyUntil}</p></div>
<div><h3>Contact</h3><ul><li><a href="tel:${C.tel}">${C.phone}</a></li><li><a href="${waLink('Hello Nirbhoy Dental, I would like to book a check-up.')}">WhatsApp</a></li><li><a href="${up}treatments.html">Treatments & prices</a></li><li><a href="${up}dentists.html">Dentists</a></li></ul></div>
<div class="legal"><span>© <span id="y">2026</span> ${C.name}, a fictional clinic. Sample registration numbers. Not medical advice.</span><span><a href="${up}privacy.html">Privacy</a> · <a href="${up}privacy.html#terms">Terms</a> · <a href="${up}sitemap.xml">Sitemap</a></span></div>
</div></footer>
<script>document.getElementById('y').textContent=new Date().getFullYear()</script>`;
}

// ---------- The board (hero) ----------
const times = ['16:00', '16:40', '17:20', '18:00', '18:40', '19:20', '20:00', '20:40'];
const chairs = [
  { who: dentists[0], label: 'Chair 1', states: ['taken', 'off', 'off', 'off', 'off', 'off', 'off', 'off'] },
  { who: dentists[1], label: 'Chair 2', states: ['taken', 'open', 'taken', 'taken', 'open', 'taken', 'held', 'open'] },
  { who: { name: 'Dr. Tanvir Hossain', short: 'Orthodontics' }, label: 'Chair 3', states: ['open', 'taken', 'open', 'taken', 'taken', 'held', 'off', 'off'] },
];
chairs[2].who = dentists[2];
const L = {
  en: { title: "This evening's chairs", day: 'Example day: Saturday · times in 40-minute visits', open: 'Open', booked: 'Booked', held: 'Kept for emergencies', heldShort: 'Emergency', off: 'Not in', pick: 'Pick an open time',
        foot: ['5 open this evening', '2 kept for emergencies', 'Friday clinic 15:00–21:00'], visit: 'Your visit', what: 'What is it for?', time: 'Time', doc: 'Dentist', takes: 'Takes', price: 'Price',
        send: 'Request this time on WhatsApp', call: 'Or call', note: `We confirm on WhatsApp within ${C.replyMinutes} minutes during opening hours. Nothing to pay until you are seen.` },
  bn: { title: 'আজ সন্ধ্যার চেয়ার', day: 'উদাহরণ দিন: শনিবার · প্রতি ভিজিট ৪০ মিনিট', open: 'খালি', booked: 'বুকড', held: 'জরুরি রোগীর জন্য রাখা', heldShort: 'জরুরি', off: 'নেই', pick: 'একটি খালি সময় বেছে নিন',
        foot: ['আজ সন্ধ্যায় ৫টি খালি', '২টি জরুরি রোগীর জন্য', 'শুক্রবার বিকেল ৩টা থেকে রাত ৯টা'], visit: 'আপনার ভিজিট', what: 'কী সমস্যা?', time: 'সময়', doc: 'ডেন্টিস্ট', takes: 'সময় লাগে', price: 'দাম',
        send: 'হোয়াটসঅ্যাপে এই সময় চাই', call: 'অথবা কল করুন', note: 'খোলা থাকার সময় এক ঘণ্টার মধ্যে হোয়াটসঅ্যাপে কনফার্ম করি। দেখানোর আগে কোনো টাকা লাগে না।' },
};
const trBn = { 'Check-up and consultation': 'চেকআপ ও পরামর্শ', 'Scaling and polishing': 'স্কেলিং ও পলিশ', 'Tooth-coloured filling': 'দাঁতের রঙের ফিলিং', 'Root canal, front tooth': 'রুট ক্যানেল, সামনের দাঁত', 'In-clinic whitening': 'দাঁত সাদা করা', 'Metal braces, full course': 'ব্রেসেস, পুরো কোর্স' };
function board(lang = 'en') {
  const l = L[lang];
  const cells = times.map((t, r) => `<div class="t">${t}</div>` + chairs.map((c, i) => {
    const s = c.states[r]; const id = `s${i}${r}`;
    if (s === 'open') return `<label class="slot open"><input type="radio" name="slot" value="${t}|${c.who.name}" id="${id}"${i === 1 && r === 1 ? ' checked' : ''}><span>${t}<em>${l.open}</em></span></label>`;
    if (s === 'held') return `<div class="slot held"><span>${t}<em>${l.heldShort}</em></span></div>`;
    if (s === 'off') return `<div class="slot off"><span>·<em>${l.off}</em></span></div>`;
    return `<div class="slot taken"><span>${t}<em>${l.booked}</em></span></div>`;
  }).join('')).join('');
  const opts = prices.filter(p => ['Check-up and consultation', 'Scaling and polishing', 'Tooth-coloured filling', 'Root canal, front tooth', 'In-clinic whitening', 'Metal braces, full course'].includes(p[1]));
  return `<form class="board" id="board" data-focal="product" aria-labelledby="board-title" action="${waLink('Hello Nirbhoy Dental, I would like to book a check-up.')}" method="get">
<div class="board-main">
<div class="board-head"><div><h2 id="board-title">${l.title}</h2><span class="day">${l.day}</span></div>
<div class="legend" aria-hidden="true"><span><i style="background:#FDF3D6;box-shadow:inset 0 0 0 1px #EBCB72"></i>${l.open}</span><span><i style="background:repeating-linear-gradient(135deg,#F1F3EF 0 4px,#E0E4DD 4px 5px)"></i>${l.booked}</span><span><i style="box-shadow:inset 0 0 0 1px #0C5A47"></i>${l.held}</span></div></div>
<fieldset class="grid-slots"><legend>${l.pick}</legend>
<div></div>${chairs.map(c => `<div class="col-head"><b lang="en">${c.who.name}</b>${lang === 'bn' ? 'চেয়ার ' + '১২৩'[chairs.indexOf(c)] : c.label + ' · ' + c.who.focus.split(',')[0]}</div>`).join('')}
${cells}
</fieldset>
<div class="board-foot">${l.foot.map(x => `<span>${x}</span>`).join('')}</div>
</div>
<div class="board-side" aria-live="polite">
<h3>${l.visit}</h3>
<div><label for="treat">${l.what}</label><select id="treat" name="treat">${opts.map((p, i) => `<option value="${i}" data-price="${p[4]}" data-from="${p[5] ? 1 : 0}" data-time="${p[2]}">${lang === 'bn' ? trBn[p[1]] : p[1]}</option>`).join('')}</select></div>
<div class="pick"><dl><dt>${l.time}</dt><dd id="p-time">16:40</dd><dt>${l.doc}</dt><dd id="p-doc" lang="en">${dentists[1].name}</dd><dt>${l.takes}</dt><dd id="p-len">${prices[0][2]}</dd></dl>
<div class="total"><span class="small" id="p-from">${l.price}</span><b id="p-price">${taka(800)}</b></div></div>
<button class="btn btn-primary" type="submit" name="text" value="Hello Nirbhoy Dental, I would like the 16:40 check-up with ${dentists[1].name}.">${ico.wa}<span>${l.send}</span></button>
<a class="btn btn-quiet" href="tel:${C.tel}">${ico.call}<span>${l.call} <span lang="en">${C.phone}</span></span></a>
<p class="small">${l.note}</p>
</div>
</form>`;
}

const pricesByGroup = () => [...new Set(prices.map(p => p[0]))].map(g => `<table class="pg"><caption><h3>${g}</h3></caption><tbody>${prices.filter(p => p[0] === g).map(p => `<tr><td><div class="pr"><span class="n">${p[1]}</span><span class="p">${p[5] ? '<small>from</small>' : ''}${taka(p[4])}</span><span class="d">${p[6]} · ${p[2]}</span></div></td></tr>`).join('')}</tbody></table>`).join('');

const weekDays = ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const week = d => `<table class="week"><caption class="small" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Days and hours at the clinic</caption><tr>${weekDays.map(w => `<td class="${d.days[w] ? 'on' : ''}"><b>${w}</b>${d.days[w] || 'off'}</td>`).join('')}</tr></table>`;
const docRow = (d, big = false) => `<article class="doc" id="${d.slug}"><div><${big ? 'h2' : 'h3'} class="doc-name">${d.name}</${big ? 'h2' : 'h3'}><p class="deg">${d.deg}</p><p class="reg">${d.reg}</p></div><div><p class="focus">${d.focus}</p><p class="note">${d.note}</p>${big ? `<p class="langs">Speaks ${d.langs}</p>` : ''}</div><div class="week-wrap">${week(d)}<p class="langs">${big ? 'Hours shown are this month’s. Book a specific dentist in the form.' : 'Speaks ' + d.langs}</p></div></article>`;

const mapSvg = `<svg viewBox="0 0 720 540" role="img" aria-labelledby="map-t"><title id="map-t">Schematic map: the clinic is two lanes north of Gulshan 2 circle, near Gulshan Lake (sample location, not to scale)</title>
<rect width="720" height="540" fill="#ECEEE8"/>
<g fill="#E1E5DE"><rect x="40" y="30" width="200" height="120" rx="10"/><rect x="330" y="20" width="150" height="90" rx="10"/><rect x="520" y="40" width="170" height="130" rx="10"/><rect x="30" y="250" width="190" height="110" rx="10"/><rect x="360" y="250" width="140" height="90" rx="10"/></g>
<rect x="540" y="230" width="140" height="80" rx="10" fill="#D9E6DC"/><text x="556" y="276" font-family="Figtree,system-ui" font-size="13" fill="#4B5751">Park (sample)</text>
<path d="M0 410 C140 380 250 440 390 400 S620 340 720 370 V540 H0Z" fill="#CFE0D6"/>
<text x="470" y="470" font-family="Figtree,system-ui" font-size="15" fill="#3F5A4D">Gulshan Lake</text>
<g stroke="#fff" stroke-linecap="round" fill="none"><path d="M0 205 L720 222" stroke-width="22"/><path d="M300 0 L286 540" stroke-width="22"/><path d="M0 115 L720 128" stroke-width="12"/><path d="M520 0 L506 380" stroke-width="12"/><path d="M120 0 L110 380" stroke-width="10"/><path d="M0 330 L560 336" stroke-width="10"/></g>
<text x="20" y="196" font-family="Figtree,system-ui" font-size="13" font-weight="600" fill="#4B5751">Gulshan Avenue</text>
<text x="600" y="150" font-family="Figtree,system-ui" font-size="13" fill="#4B5751">Road 62 (sample)</text>
<circle cx="293" cy="212" r="38" fill="#fff" stroke="#C9D0C8" stroke-width="1.5"/>
<text x="236" y="276" font-family="Figtree,system-ui" font-size="14" font-weight="600" fill="#0F1613">Gulshan 2 circle</text>
<path d="M293 174 L300 140 L392 132" stroke="#0C5A47" stroke-width="3" stroke-dasharray="6 6" fill="none"/>
<g transform="translate(392 132)"><circle r="9" fill="#F2BC38" stroke="#0C5A47" stroke-width="3"/><rect x="16" y="-44" width="168" height="40" rx="8" fill="#0C5A47"/><text x="30" y="-19" font-family="Figtree,system-ui" font-size="15" font-weight="600" fill="#fff">Nirbhoy Dental</text></g>
<text x="300" y="160" font-family="Figtree,system-ui" font-size="12" fill="#0C5A47">2 min walk</text>
<text x="24" y="522" font-family="Figtree,system-ui" font-size="12" fill="#6E7a74">Schematic, not to scale</text>
</svg>`;

// ---------- Pages ----------
const pages = {};
pages['index.html'] = `${head({ title: 'Nirbhoy Dental Gulshan 2: prices and open times (sample)', desc: 'Dental clinic in Gulshan 2, Dhaka (fictional sample): every price on the page, this evening’s open chairs and WhatsApp booking in Bangla or English.', pathName: '/' })}
${nav('', 0)}
<main id="main">
<section class="hero"><div class="wrap">
<div class="hero-top">
<h1>See the price and the free chair before you leave home.</h1>
<div class="hero-side"><p>A dental clinic in Gulshan 2 that puts every price on the page and this evening’s open times on the board below. Pick one and we confirm on WhatsApp within the hour.</p>
<p lang="bn">দাম আর খালি সময় আগেই দেখুন। বাংলা বা ইংরেজিতে হোয়াটসঅ্যাপে বুক করুন।</p>
<p class="small" style="margin-top:14px"><a href="treatments.html">All treatments and prices</a> · <a href="tel:${C.tel}">${C.phone}</a></p></div>
</div>
${board()}
</div></section>

<section class="prices" id="prices" aria-labelledby="prices-t"><div class="wrap">
<div class="prices-head"><div><h2 id="prices-t">Every price, before you sit down.</h2><p class="lead">The dentist’s fee and local anaesthetic are included. X-rays are listed on their own. Before any treatment starts you get the exact amount in writing, and you can stop after the check-up.</p></div>
<a class="btn btn-quiet" href="treatments.html">What each treatment involves</a></div>
<div class="price-groups">${pricesByGroup()}</div>
<p class="small" style="color:var(--night-ink-2)">Sample prices for a fictional clinic, in taka. Pay by ${C.pay.join(', ')}.</p>
</div></section>

<section class="visit" aria-labelledby="visit-t"><div class="wrap">
<div class="visit-head"><h2 id="visit-t">Your first visit, from message to plan.</h2><p class="muted">Most people arrive with one question: what is wrong, and what will it cost. The first visit answers both in about 40 minutes, and nothing else happens unless you agree to it.</p></div>
<ol class="steps">
<li class="step"><figure class="art" aria-label="Example WhatsApp exchange"><div class="bubble me">Hi, is 16:40 today free? Pain in a back tooth.<time>15:52</time></div><div class="bubble">Yes, 16:40 with Dr. Nusrat Jahan is yours. Please bring any old X-rays. Check-up ৳800.<time>16:05</time></div></figure><h3>Message us</h3><p>WhatsApp or call. A person replies within the hour while we are open.</p></li>
<li class="step"><figure class="art"><div class="clock" aria-label="40 minute visit"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="50" fill="none" stroke="#E3EEE9" stroke-width="12"/><circle cx="60" cy="60" r="50" fill="none" stroke="#0C5A47" stroke-width="12" stroke-dasharray="209 314" transform="rotate(-90 60 60)" stroke-linecap="round"/><text x="60" y="58" text-anchor="middle" font-family="Bricolage,system-ui" font-size="28" font-weight="650" fill="#0F1613">40</text><text x="60" y="78" text-anchor="middle" font-family="Figtree,system-ui" font-size="12" fill="#4B5751">minutes</text></svg></div><span class="tag">Exam · X-ray if needed</span></figure><h3>Check-up and X-ray</h3><p>The dentist shows you the X-ray on screen and points at what they see.</p></li>
<li class="step"><figure class="art" aria-label="Example written treatment plan"><b>Written plan · example</b><div class="plan-row"><span>Root canal, lower molar</span><span>${taka(14000)}</span></div><div class="plan-row"><span>X-rays during treatment</span><span>${taka(1000)}</span></div><div class="plan-row"><span>Zirconia crown</span><span>${taka(18000)}</span></div><div class="plan-total"><span>Total, 3 visits</span><span>${taka(33000)}</span></div></figure><h3>A written plan with prices</h3><p>Every step, every amount, how many visits. Take it home and decide.</p></li>
<li class="step"><figure class="art" aria-label="Example reminder message"><div class="bubble">Reminder: tomorrow 18:00, root canal (visit 1 of 2) with Dr. Farhana Kabir. Eat before you come.<time>Tue 19:30</time></div><div class="bubble me">Thank you, see you then.<time>Tue 19:41</time></div></figure><h3>Treatment on your day</h3><p>A reminder the evening before, and a call the day after anything surgical.</p></li>
</ol>
</div></section>

<section class="team" aria-labelledby="team-t"><div class="wrap">
<div class="team-head"><h2 id="team-t">Three dentists, and the days they are in.</h2><a class="btn btn-quiet" href="dentists.html">Full profiles</a></div>
${dentists.map(d => docRow(d)).join('')}
</div></section>

<section class="safety" aria-labelledby="safety-t"><div class="wrap">
<div><h2 id="safety-t">Every instrument has a cycle number.</h2><p class="muted" style="margin-top:18px">Patients ask about sterilisation more than any other topic. So the log is not hidden in a back room: the pouch your instruments come in carries the cycle number, and you can ask to see that cycle’s record.</p>
<ul><li><b>Steam steriliser at 134°C</b> for every reusable instrument, one cycle per tray.</li><li><b>Indicator strip in each pouch</b> that changes colour only when the cycle reached temperature.</li><li><b>Single-use</b> needles, suction tips, cups and bibs, opened in front of you.</li></ul></div>
<figure class="log" aria-label="Example sterilisation log"><div class="log-head"><b>Steriliser log · example</b><span class="small">Saturday</span></div>
<table><thead><tr><th>Cycle</th><th>Start</th><th>Temp</th><th>Hold</th><th>Strip</th><th>Signed</th></tr></thead><tbody>
<tr><td>#2041</td><td>09:20</td><td>134°C</td><td>18 min</td><td class="ok">Pass</td><td>R.A.</td></tr>
<tr><td>#2042</td><td>12:05</td><td>134°C</td><td>18 min</td><td class="ok">Pass</td><td>R.A.</td></tr>
<tr><td>#2043</td><td>15:10</td><td>134°C</td><td>18 min</td><td class="ok">Pass</td><td>S.M.</td></tr>
<tr><td>#2044</td><td>18:30</td><td>134°C</td><td>18 min</td><td class="ok">Pass</td><td>S.M.</td></tr></tbody></table>
<div class="pouch"><span class="strip" aria-hidden="true"></span><span class="small"><b style="color:var(--ink)">Pouch label:</b> cycle #2044 · tray 3 · use by 18 Dec</span></div>
</figure>
</div></section>

<section class="urgent" aria-labelledby="urgent-t"><div class="wrap">
<h2 id="urgent-t">Toothache tonight? Two chairs are kept free.</h2>
<p>Pain, swelling, a broken tooth. Call before ${C.emergencyUntil} and the dentist tells you on the phone whether to come in now or in the morning.</p>
<div class="tonight"><a class="big" href="tel:${C.tel}" style="color:inherit;text-decoration:none">${C.phone}</a><a class="btn btn-primary" href="tel:${C.tel}">${ico.call}<span>Call now</span></a><span>Emergency check-up ${taka(1500)}, X-ray included · answered until ${C.emergencyUntil}</span></div>
</div></section>

<section class="find" aria-labelledby="find-t"><div class="wrap">
<figure class="map" style="margin:0">${mapSvg}<figcaption>Sample location</figcaption></figure>
<div><h2 id="find-t">Two lanes north of Gulshan 2 circle.</h2>
<address>${esc(C.street)}, ${C.area}, ${C.city} ${C.postcode}<br>Ground floor, step-free entrance. Two parking spaces in front; more on the street after 18:00.</address>
<table class="hours"><caption class="small" style="text-align:left">Opening hours</caption><tbody>${C.hours.map(([d, a, b]) => `<tr${d === 'Friday' ? ' class="fri"' : ''}><td>${d}</td><td>${a}–${b}</td></tr>`).join('')}</tbody></table>
<div class="hero-actions"><a class="btn btn-primary" href="${waLink('Hello Nirbhoy Dental, please send me the location pin.')}">${ico.wa}<span>Send me the location pin</span></a></div></div>
</div></section>

<section class="faq" aria-labelledby="faq-t"><div class="wrap">
<h2 id="faq-t">What people ask before booking.</h2><p class="muted" style="margin-top:16px">Something else? Ask on WhatsApp; a dentist answers clinical questions.</p>
<div class="faq-list">${faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
</div></section>
</main>
${foot(0)}
<script src="site.js" defer></script>
</body></html>`;

// Treatments hub
const trSlug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const steps = {
  'Check-up and consultation': ['Questions about pain, medicines and history', 'Exam of teeth, gums and bite', 'X-ray only if needed, shown on screen', 'Written plan with prices'],
  'Root canal, back tooth (molar)': ['X-ray and test of the nerve', 'Local anaesthetic; the tooth is isolated with a rubber sheet', 'The infected nerve is cleaned and sealed over 2 visits', 'A crown protects the tooth afterwards (priced apart)'],
  'Scaling and polishing': ['Gum check and pocket depths noted', 'Ultrasonic scaling of both jaws', 'Polish and fluoride varnish', 'Advice for the next 6 months'],
  'Clear aligners, full course': ['Full-mouth X-ray and 3D scan', 'A printed timeline of how teeth will move', 'New aligners every 1–2 weeks; check every 6–8 weeks', 'Retainers at the end, included'],
};
pages['treatments.html'] = `${head({ title: 'Treatments and prices · Nirbhoy Dental (sample)', desc: 'Every treatment at the fictional Nirbhoy Dental, Gulshan 2, with time, visits and the price before you sit down, plus how four common treatments go.', pathName: '/treatments.html' })}
${nav('treatments.html', 0)}
<main id="main"><section class="page-head tight"><div class="wrap"><p class="crumbs"><a href="./">Home</a> / Treatments & prices</p><h1>Treatments and what they cost.</h1><p>Prices include the dentist’s fee and local anaesthetic. When a price says “from”, the exact amount goes in your written plan before anything starts.</p></div></section>
<section class="hub"><div class="wrap"><table class="hub-table" data-focal="product"><caption class="small">Sample prices in taka for a fictional clinic</caption><thead><tr><th scope="col">Treatment</th><th scope="col">What is included</th><th scope="col">Time</th><th scope="col">Visits</th><th scope="col" class="r">Price</th><th scope="col"><span class="vh">Book</span></th></tr></thead>
${[...new Set(prices.map(p => p[0]))].map(g => `<tbody><tr class="grp"><th colspan="6" scope="rowgroup">${g}</th></tr>${prices.filter(p => p[0] === g).map(p => `<tr id="${trSlug(p[1])}"><th scope="row">${p[1]}</th><td>${p[6]}</td><td>${p[2]}</td><td>${p[3]}</td><td class="r"><b>${p[5] ? '<small>from </small>' : ''}${taka(p[4])}</b></td><td><a href="book.html?t=${trSlug(p[1])}">Book</a></td></tr>`).join('')}</tbody>`).join('')}
</table></div></section>
<section class="visit"><div class="wrap"><div class="visit-head"><h2>How four common treatments go.</h2><p class="muted">The dentist talks you through these steps before starting, and the written plan lists them with their prices.</p></div>
<ol class="steps">${Object.entries(steps).map(([n, s]) => `<li class="step"><figure class="art"><b>${n}</b><ol class="mini">${s.map(x => `<li>${x}</li>`).join('')}</ol></figure><p><a href="#${trSlug(n)}">${taka(prices.find(p => p[1] === n)[4])}${prices.find(p => p[1] === n)[5] ? ' and up' : ''}</a></p></li>`).join('')}</ol></div></section>
</main>${foot(0)}</body></html>`;

pages['dentists.html'] = `${head({ title: 'Dentists · Nirbhoy Dental Gulshan (sample)', desc: 'The three dentists at the fictional Nirbhoy Dental, their degrees, registration numbers and the days they are in.', pathName: '/dentists.html' })}
${nav('dentists.html', 0)}
<main id="main"><section class="page-head tight"><div class="wrap"><p class="crumbs"><a href="./">Home</a> / Dentists</p><div class="head-split"><div><h1>The dentists, their training and their days.</h1><p>Registration numbers are listed so you can check them with the Bangladesh Medical and Dental Council. (In this sample the numbers are placeholders.)</p></div>
<figure class="whoin" data-focal="product" aria-label="Who is in, day by day"><table><caption>Who is in, day by day</caption><thead><tr><th></th>${weekDays.map(w => `<th>${w}</th>`).join('')}</tr></thead><tbody>${dentists.map(d => `<tr><th>${d.name.replace('Dr. ', '')}</th>${weekDays.map(w => `<td class="${d.days[w] ? 'on' : ''}">${d.days[w] || '–'}</td>`).join('')}</tr>`).join('')}</tbody></table><p class="small">A female dentist is in every day, Friday evening included.</p></figure></div></div></section>
<section class="team" style="border-top:0"><div class="wrap">${dentists.map(d => docRow(d, true)).join('')}</div></section></main>${foot(0)}</body></html>`;

pages['visit.html'] = `${head({ title: 'Visit, hours and first visit guide · Nirbhoy Dental (sample)', desc: 'Address, opening hours, parking and what to bring to your first visit at the fictional Nirbhoy Dental, Gulshan 2.', pathName: '/visit.html' })}
${nav('visit.html', 0)}
<main id="main"><section class="page-head tight"><div class="wrap"><p class="crumbs"><a href="./">Home</a> / Visit & hours</p><h1>Finding us, and what to bring.</h1><p>${C.landmark[0].toUpperCase() + C.landmark.slice(1)}. Ground floor, step-free.</p></div></section>
<section class="find find-top"><div class="wrap"><figure class="map" data-focal="product" style="margin:0">${mapSvg}<figcaption>Sample location</figcaption></figure><div><h2>Hours</h2><table class="hours"><tbody>${C.hours.map(([d, a, b]) => `<tr${d === 'Friday' ? ' class="fri"' : ''}><td>${d}</td><td>${a}–${b}</td></tr>`).join('')}</tbody></table><address>${esc(C.street)}, ${C.area}, ${C.city} ${C.postcode}<br><a href="tel:${C.tel}">${C.phone}</a></address></div></div></section>
<section class="faq"><div class="wrap"><div><h2>First visit checklist</h2></div><div class="prose" style="padding:0"><ul><li>Old X-rays or reports, if you have them.</li><li>A list of medicines you take, including blood thinners.</li><li>Arrive 10 minutes early to fill one short form.</li><li>Children: bring a favourite toy; the first visit is short.</li><li>Payment by ${C.pay.join(', ')}.</li></ul></div></div></section></main>${foot(0)}</body></html>`;

const bookOpts = prices.map(p => `<option value="${trSlug(p[1])}">${p[1]} (${p[5] ? 'from ' : ''}${taka(p[4])})</option>`).join('');
const days = ['Sat 6', 'Sun 7', 'Mon 8', 'Tue 9', 'Wed 10', 'Thu 11', 'Fri 12'];
pages['book.html'] = `${head({ title: 'Book a visit · Nirbhoy Dental (sample)', desc: 'Request a time at the fictional Nirbhoy Dental, Gulshan 2. We confirm on WhatsApp within an hour during opening hours.', pathName: '/book.html' })}
${nav('book.html', 0)}
<main id="main"><section class="page-head tight"><div class="wrap"><p class="crumbs"><a href="./">Home</a> / Book a visit</p><h1>Request a time.</h1><p>Fill in what you know. We reply on WhatsApp within ${C.replyMinutes} minutes during opening hours to confirm the time and the price.</p></div></section>
<div class="wrap book-grid"><figure class="art preview" aria-label="Preview of the WhatsApp message"><b>Your message, before you send it</b><div class="bubble me" id="b-prev">Booking request<br>Treatment: Check-up and consultation (৳800)<br>Day: Sat 6<br>Time: Any time<time>preview</time></div><div class="bubble">We reply within the hour while we are open, with the time and the price.<time>Nirbhoy Dental</time></div></figure><form class="form" data-focal="product" id="book" action="${waLink('Booking request')}" method="get" novalidate>
<div class="field"><label for="b-t">Treatment <span>Required</span></label><select id="b-t" name="t" required>${bookOpts}</select></div>
<fieldset class="field" style="border:0;padding:0;margin:0"><legend style="font-weight:600;font-size:15.5px;margin-bottom:8px">Preferred day <span class="small">(optional)</span></legend><div class="chips">${days.map((d, i) => `<label><input type="radio" name="day" value="${d}"${i === 0 ? ' checked' : ''}><span>${d.split(' ')[0]}<small>${d.split(' ')[1]} Dec</small></span></label>`).join('')}</div></fieldset>
<div class="field"><label for="b-time">Preferred time <span>Optional</span></label><select id="b-time" name="time"><option>Any time</option><option>Morning (10–13)</option><option>Afternoon (14–17)</option><option>Evening (17–21)</option></select></div>
<div class="field"><label for="b-n">Your name <span>Required</span></label><input id="b-n" name="name" autocomplete="name" required></div>
<div class="field"><label for="b-p">WhatsApp or phone number <span>Required</span></label><input id="b-p" name="phone" type="tel" inputmode="tel" autocomplete="tel" required aria-describedby="b-p-h"><p class="hint" id="b-p-h">We only use it to confirm this visit.</p></div>
<div class="field"><label for="b-x">Anything we should know? <span>Optional</span></label><textarea id="b-x" name="note" placeholder="Pain, swelling, a broken tooth, or a dentist you prefer"></textarea></div>
<p class="small" id="b-err" role="alert"></p>
<button class="btn btn-primary" type="submit">${ico.wa}<span>Send the request on WhatsApp</span></button>
<p class="small">Prefer to talk? Call <a href="tel:${C.tel}">${C.phone}</a>. Your details go only to the clinic’s WhatsApp; see <a href="privacy.html">privacy</a>.</p>
</form></div></main>${foot(0)}<script src="site.js" defer></script></body></html>`;

pages['privacy.html'] = `${head({ title: 'Privacy and terms · Nirbhoy Dental (sample)', desc: 'How the fictional Nirbhoy Dental handles your details. Sample text to be reviewed by a lawyer.', pathName: '/privacy.html' })}
${nav('', 0)}
<main id="main"><section class="page-head"><div class="wrap"><p class="crumbs"><a href="./">Home</a> / Privacy</p><h1>Privacy and terms</h1><p>Example wording for a fictional clinic. A real clinic has a lawyer check it against the Personal Data Protection Act, 2026.</p></div></section>
<div class="wrap prose"><h2>What we collect</h2><p>Your name, phone number and the reason for your visit when you send a booking request, and your clinical records once you are a patient.</p><h2>Why</h2><p>To confirm and remind you of visits and to treat you. We never sell your details or use them for advertising.</p><h2>Where it is kept</h2><p>Booking messages stay in the clinic’s WhatsApp Business account. Clinical records stay in the clinic’s records system, accessible to your dentist and the front desk.</p><h2>Your choices</h2><p>Ask for a copy of your records or ask us to delete booking messages at any time on WhatsApp or by phone.</p><h2 id="terms">Terms</h2><p>Prices on this site are what a treatment costs before you sit down; the exact amount is in your written plan before treatment starts. Everything on these pages is general information, not medical advice.</p><p>Last updated: 5 December 2026.</p></div></main>${foot(0)}</body></html>`;

pages['404.html'] = `${head({ title: 'Page not found · Nirbhoy Dental (sample)', desc: 'This page does not exist at the fictional Nirbhoy Dental site. Find treatments and prices, book a visit, or call the clinic in Gulshan 2, Dhaka.', pathName: '/404.html' })}
${nav('', 0)}<main id="main"><section class="page-head"><div class="wrap"><h1>This page isn’t here.</h1><p>Try <a href="treatments.html">treatments and prices</a>, <a href="book.html">book a visit</a> or call <a href="tel:${C.tel}">${C.phone}</a>.</p></div></section></main>${foot(0)}</body></html>`;

pages['bn/index.html'] = `${head({ title: 'নির্ভয় ডেন্টাল, গুলশান ২ · দাম ও খালি সময় আগে দেখুন (নমুনা)', desc: 'গুলশান ২-এর ডেন্টাল ক্লিনিক (কাল্পনিক নমুনা): সব চিকিৎসার দাম, আজকের খালি সময়, হোয়াটসঅ্যাপে বুকিং।', pathName: '/bn/', lang: 'bn', depth: 1 })}
${nav('', 1, 'bn')}
<main id="main">
<section class="hero"><div class="wrap"><div class="hero-top"><h1 style="line-height:1.25;max-width:16ch">বাসা থেকে বের হওয়ার আগেই দাম আর খালি সময় দেখে নিন।</h1>
<div class="hero-side"><p>গুলশান ২-এর এই ক্লিনিকে প্রতিটি চিকিৎসার দাম ওয়েবসাইটেই লেখা আছে। সময় বেছে নিন, এক ঘণ্টার মধ্যে হোয়াটসঅ্যাপে কনফার্ম করে দেব।</p>
<p class="small" style="margin-top:14px"><a href="#dam">সব দাম দেখুন</a> · <a href="tel:${C.tel}" lang="en">${C.phone}</a></p></div></div>
${board('bn')}
</div></section>
<section class="prices" id="dam"><div class="wrap"><h2 style="line-height:1.3">বসার আগেই জানুন, কত খরচ।</h2><p class="lead">ডেন্টিস্টের ফি আর লোকাল অ্যানেস্থেশিয়া দামের মধ্যেই। চিকিৎসা শুরুর আগে লিখিত প্ল্যানে সঠিক টাকার অঙ্ক পাবেন; চেকআপের পর থেমে যেতেও পারেন।</p>
<div class="price-groups"><table class="pg"><caption><h3>চেকআপ ও পরিষ্কার</h3></caption><tbody><tr><td><div class="pr"><span class="n">চেকআপ ও পরামর্শ</span><span class="p">${taka(800)}</span><span class="d">৪০ মিনিট · লিখিত প্ল্যান</span></div></td></tr><tr><td><div class="pr"><span class="n">স্কেলিং ও পলিশ</span><span class="p">${taka(2500)}</span><span class="d">৪৫ মিনিট · দুই চোয়াল</span></div></td></tr><tr><td><div class="pr"><span class="n">ডিজিটাল এক্স-রে (একটি দাঁত)</span><span class="p">${taka(500)}</span><span class="d">স্ক্রিনে দেখিয়ে বোঝানো হয়</span></div></td></tr></tbody></table><table class="pg"><caption><h3>চিকিৎসা</h3></caption><tbody><tr><td><div class="pr"><span class="n">দাঁতের রঙের ফিলিং</span><span class="p"><small>থেকে</small>${taka(3000)}</span><span class="d">প্রতি দাঁত</span></div></td></tr><tr><td><div class="pr"><span class="n">রুট ক্যানেল, পেছনের দাঁত</span><span class="p"><small>থেকে</small>${taka(14000)}</span><span class="d">২ ভিজিট · ক্রাউন আলাদা</span></div></td></tr><tr><td><div class="pr"><span class="n">ব্রেসেস, পুরো কোর্স</span><span class="p"><small>থেকে</small>${taka(85000)}</span><span class="d">মাসিক অ্যাডজাস্টমেন্ট সহ</span></div></td></tr></tbody></table></div>
<p class="small" style="color:var(--night-ink-2)">কাল্পনিক ক্লিনিকের নমুনা দাম। পুরো তালিকা: <a href="../treatments.html" lang="en">Treatments & prices</a></p></div></section>
<section class="team"><div class="wrap"><h2 style="line-height:1.3">তিনজন ডেন্টিস্ট, আর কে কবে বসেন।</h2>
${dentists.map(d => `<article class="doc"><div><h3 lang="en">${d.name}</h3><p class="deg" lang="en">${d.deg}</p></div><div><p class="focus">${{ 'farhana-kabir': 'রুট ক্যানেল, ফিলিং, ব্যথার দাঁত', 'nusrat-jahan': 'চেকআপ, স্কেলিং, ৩ বছর বয়স থেকে শিশু', 'tanvir-hossain': 'ব্রেসেস, ক্লিয়ার অ্যালাইনার' }[d.slug]}</p></div><div class="week-wrap">${week(d)}</div></article>`).join('')}
</div></section>
<section class="urgent"><div class="wrap"><div><h2 style="line-height:1.25">আজ রাতে দাঁতে ব্যথা?</h2><p>ব্যথা, ফোলা বা ভাঙা দাঁতের জন্য সন্ধ্যায় দুটি সময় খালি রাখা হয়। রাত ১০টার আগে কল করুন।</p></div><div class="tonight"><span class="big" lang="en">${C.phone}</span><a class="btn btn-primary" href="tel:${C.tel}">${ico.call}<span>এখনই কল করুন</span></a></div></div></section>
</main>${foot(1, 'bn')}</body></html>`;

for (const [f, html] of Object.entries(pages)) { fs.mkdirSync(path.dirname(path.join(root, f)), { recursive: true }); fs.writeFileSync(path.join(root, f), html); }
fs.writeFileSync(path.join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['', 'treatments.html', 'dentists.html', 'visit.html', 'book.html', 'privacy.html', 'bn/'].map(u => `  <url><loc>${SITE}/${u}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(root, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
console.log('built', Object.keys(pages).join(', '));
