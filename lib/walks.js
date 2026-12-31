// Coast path walks: measured routes plus what each one passes. Build time only.
import WALKS from '../data/walks.json';
import ROUTES from '../data/walk-routes.json';
import { beaches, attractions, food, towns, displayName } from './data';
import { haversine } from './geo';
import { drive } from './driveServer';

const near = (line, cum, p) => { let best = Infinity, at = 0; line.forEach(([lat, lng], i) => { const d = haversine({ lat, lng }, p); if (d < best) { best = d; at = cum[i]; } }); return { off: best, at }; };
// Our own grading, from length and climb only.
export const LEVELS = { easy: 'Easier', moderate: 'Moderate', hard: 'Strenuous' };
const level = (r) => (r.km <= 5.5 && r.up <= 130 ? 'easy' : r.up >= 350 || r.up / r.km >= 38 || r.km > 11 ? 'hard' : 'moderate');
const NOT_FOOD = /shop|hotel|event|takeaway/i;

export const walks = WALKS.filter((w) => ROUTES[w.slug]).map((w) => {
  const r = ROUTES[w.slug];
  const cum = [0];
  for (let i = 1; i < r.line.length; i++) cum.push(cum[i - 1] + haversine({ lat: r.line[i - 1][0], lng: r.line[i - 1][1] }, { lat: r.line[i][0], lng: r.line[i][1] }));
  const k = r.km / cum.at(-1);
  const along = (list, max) => list.map((p) => ({ p, ...near(r.line, cum, p) })).filter((x) => x.off <= max).map((x) => ({ ...x, at: +(x.at * k).toFixed(1) })).sort((a, b) => a.at - b.at);
  const ends = [r.line[0], r.line.at(-1)].map(([lat, lng]) => towns.map((t) => [haversine({ lat, lng }, t), t]).sort((a, b) => a[0] - b[0])[0]);
  return {
    ...w, ...r, level: level(r), start: r.line[0], end: r.line.at(-1),
    beaches: along(beaches, 0.3), sights: along(attractions, 0.35),
    eats: along(food.filter((f) => !NOT_FOOD.test(f.category)), 0.45),
    pubs: along(food.filter((f) => /\bpub\b|\binn\b|gastropub/i.test(f.category)), 0.6),
    towns: [...new Map(ends.filter(([d]) => d < 3).map(([, t]) => [t.slug, t])).values()],
    shuttle: ends[0][1].slug === ends[1][1].slug ? null : drive(`w/${ends[0][1].slug}`, `w/${ends[1][1].slug}`),
    region: ends[0][1].region,
  };
});
export const walkBySlug = (s) => walks.find((w) => w.slug === s);
export const walkPath = (w) => `/walks/${w.slug}/`;
export const hm = (m) => { const q = Math.round(m / 15) * 15, h = Math.floor(q / 60); return `${h ? `${h} hr` : ''}${h && q % 60 ? ' ' : ''}${q % 60 ? `${q % 60} min` : ''}`; };
// Walks that pass a beach, or start or finish near a town.
export const walksAtBeach = (slug) => walks.filter((w) => w.beaches.some((b) => b.p.slug === slug));
export const walksNearTown = (t) => walks.filter((w) => w.towns.some((x) => x.slug === t.slug) || Math.min(haversine(t, { lat: w.start[0], lng: w.start[1] }), haversine(t, { lat: w.end[0], lng: w.end[1] })) < 1.5);
export { displayName };
