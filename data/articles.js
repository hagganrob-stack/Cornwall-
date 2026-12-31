// Longer articles, shown first on /guides/. [slug, short name, description, search words, minutes to read]
export const ARTICLES = [
  ['best-walks', 'The best walks in Cornwall', 'Eleven stretches of coast, and the shipwrecks, saints and love affairs they pass.', 'best walks hike hiking coast path circular', 14],
  ['best-surf-beaches', 'The best places to surf in Cornwall', 'Twelve beaches, gentlest first, and how an undertaker and an ice-cream man started it all.', 'best surf surfing waves beginners fistral', 9],
  ['paddleboarding', 'Paddleboarding in Cornwall', 'Up the creeks to oak woods, egrets and a pub with a pontoon. With the tides you’ll need.', 'paddle board sup kayak river', 8],
  ['bodmin-moor-walks', 'Walks on Bodmin Moor', 'A king’s gold cup, a pool with no bottom and the hill everybody giggles at.', 'moor rough tor brown willy cheesewring minions golitha', 8],
  ['where-to-see-seals', 'Where to see seals in Cornwall', 'Where they sleep, who they are, and how to be the most boring thing on the coast.', 'seal seals wildlife godrevy pups', 6],
  ['best-towns', 'The best towns in Cornwall', 'Twelve towns as people: who’s clever, who’s doing well out of fish, and who used to run the place.', 'best towns prettiest seaside stay visit', 9],
  ['best-pubs', 'The best pubs in Cornwall', 'A pub for the day you’re having, with the tall stories checked.', 'best pubs inn beer ale fire sea', 7],
  ['cornwall-road-trip', 'A Cornwall road trip', 'Seven days round the edge, by chain ferry, clifftop and very small lane.', 'road trip drive route itinerary campervan tour', 7],
  ['sea-pools', 'Sea pools in Cornwall', 'Ten places to swim when the Atlantic’s in a mood, and when the tide lets you.', 'sea pool tidal pool swim lido bude jubilee', 6],
  ['doc-martin-locations', 'Where Doc Martin was filmed', 'A walk round Port Isaac, where the fiction’s good and the real stories are better.', 'doc martin port isaac portwenn filmed film tv', 6],
];
export const ARTICLE_DATE = '2026-12-31';

// Places each article covers, so their own pages can link back to it. b beach, w town, t thing to do, f food.
const COVERS = {
  'best-walks': 'b/porth-kidney-sands b/hayle-bay b/trebarwith-strand b/swanpool-beach b/chapel-porth-beach b/kynance-cove b/talland-sand b/porthcurno b/porthgwarra b/lantic-bay b/crackington-haven t/wheal-coates t/tintagel-castle w/st-ives w/st-agnes w/looe w/polperro w/tintagel w/boscastle w/sennen-cove w/porthcurno w/zennor',
  'best-surf-beaches': 'b/hayle-bay b/harlyn-bay b/widemouth-sands b/summerleaze-beach b/sennen-cove b/porthmeor-beach b/holywell-beach b/praa-sands b/fistral-beach b/constantine-bay b/chapel-porth-beach b/gwynver-beach w/newquay w/bude w/polzeath w/widemouth-bay w/st-ives',
  paddleboarding: 'b/loe-beach b/grebe-beach b/the-gannel b/maenporth-beach b/carbis-bay-beach b/porthcurnick t/national-trust-cotehele w/st-mawes w/lostwithiel w/falmouth w/crantock w/mylor-bridge w/calstock',
  'bodmin-moor-walks': 't/the-cheesewring t/hurlers-stone-circles t/cardinham-woods t/king-donierts-stone w/bodmin w/liskeard w/camelford w/st-neot',
  'where-to-see-seals': 'b/godrevy-beach b/towan-beach t/national-trust-godrevy t/national-trust-lizard-point t/mullion-cove t/cornish-seal-sanctuary w/newquay w/st-ives w/the-lizard w/gweek w/gwithian w/mullion',
  'best-towns': 'w/falmouth w/st-ives w/penzance w/padstow w/fowey w/porthleven w/bude w/looe w/truro w/st-just w/lostwithiel w/launceston',
  'best-pubs': 'w/helston w/zennor w/cadgwith w/porthleven w/mylor-bridge w/st-agnes w/penzance f/the-blue-anchor-inn f/pandora-inn f/cadgwith-cove-inn f/the-ship-inn-porthleven f/the-tinners-arms f/the-gurnards-head f/the-logan-rock-inn f/the-star-inn-st-just f/admiral-benbow f/the-driftwood-spars',
  'cornwall-road-trip': 'w/torpoint w/kingsand w/cawsand w/polperro w/mevagissey w/charlestown w/portloe w/st-mawes w/coverack w/cadgwith w/mousehole w/porthcurno w/boscastle w/tintagel w/crackington-haven t/king-harry-ferry t/lands-end',
  'sea-pools': 'b/summerleaze-beach b/trevone-beach b/treyarnon-beach b/porthtowan-beach b/portreath-beach t/chapel-rock-pool t/cape-cornwall w/bude w/penzance w/trevone w/perranporth w/mousehole w/porthtowan w/portreath',
  'doc-martin-locations': 'w/port-isaac b/port-gaverne-beach b/treyarnon-beach f/the-golden-lion-port-isaac f/the-slipway-port-isaac',
};
export const articlesAbout = (key) => ARTICLES.filter(([s]) => COVERS[s].split(' ').includes(key));
