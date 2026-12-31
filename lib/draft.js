// "Draft my week": a starting point built only from facts we hold. No opinions, no hidden ranking:
// nearest first, dog rules checked for the date, and places closed that weekday skipped.
import { haversine } from './geo';
import { addDays, dayStart } from './sun';
import { inForce } from './dogs';

export const weekday = (iso) => (new Date(dayStart(iso)).getUTCDay() + 6) % 7; // Monday = 0
export const closedOn = (p, iso) => !!(iso && p.shut?.includes(weekday(iso)));

const STEP_KM = 3.5; // how much further from base each day's beach should be, in a straight line

export function draftWeek(places, { start, base, dog, kids }) {
  const home = places.find((p) => p.k === 'w' && p.s === base);
  if (!home) return [];
  const near = (k, from, test = () => true) => places.filter((p) => p.k === k && test(p)).map((p) => ({ p, km: haversine(from, p) })).sort((a, b) => a.km - b.km);
  const used = new Set();
  const take = (list, d) => {
    const hit = list.find(({ p }) => !used.has(p.k + p.s) && !used.has(p.k + p.n));
    if (!hit) return null;
    used.add(hit.p.k + hit.p.s);
    used.add(hit.p.k + hit.p.n); // two stretches of one beach can share a name
    return { k: hit.p.k, s: hit.p.s, d, p: hit.p };
  };
  // Beaches worth a whole outing: photographed, medium or large, with parking; lifeguarded and with toilets when bringing children.
  const beaches = near('b', home, (b) => b.img && b.big && b.park && (!kids || (b.life && b.wc)));
  const out = [];
  for (let d = 1; d <= 7; d++) {
    const iso = start ? addDays(start, d - 1) : null;
    // Go a little further each day: day 1 stays close to home.
    const pool = beaches.filter(({ p }) => !dog || !inForce(p.dog, (iso || '2000-07-15').slice(5)));
    const further = pool.filter(({ km }) => km >= (d - 1) * STEP_KM);
    const beach = d === 4 ? null : take(further, d) || take(pool, d);
    const thing = d % 2 === 0 ? take(near('t', beach?.p || home, (t) => t.img && !closedOn(t, iso) && (!kids || t.kid || t.free || !t.rain)), d) : null;
    const eat = take(near('f', beach?.p || thing?.p || home, (f) => f.c !== 'Bar' && f.rate >= 4.4 && f.revs >= 100 && !closedOn(f, iso) && (!dog || f.dogOk)), d);
    out.push(...[beach, thing, eat].filter(Boolean));
  }
  // Two wet-weather spares for the shortlist.
  for (let i = 0; i < 2; i++) { const r = take(near('t', home, (t) => t.rain), 0); if (r) out.push(r); }
  return out.map(({ k, s, d }) => ({ k, s, d }));
}
