#!/usr/bin/env node
// Openly licensed photos of pubs, cafés and restaurants from Geograph (CC BY-SA 2.0, no key needed for the feed).
// A photo is only used when its title names the venue and it was taken within 150 m. Google photos are never used.
// Usage: node scripts/food-photos.mjs
// After a run, look through the titles: some photos show the street or beach beside the venue. The 2026-12-31 run was hand-checked by title and 19 venues were left with no photo.
import { cachedFetch, readJson, writeJson, haversineKm, TODAY } from './lib/util.mjs';
const UA = { 'User-Agent': 'travel-guide-data/1.0' };
const strip = (s) => (s || '').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#0?39;/g, "'").replace(/\s+/g, ' ').trim();
const key = (s) => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f’'`]/g, '').replace(/&/g, 'and').replace(/[^a-z0-9]+/g, ' ').trim();
const NOT = /\b(sign|car park|bus stop|postbox|post box|toilets|junction|benchmark|bench mark|flush bracket|milestone|telephone)\b/i;
const food = await readJson('data/food.json');
const towns = await readJson('data/towns.json');
const townWords = new Set(towns.flatMap((t) => key(t.name).split(' ')));
const GENERIC = new Set(['the', 'inn', 'pub', 'hotel', 'bar', 'cafe', 'restaurant', 'and', 'kitchen', 'arms', 'at', 'of', 'cornwall', 'st', 'beach', 'house', 'tavern', 'grill', 'bistro', 'tea', 'rooms', 'room', 'coffee', 'shop', 'co', 'a', 'on']);
let n = 0, hit = 0;
for (const v of food) {
  n++;
  // The words in the name that single this venue out, e.g. "sloop" in "Sloop Inn".
  const words = key(v.name.split(/[,|(–]/)[0]).split(' ').filter((w) => !GENERIC.has(w));
  const own = words.filter((w) => !townWords.has(w));
  const need = own.length ? own : words;
  if (!need.length) continue;
  const url = `https://www.geograph.org.uk/syndicator.php?${new URLSearchParams({ q: `${v.lat},${v.lng}`, distance: '0.2', format: 'JSON', perpage: '60' })}`;
  let feed;
  try { feed = await cachedFetch(url, `data/raw/geograph/food-${v.slug}.json`, { retries: 2, minDelay: 700, init: { headers: UA } }); } catch (e) { console.log('!', v.slug, e.message.slice(0, 60)); continue; }
  const picks = (feed.items || []).map((it) => {
    const title = strip(it.title).replace(/^[A-Z]{1,2}\d{4,8}\s*:\s*/, '');
    const t = ` ${key(title)} `;
    const m = Math.round(haversineKm(v, { lat: +it.lat, lng: +it.long }) * 1000);
    if (NOT.test(title) || m > 150 || !need.every((w) => t.includes(` ${w} `)) || !/by-sa\/2\.0/.test(it.licence || '') || !it.author) return null;
    const kindOk = v.kind !== 'pub' || /\b(inn|arms|pub|hotel|tavern|bar)\b/.test(t) || own.length > 1 || t.startsWith(` the ${need.join(' ')} `);
    if (!kindOk) return null;
    const src = it.thumb.replace(/_\d+x\d+\.jpg$/, '.jpg');
    return { file: `geograph:${it.guid}`, title, description: '', url: src, thumbUrl: src, width: null, height: null, photographer: it.author, licence: 'CC BY-SA 2.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', sourceUrl: it.link, via: 'Geograph', geographUrl: it.link, dateTaken: it.imageTaken || null, distanceM: m, quality: null, score: +(it.imageTaken || '0').slice(0, 4) - m / 20, retrieved: TODAY };
  }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 2);
  if (picks.length) { v.images = picks; hit++; }
  if (n % 100 === 0) console.log(n, hit);
}
await writeJson('data/food-photos.json', Object.fromEntries(food.filter((v) => v.images?.length).map((v) => [v.slug, v.images])));
console.log('done', n, 'photos for', hit);
