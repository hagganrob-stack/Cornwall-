// Build-time access to the data pipeline's JSON. Nothing here runs in the browser.
import beaches from '../data/beaches.json';
import towns from '../data/towns.json';
import regions from '../data/regions.json';
import attractions from '../data/attractions.json';
import food from '../data/food.json';
import { COVERS } from './covers';

export const NOT_STATED = 'not stated';
export { beaches, towns, regions, attractions, food };
export const foodBySlug = (s) => food.find((v) => v.slug === s);
export const attractionBySlug = (s) => attractions.find((a) => a.slug === s);
export const beachBySlug = (s) => beaches.find((b) => b.slug === s);
export const townBySlug = (s) => towns.find((t) => t.slug === s);
export const regionBySlug = (s) => regions.find((r) => r.slug === s);
export const has = (f) => !!(f && f.value && f.value !== NOT_STATED);
export const isLifeguarded = (b) => b.lifeguards.value.startsWith('RNLI');

// Hero photo: a manually approved one (hero: true) wins, else the best-scored candidate.
const cover = (place) => { const ids = [COVERS.beaches[place?.slug], COVERS.towns[place?.slug]]; return place?.images?.find((i) => ids.includes(i.file)); };
export const heroImage = (place) => place?.images?.find((i) => i.hero) || cover(place) || place?.images?.[0] || null;
export const displayName = (b) => b.customTitle || b.name;
export const townName = (slug) => townBySlug(slug)?.name || slug;

// Newest "last checked" date across a set of places, for listing pages.
export const latestChecked = (list) => list.map((p) => p.lastChecked).filter(Boolean).sort().at(-1) || null;

// Dog restriction in a given month (1-12): does the Council restriction cover any of that month?
export function dogsRestrictedInMonth(b, month) {
  const d = b.dogs;
  if (!d.councilListed) return false;
  if (d.allYear) return true;
  const from = +d.from.slice(0, 2);
  const to = +d.to.slice(0, 2);
  return from <= to ? month >= from && month <= to : month >= from || month <= to;
}

export const fmtDate = (iso) => (iso ? new Date(iso + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) : '');

// Plain photo objects for the client-side gallery, with everything the credit needs.
export const galleryPhotos = (images) =>
  images.map((i) => ({ src: imgSrc(i), alt: (i.title || '').replace(/ [-–] geograph\.org\.uk.*$/, ''), by: i.photographer || 'unknown', link: i.sourceUrl, licence: i.licence, licenceUrl: i.licenceUrl, via: i.via }));

// Compact rows for the client-side beach finder.
export const beachRows = () =>
  beaches.map((b) => {
    const img = heroImage(b);
    return {
      slug: b.slug,
      name: displayName(b),
      town: townName(b.town),
      region: b.region,
      dogsListed: b.dogs.councilListed,
      dogsAllYear: !!b.dogs.allYear,
      dogsLeads: b.dogs.restriction === 'leads',
      dogFrom: b.dogs.from || null,
      dogTo: b.dogs.to || null,
      lifeguards: isLifeguarded(b),
      parking: has(b.parking),
      toilets: has(b.toilets),
      cafe: has(b.cafeNearby),
      surf: has(b.surf),
      size: has(b.size) ? b.size.value : null,
      facing: has(b.facing) ? b.facing.value : null,
      bearing: b.facing.bearing ?? null,
      surface: has(b.surface) ? b.surface.value : null,
      lat: b.lat,
      lng: b.lng,
      img: img ? { src: imgSrc(img), by: img.photographer, licence: img.licence } : null,
    };
  });

// Source URL for a photo, capped at 1920px wide. Wikimedia originals ("unscaled") can be 4000px+,
// so they are rewritten to a standard 1920px thumbnail when the original is wider than that.
export function imgSrc(image) {
  if (!image) return null;
  const src = image.thumbUrl || image.url;
  const thumb = src.match(/^(https:\/\/(?:upload|thumb)\.wikimedia\.org\/wikipedia\/commons\/thumb\/[^?]+\/)(\d+)px-([^/?]+)/);
  if (thumb) return `${thumb[1]}${Math.min(+thumb[2], 1920)}px-${thumb[3]}`;
  const orig = src.match(/^https:\/\/upload\.wikimedia\.org\/wikipedia\/commons\/(\w\/\w\w)\/([^/?]+)/);
  if (orig) return image.width > 1920 ? `https://upload.wikimedia.org/wikipedia/commons/thumb/${orig[1]}/${orig[2]}/1920px-${orig[2]}` : src.split('?')[0];
  return src;
}

// Compact rows for the client-side things-to-do finder.
export const attractionRows = () =>
  attractions.map((a) => {
    const img = heroImage(a);
    return {
      slug: a.slug,
      name: a.customTitle || a.name,
      category: a.category,
      town: townName(a.town),
      region: a.region,
      setting: has(a.setting) ? a.setting.value : null,
      rainy: has(a.rainyDay),
      kids: has(a.kids),
      free: a.entry.value === 'free',
      paid: a.entry.value === 'paid',
      allow: has(a.allow) ? a.allow.value : null,
      lat: a.lat,
      lng: a.lng,
      img: img ? { src: imgSrc(img), by: img.photographer, licence: img.licence } : null,
    };
  });

// Food & drink: facility flags confirmed by the venue's own website.
export const FOOD_FEATURES = [
  ['food', 'Food served'],
  ['vegan', 'Vegan options'],
  ['vegetarian', 'Vegetarian options'],
  ['glutenFree', 'Gluten-free options'],
  ['sundayRoast', 'Sunday roast'],
  ['dogFriendly', 'Dogs welcome'],
  ['familyFriendly', 'Children welcome'],
  ['seaView', 'Sea views'],
  ['beerGarden', 'Beer garden'],
  ['outdoorSeating', 'Outdoor seating'],
  ['realAle', 'Real ale'],
  ['liveMusic', 'Live music'],
  ['pubQuiz', 'Quiz night'],
];
export const KIND_LABEL = { pub: 'Pub', restaurant: 'Restaurant', cafe: 'Café', bar: 'Bar' };
export const featureYes = (v, k) => v.features?.[k]?.value === 'yes';

export const foodRows = () =>
  food.map((v) => {
    const img = heroImage(v);
    return {
      slug: v.slug,
      name: v.customTitle || v.name,
      kind: v.kind,
      category: v.category,
      town: townName(v.town),
      region: v.region,
      ...Object.fromEntries(FOOD_FEATURES.map(([k]) => [k, featureYes(v, k)])),
      rating: v.rating?.value || null,
      reviews: v.rating?.reviews || 0,
      lat: +(+v.lat).toFixed(5),
      lng: +(+v.lng).toFixed(5),
      img: img ? { src: imgSrc(img), by: img.photographer, licence: img.licence } : null,
    };
  });
