// Beach rows for the illustrated map: position on the drawing, bearing, dog rule and (for picks) a photo.
import { beaches, towns, heroImage, imgSrc, displayName, townName, isLifeguarded } from './data';
import { dogRule } from './dogs';
import { PHOTO_PICKS } from './covers';
import { project } from './projection';

const r1 = (n) => +n.toFixed(1);
export const mapRows = () =>
  beaches
    .map((b) => {
      const i = heroImage(b);
      const [x, y] = project(b.lat, b.lng);
      const strong = i?.width > 1500 && (b.size.value === 'large' || b.size.value === 'medium');
      return {
        s: b.slug, n: displayName(b), t: townName(b.town), x: r1(x), y: r1(y), f: b.facing.bearing ?? null, dog: dogRule(b.dogs), no: !!b.noAccess, care: !!b.takeCare, life: isLifeguarded(b),
        // Order for the photo picks: hand-picked photos, then a sharp photo and a decent-sized beach first, then lifeguarded.
        rank: (PHOTO_PICKS.includes(b.slug) ? 100 - PHOTO_PICKS.indexOf(b.slug) : 0) + (strong ? 4 : 0) + (isLifeguarded(b) ? 2 : 0) + (i ? 1 : 0),
        ...(i ? { img: imgSrc(i), by: `${i.photographer || 'unknown'}${i.licence ? ` · ${i.licence}` : ''}` } : {}),
      };
    })
    .sort((a, b) => b.rank - a.rank || a.n.localeCompare(b.n));

// Town labels drawn on the map: [slug, dx, dy, anchor, minor]
const LABELS = [
  ['bude', 14, 6, 'start'], ['padstow', 20, 42, 'start'], ['newquay', 16, 12, 'start'], ['st-ives', 6, 46, 'middle'], ['penzance', -2, -16, 'middle', 1],
  ['truro', 0, -14, 'middle'], ['falmouth', -14, 4, 'end', 1], ['fowey', 0, -22, 'middle', 1], ['looe', 0, -20, 'middle'], ['bodmin', 12, 7, 'start', 1], ['port-isaac', 14, 24, 'start', 1], ['launceston', -14, 6, 'end', 1], ['st-austell', -4, -14, 'middle', 1],
];
export const mapLabels = () =>
  LABELS.map(([slug, dx, dy, anchor, minor]) => {
    const t = towns.find((x) => x.slug === slug);
    if (!t) return null;
    const [x, y] = project(t.lat, t.lng);
    return { n: t.name, x: r1(x), y: r1(y), dx, dy, anchor, minor: !!minor };
  }).filter(Boolean);
