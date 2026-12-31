// Countable facts about each town, for the stay quiz, the comparison and the town guides. Build time only.
import FACTS from '../data/town-facts.json';
import STAYS from '../data/stays.json';
import { towns, beachBySlug, foodBySlug, attractionBySlug, isLifeguarded, has, townName, regionBySlug, heroImage, imgSrc } from './data';
import { drive } from './driveServer';
import { dogRule } from './dogs';

export const townFacts = (slug) => FACTS[slug];
export const staysIn = (slug) => STAYS.filter((s) => s.town === slug);
const HUBS = [['truro', 'Truro'], ['st-ives', 'St Ives'], ['newquay', 'Newquay'], ['padstow', 'Padstow'], ['falmouth', 'Falmouth']];

export function townStats(t) {
  const f = FACTS[t.slug];
  const beaches = (t.beachesNearby || []).map((n) => ({ ...n, b: beachBySlug(n.slug) })).filter((n) => n.b && !n.b.noAccess);
  const sandy = beaches.filter((n) => /sand/.test(n.b.surface?.value || '') && n.b.size.value !== 'small');
  const eats = (t.foodNearby || []).filter((n) => n.km <= 1.2 && foodBySlug(n.slug));
  const outs = (t.attractionsNearby || []).map((n) => ({ ...n, a: attractionBySlug(n.slug) })).filter((n) => n.a);
  const img = heroImage(t);
  return {
    s: t.slug, n: t.name, lat: t.lat, lng: t.lng, r: t.region, rn: regionBySlug(t.region).name, type: t.placeType,
    ...(img ? { img: imgSrc(img), by: `${img.photographer || 'unknown'} · ${img.licence}` } : {}),
    beaches: beaches.length,
    foot: sandy.filter((n) => n.km <= 1.1 && (drive(`w/${t.slug}`, `b/${n.b.slug}`) ?? 0) <= 6) // the drive check rules out beaches across an estuary
     .map((n) => n.b.customTitle || n.b.name).slice(0, 3),
    guard: beaches.filter((n) => isLifeguarded(n.b)).length,
    surf: beaches.filter((n) => has(n.b.surf)).length,
    // Beaches that face away from the open Atlantic swell (north-east round to south-east).
    calm: beaches.filter((n) => n.b.facing.bearing != null && n.b.facing.bearing >= 45 && n.b.facing.bearing <= 170).length,
    dogs: beaches.filter((n) => !dogRule(n.b.dogs)).length,
    eats: eats.length,
    outs: outs.length, rain: outs.filter((n) => has(n.a.rainyDay)).length, kids: outs.filter((n) => has(n.a.kids)).length,
    train: f.station.n ? f.station.name : null, trainKm: f.station.km ?? null,
    food: f.supermarket.n, shop: f.shop.n, play: f.playground.n, chemist: f.pharmacy.n, park: f.parking.n,
    stays: STAYS.filter((x) => x.town === t.slug).length,
    to: Object.fromEntries(HUBS.filter(([s]) => s !== t.slug).map(([s, n]) => [n, drive(`w/${t.slug}`, `w/${s}`)])),
    eden: drive(`w/${t.slug}`, 't/eden-project'),
  };
}
export const allTownStats = () => towns.map(townStats);
export { townName };
