import { FOOD_ROUNDUPS, foodRoundupItems, townFoodPairs, townFoodPath, townFoodItems } from '../../../lib/foodRoundups';
import Roundup from '../../../components/Roundup';
import PlaceLists, { PillRow } from '../../../components/PlaceLists';
import { featureYes } from '../../../lib/data';

const r = FOOD_ROUNDUPS['sunday-roast'];
const path = '/food-and-drink/sunday-roast/';
export const metadata = { alternates: { canonical: path }, title: r.title, description: `${foodRoundupItems(r).length} pubs and restaurants in Cornwall whose own websites mention a Sunday roast, Sunday lunch or carvery, listed by town, with sea views, dogs and children marked.` };

const near = townFoodPairs().filter((x) => x.roundup === r).map(({ town }) => [`${town.name} (${townFoodItems(town, r).length})`, townFoodPath(town, r)]).sort((a, b) => a[0].localeCompare(b[0]));
const pick = (test) => foodRoundupItems(r).filter(test).sort((a, b) => a.name.localeCompare(b.name)).slice(0, 8).map((v) => [v.name, `/food-and-drink/${v.slug}/`]);
const yes = (...f) => (v) => f.every((k) => featureYes(v, k));

export default function Page() {
  return (
    <Roundup
      kind="food"
      title={r.title}
      path={path}
      intro={r.intro}
      criteria={r.criteria}
      lead={<>
        <PillRow title="Sunday lunch near you" items={near} />
        <PlaceLists title="Pick by what matters" intro={<p>Each list shows up to eight places, in alphabetical order, whose own websites mention everything in the heading. Many pubs stop serving roasts when they run out, so ring before you set off.</p>} lists={[
          ['With a sea or river view', 'Their websites mention a waterside spot or a view of the sea, a beach or an estuary.', pick(yes('seaView'))],
          ['With the dog and a garden', 'Dogs welcome, and somewhere to sit outside. Ask whether that means the bar or the dining room.', pick(yes('dogFriendly', 'beerGarden'))],
          ['With children and the dog', 'Children and dogs are both welcome.', pick(yes('familyFriendly', 'dogFriendly'))],
          ['Vegan or gluten-free', 'Both are mentioned. Check there’s a roast to match when you book.', pick(yes('vegan', 'glutenFree'))],
        ]} />
      </>}
      crumbs={[['Home', '/'], ['Food and drink', '/food-and-drink/'], [r.label]]}
      items={foodRoundupItems(r).map((b) => ({ b })).sort((a, b) => a.b.name.localeCompare(b.b.name))}
      sources={[{ label: 'Google Maps listings (via SerpApi)', url: 'https://www.google.com/maps' }, { label: 'Each venue’s own website (quoted on its page)', url: '/editorial-policy/' }]}
    />
  );
}
