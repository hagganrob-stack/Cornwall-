// Cover photo for each longer feature: the page's own header and its card everywhere else.
import { townBySlug } from './data';
import { beachPhoto, beachShot, sightPhoto } from './articles';

const townShot = (s, n) => { const i = townBySlug(s)?.images?.[n]; if (!i) throw new Error(`No photo ${n} for ${s}`); return i; };
const COVER = {
  'best-walks': () => sightPhoto('wheal-coates', 2),
  'best-surf-beaches': () => beachPhoto('constantine-bay'),
  paddleboarding: () => beachPhoto('carbis-bay-beach'),
  'bodmin-moor-walks': () => sightPhoto('hurlers-stone-circles', 1),
  'where-to-see-seals': () => beachShot('godrevy-beach', 0),
  'best-towns': () => townShot('porthleven', 3),
  'best-pubs': () => townShot('crantock', 0),
  'cornwall-road-trip': () => beachShot('porthcurno', 1),
  'sea-pools': () => beachShot('summerleaze-beach', 1),
  'doc-martin-locations': () => townShot('port-isaac', 3),
  'prettiest-villages': () => townShot('polperro', 1),
  'places-to-visit': () => sightPhoto('st-michaels-mount', 0),
  'dog-friendly-days-out': () => beachShot('constantine-bay', 1),
  'cornish-place-names': () => beachShot('trevone-beach', 0),
  'devon-or-cornwall': () => beachShot('holywell-beach', 0),
};
export const coverOf = (slug) => COVER[slug]();
