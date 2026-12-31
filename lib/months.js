import { CLIMATE, NAMES, MONTHS, mslug } from '../data/months';
import { EVENTS } from '../data/events';
import { beaches } from './data';
import { dogRule, inMonth } from './dogs';
import { sunTimes, CORNWALL, clock, at } from './sun';

export const months = MONTHS.map((m, i) => {
  const iso = `2027-${String(i + 1).padStart(2, '0')}-15`;
  const t = sunTimes(iso, CORNWALL.lat, CORNWALL.lng);
  const rules = beaches.map((b) => dogRule(b.dogs)).filter((r) => r && !r.local && inMonth(r, i + 1));
  return { ...m, i, name: NAMES[i], slug: mslug(i), max: CLIMATE[i][0], rain: CLIMATE[i][1], sun: CLIMATE[i][2], rise: clock(at(iso, t.rise)), set: clock(at(iso, t.set)), light: (t.set - t.rise) / 60, bans: rules.filter((r) => r.type === 'ban').length, leads: rules.filter((r) => r.type === 'leads').length, events: EVENTS.filter((e) => e.m === i) };
});
export const monthBySlug = (s) => months.find((m) => m.slug === s);
export const BEACHES = beaches.length;
