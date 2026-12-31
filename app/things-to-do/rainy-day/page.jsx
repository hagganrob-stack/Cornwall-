import Link from 'next/link';
import { TTD_ROUNDUPS, ttdRoundupItems, ttdLinks, ttdTownLinks } from '../../../lib/ttd';
import PlaceLists, { PillRow } from '../../../components/PlaceLists';
import Roundup from '../../../components/Roundup';

const r = TTD_ROUNDUPS['rainy-day'];
const path = '/things-to-do/rainy-day/';
const LISTS = [
  ['Small children', 'Tanks to press noses against and places to burn off steam.', ttdLinks(['blue-reef-aquarium-newquay', 'national-lobster-hatchery', 'fowey-aquarium', 'mevagissey-aquarium', 'kidzworld-adventure-play', 'raze-the-roof-family-entertainment-centre', 'paradise-park-and-junglebarn'])],
  ['Older ones and teenagers', 'Trampolines, puzzles and a jail. Most escape rooms need booking.', ttdLinks(['super-tramp-bodmin-trampoline-park', 'bodmin-jail-museum', 'pirates-quest-adventure-golf', 'escape-rooms-cornwall-penzance', 'enigma-escape-cornwall', 'carnglaze-caverns'])],
  ['Art and history', 'Galleries and museums you can take slowly.', ttdLinks(['tate-st-ives', 'penlee-house-gallery-and-museum', 'national-maritime-museum-cornwall', 'cornwall-museum-and-art-gallery', 'the-museum-of-witchcraft-and-magic', 'kresen-kernow'])],
  ['Free to get in', 'Their own websites say entry is free.', ttdLinks(['falmouth-art-gallery', 'saint-agnes-museum', 'perranzabuloe-museum', 'liskeard-museum', 'moseley-heritage-museum'])],
  ['Down a mine', 'Cornwall’s own wet-weather speciality. Check tour times and age limits.', ttdLinks(['geevor-tin-mine-museum', 'king-edward-mine-museum', 'national-trust-east-pool-mine', 'poldark-mine-and-the-cornish-national-heritage-collection', 'wheal-martyn-clay-works'])],
  ['Half in, half out', 'For days when it can’t make up its mind.', ttdLinks(['eden-project', 'national-trust-lanhydrock-house-and-garden', 'national-trust-cotehele', 'trerice', 'pendennis-castle'])],
];
export const metadata = { alternates: { canonical: path }, title: r.title, description: `${ttdRoundupItems(r).length} indoor activities and part-covered days out in Cornwall: aquariums, museums, soft play, mines and houses, sorted by who’s coming and where you’re staying.` };

export default function Page() {
  return (
    <Roundup
      kind="attraction"
      title={r.title}
      path={path}
      intro={r.intro}
      criteria={r.criteria}
      lead={<PlaceLists title="Pick by who’s coming" intro={<p>Showers often clear in an hour or two, so don’t write off the whole day. Need somewhere right now? <Link href="/raining/">It’s raining, now what?</Link> finds indoor places near you that should be open.</p>} lists={LISTS} />}
      more={<PillRow title="Indoor activities near where you’re staying" items={ttdTownLinks(r)} />}
      crumbs={[['Home', '/'], ['Things to do', '/things-to-do/'], [r.label]]}
      items={ttdRoundupItems(r).map((b) => ({ b })).sort((a, b) => a.b.name.localeCompare(b.b.name))}
      sources={[{ label: 'Google Maps listings (via SerpApi)', url: 'https://www.google.com/maps' }, { label: 'Each attraction’s official website (linked on its page)', url: '/editorial-policy/' }]}
    />
  );
}
