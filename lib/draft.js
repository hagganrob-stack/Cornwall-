// "Draft my week": a starting point built only from facts we hold. No opinions, no hidden ranking:
// nearest by road first, dog rules checked for the date, and places closed that weekday skipped.
import { haversine } from './geo';
import { driveRow } from './drive';
import { addDays, dayStart } from './sun';
import { inForce } from './dogs';

export const weekday = (iso) => (new Date(dayStart(iso)).getUTCDay() + 6) % 7; // Monday = 0
export const closedOn = (p, iso) => !!(iso && p.shut?.includes(weekday(iso)));

const STEP_MIN = 6; // how many more minutes' drive from base each day's beach should be

export async function draftWeek(places, { start, base, dog, kids }) {
  const home = places.find((p) => p.k === 'w' && p.s === base);
  if (!home) return [];
  const size = places.filter((p) => p.i != null).length;
  // Minutes by road; if the table can't be loaded, a rough guess from the straight line keeps the draft working.
  const near = async (k, from, test = () => true) => {
    const row = await driveRow(from.i, size).catch(() => () => null);
    return places.filter((p) => p.k === k && test(p)).map((p) => ({ p, min: row(p.i) ?? 5 + haversine(from, p) * 1.8 })).sort((a, b) => a.min - b.min);
  };
  const used = new Set();
  const take = (list, d) => {
    const hit = list.find(({ p }) => !used.has(p.k + p.s) && !used.has(p.k + p.n));
    if (!hit) return null;
    used.add(hit.p.k + hit.p.s);
    used.add(hit.p.k + hit.p.n); // two stretches of one beach can share a name
    return { k: hit.p.k, s: hit.p.s, d, p: hit.p };
  };
  // Beaches worth a whole outing: photographed, medium or large, with parking; lifeguarded and with toilets when bringing children.
  const beaches = await near('b', home, (b) => b.img && b.big && b.park && (!kids || (b.life && b.wc)));
  const out = [];
  for (let d = 1; d <= 7; d++) {
    const iso = start ? addDays(start, d - 1) : null;
    // Go a little further each day: day 1 stays close to home.
    // Tregantle is beside a live firing range: people can add it themselves, but we never suggest it.
    const pool = beaches.filter(({ p }) => p.s !== 'tregantle-beach').filter(({ p }) => !dog || !inForce(p.dog, (iso || '2000-07-15').slice(5)));
    const further = pool.filter(({ min }) => min >= (d - 1) * STEP_MIN);
    const beach = d === 4 ? null : take(further, d) || take(pool, d);
    const thing = d % 2 === 0 ? take(await near('t', beach?.p || home, (t) => t.img && !closedOn(t, iso) && (!kids || t.kid || t.free || !t.rain)), d) : null;
    const eat = take(await near('f', beach?.p || thing?.p || home, (f) => f.c !== 'Bar' && f.rate >= 4.4 && f.revs >= 100 && !closedOn(f, iso) && (!dog || f.dogOk)), d);
    out.push(...[beach, thing, eat].filter(Boolean));
  }
  // Two wet-weather spares for the shortlist.
  for (let i = 0; i < 2; i++) { const r = take(await near('t', home, (t) => t.rain), 0); if (r) out.push(r); }
  return out.map(({ k, s, d }) => ({ k, s, d }));
}
