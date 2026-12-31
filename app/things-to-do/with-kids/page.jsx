import Link from 'next/link';
import { TTD_ROUNDUPS, ttdRoundupItems, ttdLinks, ttdTownLinks } from '../../../lib/ttd';
import PlaceLists, { PillRow } from '../../../components/PlaceLists';
import Roundup from '../../../components/Roundup';

const r = TTD_ROUNDUPS['with-kids'];
const path = '/things-to-do/with-kids/';
const LISTS = [
  ['Under fives', 'Animals, small trains and somewhere to run.', ttdLinks(['lappa-valley', 'paradise-park-and-junglebarn', 'fowey-aquarium', 'national-lobster-hatchery', 'polperro-model-village', 'macdonalds-farm'])],
  ['Primary age', 'Big enough to fill a whole day.', ttdLinks(['cornish-seal-sanctuary', 'newquay-zoo', 'camel-creek-family-adventure-park', 'eden-project', 'screech-owl-sanctuary-and-animal-park', 'porfell-wildlife-park-and-sanctuary'])],
  ['Teenagers', 'Heights, speed and salt water. Book ahead in the holidays.', ttdLinks(['hangloose-adventure', 'adrenalin-quarry', 'via-ferrata-cornwall', 'super-tramp-bodmin-trampoline-park', 'newquay-activity-centre-surf-school'])],
  ['Everybody at once', 'Castles, mazes and grounds with room to spread out.', ttdLinks(['pendennis-castle', 'st-michaels-mount', 'glendurgan', 'national-trust-lanhydrock-house-and-garden', 'restormel-castle', 'national-trust-cotehele'])],
];
export const metadata = { alternates: { canonical: path }, title: r.title, description: `${ttdRoundupItems(r).length} family days out in Cornwall, from aquariums and wildlife parks to high ropes, with ideas by age, for wet days and near where you’re staying.` };

export default function Page() {
  return (
    <Roundup
      kind="attraction"
      title={r.title}
      path={path}
      intro={r.intro}
      criteria={r.criteria}
      lead={<PlaceLists title="Ideas by age" intro={<p>The ages are our own rough guide, so check height and age limits before you promise anything. Wet morning? See <Link href="/things-to-do/rainy-day/">what to do when it rains</Link>. Just want sand? These are the <Link href="/beaches/family-friendly/">beaches with lifeguards and toilets</Link>.</p>} lists={LISTS} />}
      more={<PillRow title="Things to do with kids, town by town" items={ttdTownLinks(r)} />}
      crumbs={[['Home', '/'], ['Things to do', '/things-to-do/'], [r.label]]}
      items={ttdRoundupItems(r).map((b) => ({ b })).sort((a, b) => a.b.name.localeCompare(b.b.name))}
      sources={[{ label: 'Google Maps listings (via SerpApi)', url: 'https://www.google.com/maps' }, { label: 'Each attraction’s official website (linked on its page)', url: '/editorial-policy/' }]}
    />
  );
}
