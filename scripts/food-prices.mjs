#!/usr/bin/env node
// What dishes cost, read from each venue's OWN online menu. robots.txt is respected; sites that refuse are left alone.
// Stores the middle half of the food prices found (lower and upper quartile) with the page it came from.
// Usage: node scripts/food-prices.mjs
import { readJson, writeJson, TODAY } from './lib/util.mjs';
const UA = 'travel-guide-data/1.0';
const SOCIAL = /(facebook|instagram|twitter|x\.com|tiktok|linktr\.ee|tripadvisor|google\.)/i;
const MENU = /(menu|food|eat|dine|dining|lunch|dinner|sunday|breakfast|brunch|pizza)/i;
const SKIP = /(wine|drink|cocktail|gift|voucher|room|stay|book|shop|wedding|function|event|career|job|blog|news|party|privacy|terms|\.(jpe?g|png|webp|gif|docx?|zip|pdf)$)/i;
const DRINK = /\b(bottle|glass|\d+ ?ml|pint|half|wine|gin|vodka|rum|whisky|prosecco|champagne|beer|lager|cider|ale|night|voucher|deposit|per person|pp|delivery|room|gift|cl|litre|latte|cappuccino|espresso|americano|side|sides|kids|children)\b/i;
const text = (h) => h.replace(/<(script|style|noscript|svg|template|iframe|nav)[\s\S]*?<\/\1>/gi, ' ').replace(/<(br|\/p|\/div|\/li|\/h[1-6]|\/tr|\/section|\/td)[^>]*>/gi, '\n').replace(/<[^>]+>/g, ' ').replace(/&pound;|&#163;|&#xa3;/gi, '£').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#?\w+;/g, ' ').replace(/[ \t\u00a0]+/g, ' ');
async function get(url, ms = 14000) {
  try {
    const r = await fetch(url.replace(/^http:/, 'https:'), { headers: { 'user-agent': UA, accept: 'text/html,*/*' }, signal: AbortSignal.timeout(ms) });
    if (!r.ok || !/html|plain/.test(r.headers.get('content-type') || '')) return null;
    return { url: r.url, html: (await r.text()).slice(0, 3e6) };
  } catch { return null; }
}
const robots = new Map();
async function allowed(url) {
  const u = new URL(url);
  if (!robots.has(u.origin)) robots.set(u.origin, get(`${u.origin}/robots.txt`, 8000).then((r) => {
    const rules = []; let on = false, body = true;
    for (const raw of (r?.html || '').split('\n')) {
      const [k, ...v] = raw.replace(/#.*/, '').split(':'); const val = v.join(':').trim();
      if (/^\s*user-agent\s*$/i.test(k)) { if (body) on = false; body = false; if (val === '*') on = true; }
      else if (/^\s*(dis)?allow\s*$/i.test(k)) { body = true; if (on && val) rules.push([/^\s*allow/i.test(k), new RegExp('^' + val.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\\\$$/, '$')), val.length]); }
    }
    return rules;
  }));
  const hit = (await robots.get(u.origin)).filter(([, re]) => re.test(u.pathname + u.search)).sort((a, b) => b[2] - a[2])[0];
  return !hit || hit[0];
}
function prices(t) {
  const out = []; const L = t.split('\n').map((x) => x.trim()).filter(Boolean);
  L.forEach((l, i) => {
    const near = `${L[i - 1] || ''} ${l}`;
    if (l.length > 400 || DRINK.test(near)) return;
    for (const m of l.matchAll(/£\s?(\d{1,2}(?:\.\d{1,2})?)(?![\d,])/g)) out.push(+m[1]);
    if (!l.includes('£')) { const m = l.match(/(?:^|\s)(\d{1,2}\.\d{2})$/); if (m) out.push(+m[1]); }
  });
  return out.filter((p) => p >= 5 && p <= 60);
}
const food = await readJson('data/food.json');
const out = {}; const queue = food.filter((v) => v.website && !SOCIAL.test(v.website)); let done = 0;
const total = queue.length;
async function one(v) {
  if (!(await allowed(v.website))) return;
  const home = await get(v.website); if (!home) return;
  const base = new URL(home.url); const links = new Map();
  const pre = base.pathname.split('/').filter(Boolean).length ? base.pathname.replace(/\/[^/]*$/, '') : '';
  for (const m of home.html.matchAll(/<a\b[^>]*href=["']([^"'#]+)["'][^>]*>([\s\S]*?)<\/a>/gi)) {
    try { const u = new URL(m[1], home.url); if (u.host === base.host && u.pathname.startsWith(pre) && MENU.test(u.pathname + m[2].replace(/<[^>]+>/g, '')) && !SKIP.test(u.pathname)) links.set(u.href.split('#')[0].replace(/\/$/, ''), u.href.split('#')[0]); } catch { /* bad link */ }
  }
  const pages = [home];
  for (const l of [...links.values()].slice(0, 4)) { if (l.replace(/\/$/, '') === home.url.replace(/\/$/, '') || !(await allowed(l))) continue; const p = await get(l); if (p) pages.push(p); }
  // Use the single page with the most food prices, so a repeated menu isn't counted twice.
  const best = pages.map((p) => ({ url: p.url, list: prices(text(p.html)) })).sort((a, b) => b.list.length - a.list.length)[0];
  if (!best || best.list.length < 10) return;
  const s = best.list.sort((a, b) => a - b); const q = (f) => s[Math.floor((s.length - 1) * f)];
  out[v.slug] = { low: Math.round(q(0.25)), high: Math.round(q(0.75)), n: s.length, url: best.url, checked: TODAY };
}
await Promise.all(Array.from({ length: 6 }, async () => { while (queue.length) { const v = queue.shift(); await one(v).catch(() => {}); if (++done % 100 === 0) { console.log(done, '/', total, Object.keys(out).length); await writeJson('data/food-prices.json', out); } } }));
await writeJson('data/food-prices.json', out);
console.log('done', total, 'menus priced', Object.keys(out).length);
process.exit(0);
