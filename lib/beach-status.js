// Beaches you can't currently get onto. They keep their page and their dot on the map, with a warning,
// but are left out of every suggestion, list and count of beaches to visit. Check these before each season.
export const NO_ACCESS = {
  'pedn-vounder': { text: 'The National Trust closed the cliff path to this beach in August 2025, because of erosion and serious incidents in the water. We found no news of it reopening. Enjoy it from the coast path instead.', label: 'Read about the closure', url: 'https://www.countryfile.com/news/national-trust-closes-pedn-vounder-beach-access' },
  'whipsiderry-beach': { text: 'The steps to this beach are closed until further notice after cliff falls, and the tide cuts off the only other way on.', label: 'See Visit Newquay’s notice', url: 'https://www.visitnewquay.org/things-to-do/whipsiderry-beach-p1373533' },
  'porthbeor-beach': { text: 'The steps to this beach are closed because the cliff is still slipping. Stay on the coast path and look down at it from there.', label: 'See the Fal River walk notes', url: 'https://www.falriver.co.uk/see-and-do/walks/creeks-and-cliffs' },
  'fox-cove': { text: 'There’s no way down to this cove from the coast path, and the cliffs are unstable. It’s one to look at from above.', label: 'See the walk notes', url: 'https://www.iwalkcornwall.co.uk/walk/porthcothan_to_harlyn_bus?Mode=map' },
  'pepper-cove': { text: 'There’s no way down to this cove from the coast path, and the cliffs are unstable. It’s one to look at from above.', label: 'See the walk notes', url: 'https://www.iwalkcornwall.co.uk/walk/porthcothan_to_harlyn_bus?Mode=map' },
};
// Reachable, but with a firing range, a scramble, dangerous water or a serious risk of being cut off by the tide.
// People can add these themselves. We never suggest them.
export const TAKE_CARE = new Set(['tregantle-beach', 'tregardock', 'benoath-cove', 'treen-cove', 'great-perhaver-beach', 'great-molunan', 'little-molunan', 'lekerock-cove', 'pentreath', 'rinsey', 'little-lantic-bay', 'gunwalloe-beach', 'boat-cove', 'maer-low-cliff-beach', 'porthbean', 'beacon-cove-mawgan-porth']);
