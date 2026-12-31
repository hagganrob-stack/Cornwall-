// Tidies the researched meanings of our 80 towns into data/place-names.json, and makes sure each of those towns is on the place-name map.
// Usage: node scripts/build-place-meanings.mjs d-names.json
import fs from 'node:fs';
import { project } from '../lib/projection.js';

const src = JSON.parse(fs.readFileSync(process.argv[2])).places;
const towns = JSON.parse(fs.readFileSync('data/towns.json'));
const names = JSON.parse(fs.readFileSync('public/names.json')).map((r) => [r[0].replace(/\s*[([].*$/, ''), ...r.slice(1)]);
// Plainer words for a reader than for a linguist.
const SAY = {
  bude: 'Nobody knows. The Cornish form only adds “cove” to it',
  cadgwith: 'Nobody’s sure. The experts’ own note says it needs more research',
  coverack: 'Nobody knows', calstock: 'Nobody knows', downderry: 'Nobody knows, and it’s only on record from 1699',
  portwrinkle: 'A cove of something, but nobody knows what',
  truro: 'Nobody’s sure. “Three rivers” is popular, and only possible',
  flushing: 'An old name was “valley of reeds”. Flushing turns up in 1698, unexplained',
  mousehole: 'Mouse’s hole, and it was written that way in Latin in 1242. The Cornish name is a different one, “island cove”',
  callington: 'Perhaps “grove settlement”, which would tie it to a court of King Arthur’s. It isn’t proved',
  tintagel: 'Probably “fort of the narrow neck”. The village itself was Trevena, “farm on the hill-slope”',
  perranuthnoe: 'St Piran’s, in Uthno, which may have been a person',
};
const HOW = { agreed: 'Agreed', likely: 'Likely', disputed: 'Argued over', unknown: 'Unknown' };
const curl = (s) => s.replace(/"([^"]*)"/g, '“$1”').replace(/'/g, '’');
const out = {};
for (const [slug, p] of Object.entries(src)) {
  const t = towns.find((x) => x.slug === slug);
  if (!t) throw new Error(`no town ${slug}`);
  const [x, y] = project(t.lat, t.lng).map(Math.round);
  const near = (r) => Math.hypot(r[1] - x, r[2] - y) < 40;
  let dot = names.find((r) => (r[0] === t.name || `The ${r[0]}` === t.name) && near(r));
  if (!dot) { dot = [t.name, x, y, p.cornish]; names.push(dot); console.log('added to map:', t.name); }
  out[slug] = { means: curl(SAY[slug] || p.means), cornish: p.cornish.replace(/^S\. /, 'S. '), sure: HOW[p.certainty], dot: dot.slice(0, 3).join('|'), source: p.source };
}
names.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
fs.writeFileSync('public/names.json', JSON.stringify(names));
fs.writeFileSync('data/place-names.json', `${JSON.stringify(out, null, 1)}\n`);
console.log(names.length, 'places;', Object.keys(out).length, 'meanings');
