// Turns the slugs in an article into picks with a photo, a position and facts. Throws at build time if a place has gone.
import PHOTOS from '../data/article-photos.json';
import { beachBySlug, attractionBySlug, townBySlug, foodBySlug, heroImage, displayName, isLifeguarded, imgSrc } from './data';
import { walkBySlug, walkPath, hm, LEVELS } from './walks';
import { dogAnswer } from './dogs';
import { mins } from './minutes';

const must = (x, s) => { if (!x) throw new Error(`Article points at a place we don't have: ${s}`); return x; };
export const photo = (k) => must(PHOTOS[k], k);
export const beachPhoto = (s) => heroImage(must(beachBySlug(s), s));
export const beachShot = (s, n) => must(must(beachBySlug(s), s).images[n], `${s} photo ${n}`);
export const townPhoto = (s, n) => { const t = must(townBySlug(s), s); return n == null ? heroImage(t) : must(t.images[n], `${s} photo ${n}`); };
export const sightPhoto = (s, n) => { const a = must(attractionBySlug(s), s); return n == null ? heroImage(a) : must(a.images[n], `${s} photo ${n}`); };

export const beachPick = (s, rest) => { const b = must(beachBySlug(s), s); if (b.noAccess) throw new Error(`${s} has no way down`); return { name: displayName(b), href: `/beaches/${s}/`, img: heroImage(b), lat: b.lat, lng: b.lng, b, ...rest }; };
export const sightPick = (s, rest) => { const a = must(attractionBySlug(s), s); return { name: a.customTitle || a.name, href: `/things-to-do/${s}/`, img: heroImage(a), lat: a.lat, lng: a.lng, ...rest }; };
export const townPick = (s, rest) => { const t = must(townBySlug(s), s); return { name: t.name, href: `/towns/${s}/`, img: heroImage(t), lat: t.lat, lng: t.lng, t, ...rest }; };
export const foodPick = (s, rest) => { const v = must(foodBySlug(s), s); return { name: v.customTitle || v.name, href: `/food-and-drink/${s}/`, img: heroImage(v), lat: v.lat, lng: v.lng, v, ...rest }; };
export const walkPick = (s, img, rest) => {
  const w = must(walkBySlug(s), s), mid = w.line[Math.floor(w.line.length / 2)];
  return { name: w.name, href: walkPath(w), img, lat: mid[0], lng: mid[1], w, facts: [`${w.miles} miles (${w.km} km)`, `${w.up} m of climbing`, `about ${hm(w.mins)}`, LEVELS[w.level]], more: [walkPath(w), 'Map, heights and where to eat'], ...rest };
};
export const back = (w) => (w.shuttle ? `${mins(w.shuttle)} by road` : 'walk back the same way');
export const dogShort = (b) => dogAnswer(b.dogs)[0];
export { isLifeguarded, hm, LEVELS, imgSrc };

// The wind that blows off the land, straight out to sea, at a beach facing `bearing`.
const POINTS = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'];
export const an = (w) => (/^[aeiou]/.test(w) ? `an ${w}` : `a ${w}`);
export const compass = (deg) => POINTS[Math.round((((deg % 360) + 360) % 360) / 45) % 8];
export const offshore = (b) => (b.facing?.bearing == null ? null : compass(b.facing.bearing + 180));
