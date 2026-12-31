// Longer articles, shown first on /guides/. [slug, short name, description, search words, minutes to read]
export const ARTICLES = [
  ['best-walks', 'The best walks in Cornwall', 'Eleven stretches of coast, and the shipwrecks, saints and love affairs they pass.', 'best walks hike hiking coast path circular', 14],
  ['best-surf-beaches', 'The best places to surf in Cornwall', 'Where to go by level, and which beach works in which wind.', 'best surf surfing waves beginners fistral'],
  ['paddleboarding', 'Paddleboarding in Cornwall', 'Sheltered rivers, calm bays and lakes, with the tide and wind each one needs.', 'paddle board sup kayak river'],
  ['bodmin-moor-walks', 'Walks on Bodmin Moor', 'Tors, stone circles and waterfalls, and how not to get lost.', 'moor rough tor brown willy cheesewring minions golitha'],
  ['where-to-see-seals', 'Where to see seals in Cornwall', 'Clifftops, boat trips and a rescue centre, without disturbing them.', 'seal seals wildlife godrevy pups'],
];
export const ARTICLE_DATE = '2026-12-31';

// Places each article covers, so their own pages can link back to it. b beach, w town, t thing to do.
const COVERS = {
  'best-walks': 'b/porth-kidney-sands b/hayle-bay b/trebarwith-strand b/swanpool-beach b/chapel-porth-beach b/kynance-cove b/talland-sand b/porthcurno b/porthgwarra b/lantic-bay b/crackington-haven t/wheal-coates t/tintagel-castle w/st-ives w/st-agnes w/looe w/polperro w/tintagel w/boscastle w/sennen-cove w/porthcurno w/zennor',
  'best-surf-beaches': 'b/hayle-bay b/harlyn-bay b/widemouth-sands b/summerleaze-beach b/sennen-cove b/porthmeor-beach b/holywell-beach b/praa-sands b/fistral-beach b/constantine-bay b/chapel-porth-beach b/gwynver-beach w/newquay w/bude w/polzeath w/widemouth-bay w/st-ives',
  paddleboarding: 'b/loe-beach b/grebe-beach b/the-gannel b/maenporth-beach b/carbis-bay-beach b/porthcurnick t/national-trust-cotehele w/st-mawes w/lostwithiel w/falmouth w/crantock w/mylor-bridge w/calstock',
  'bodmin-moor-walks': 't/the-cheesewring t/hurlers-stone-circles t/cardinham-woods t/king-donierts-stone w/bodmin w/liskeard w/camelford w/st-neot',
  'where-to-see-seals': 'b/godrevy-beach b/towan-beach t/national-trust-godrevy t/national-trust-lizard-point t/mullion-cove t/cornish-seal-sanctuary w/newquay w/st-ives w/the-lizard w/gweek w/gwithian w/mullion',
};
export const articlesAbout = (key) => ARTICLES.filter(([s]) => COVERS[s].split(' ').includes(key));
