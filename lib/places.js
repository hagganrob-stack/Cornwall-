// Compact list of every place, shared by search and the week planner. Served as the static file /places.json.
import { beaches, attractions, food, towns, regions, heroImage, imgSrc, displayName, townName, has, isLifeguarded, featureYes, KIND_LABEL } from './data';
import { dogRule } from './dogs';
import { driveIndex } from './driveServer';
import { openHours } from './hours';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const closed = (h) => (h?.closedDays?.length && h.closedDays.length < 7 ? h.closedDays.map((d) => DAYS.indexOf(d)) : undefined);
const photo = (p) => {
  const i = heroImage(p);
  return i ? { img: imgSrc(i), by: `${i.photographer || 'unknown'}${i.licence ? ` · ${i.licence}` : ''}` } : {};
};
const pos = (p) => ({ lat: +(+p.lat).toFixed(5), lng: +(+p.lng).toFixed(5) });
const yes = (v) => (v ? 1 : undefined);
// `i` is the place's row in the drive-time table; `h` is seven days of opening minutes, Monday first.

export const placeIndex = () => [
  ...towns.map((t) => ({ k: 'w', i: driveIndex('w', t.slug), s: t.slug, n: t.name, c: 'Town or village', r: t.region, ...pos(t) })),
  ...regions.map((r) => ({ k: 'r', s: r.slug, n: r.name, c: 'Region' })),
  ...beaches.map((b) => ({ k: 'b', i: driveIndex('b', b.slug), s: b.slug, n: displayName(b), a: b.altNames?.join(' ') || undefined, c: 'Beach', t: townName(b.town), ...pos(b), ...photo(b), f: b.facing.bearing, dog: dogRule(b.dogs) || undefined, no: yes(b.noAccess), care: yes(b.takeCare), life: yes(isLifeguarded(b)), wc: yes(has(b.toilets)), park: yes(has(b.parking)), sand: has(b.surface) ? b.surface.value : undefined, cafe: yes(has(b.cafeNearby)), surf: yes(has(b.surf)), size: has(b.size) ? b.size.value : undefined, big: yes(b.size.value === 'large' || b.size.value === 'medium') })),
  ...attractions.map((a) => ({ k: 't', i: driveIndex('t', a.slug), s: a.slug, n: a.customTitle || a.name, c: a.category, t: townName(a.town), ...pos(a), ...photo(a), rain: yes(has(a.rainyDay)), kid: yes(has(a.kids)), free: yes(a.entry.value === 'free'), allow: has(a.allow) ? a.allow.value : undefined, shut: closed(a.hours), h: has(a.rainyDay) ? openHours(a.hours) : undefined })),
  ...food.map((v) => ({ k: 'f', i: driveIndex('f', v.slug), s: v.slug, n: v.customTitle || v.name, c: KIND_LABEL[v.kind], t: townName(v.town), ...pos(v), ...photo(v), rate: v.rating?.value, revs: v.rating?.reviews, dogOk: yes(featureYes(v, 'dogFriendly')), kid: yes(featureYes(v, 'familyFriendly')), shut: closed(v.hours), h: openHours(v.hours) })),
];
