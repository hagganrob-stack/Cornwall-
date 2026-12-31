import Link from 'next/link';
import GuidePage from '../../../components/GuidePage';
import { Callout } from '../../../components/Blocks';
import { beachBySlug, displayName, townName, has } from '../../../lib/data';
import ACCESS from '../../../data/beach-access.json';

export const metadata = { alternates: { canonical: '/guides/accessible-beaches/' }, title: 'Accessible beaches in Cornwall', description: 'Beaches with sand chairs or beach wheelchairs, who to ring, and how far the nearest car park and road are.' };
// Contacts as published on Visit Cornwall's accessibility page.
const CHAIRS = [
  ['summerleaze-beach', 'Summerleaze Beach Office', '01288 352226'], ['hayle-bay', 'Wavehunters Surf School', '07969 660014'], ['mawgan-porth', 'Betty’s News', '01637 860240'],
  ['watergate-beach', 'Watergate Bay Hotel', '01637 860543', 'Visit Newquay says Wavehunters Surf School on the beach has the chair, free, with something left as security.'],
  ['towan-beach', 'Blue Reef Aquarium', '01637 878134', 'Free, first come first served, with a deposit item.'], ['fistral-beach', 'Fistral Beach Surf Hire', '01637 850584', 'Visit Newquay says two chairs are free to borrow from Fistral Beach Surf School, first come first served.'],
  ['harbour-beach-newquay', 'The Boathouse restaurant', null, 'Lent from the restaurant when it’s open. It can’t be reserved.'],
  ['perran-beach-perranporth-2', 'Perranporth Garden Charities', '07881 521730'], ['trevaunance-cove', 'St Agnes Surf Life Saving Club', '07846 241861'], ['hayle-towans-beach', 'Riviere Sands Holiday Park', '01736 752132'], ['porthminster-beach', 'Porthminster Beach Cafe', '01736 795352'],
  ['marazion-beach', 'St Michael’s Mount', '01736 710265'], ['maenporth-beach', 'Life’s a Beach Cafe', '07887 500104'], ['gyllyngvase-beach', 'Gylly Beach Cafe', '01326 312884'], ['pentewan-beach', 'Cornwall Watersports', '01726 842939'], ['par-sands', 'Par Sands Holiday Park', '01726 812868'],
  ['readymoney-cove-beach', 'Fowey Beach Shop', '07980 311646'], ['east-looe-beach', 'Looe Town Trust Seafront Workshops', '01503 263709'], ['seaton-beach', 'Seaton Beach Cafe', '01503 250621'],
];
const round = (m) => (m < 60 ? 'right beside it' : `about ${Math.round(m / 50) * 50} m away`);

export default function Accessible() {
  return (
    <GuidePage slug="accessible-beaches" title="Beaches for everyone" standfirst="Beaches where Visit Cornwall or Visit Newquay lists a sand chair, with the number to ring first."
      sources={[{ label: 'Visit Cornwall: accessible Cornwall', url: 'https://www.visitcornwall.com/accessibility' }, { label: 'Visit Newquay: beach wheelchair hire', url: 'https://www.visitnewquay.org/visitor-information/accessibility/beach-wheelchair-hire' }, { label: 'OpenStreetMap contributors (car parks and toilets)', url: 'https://www.openstreetmap.org/copyright', licence: 'ODbL' }]}
      note="We haven’t checked these chairs ourselves. Schemes change hands and chairs go in for repair, so ring before you travel."
      wide={<section className="mt-14"><h2 className="mb-6 text-3xl sm:text-4xl">Where to find a sand chair</h2><ul className="grid grid-cols-1 gap-x-12 md:grid-cols-2">{CHAIRS.map(([s, who, tel, extra]) => { const b = beachBySlug(s), a = ACCESS[s]; return (
        <li key={s} className="border-t border-atlantic-950/12 py-5"><Link href={`/beaches/${s}/`} className="font-[family-name:var(--font-display)] text-2xl text-atlantic-950 no-underline hover:text-seaglass-600">{displayName(b)}</Link><p className="text-[15px] text-atlantic-950/70">Near {townName(b.town)}</p><p className="mt-2 text-[16px]">{who}{tel ? <>, <a href={`tel:${tel.replace(/\s/g, '')}`} className="whitespace-nowrap">{tel}</a></> : null}. {extra}</p><p className="mt-1 text-[15px] text-atlantic-950/75">{a?.park != null ? `Nearest mapped car park ${round(a.park)}. ` : ''}{has(b.toilets) ? 'Toilets nearby.' : ''}</p></li>); })}</ul></section>}>
      <Callout tone="info" title="Ring first">Most chairs can’t be booked far ahead, and some are only lent when the café or surf school is open. Ask about hoists, changing space, the slope down and where to park.</Callout>
      <h2>What a sand chair does</h2>
      <p>Ordinary wheelchairs and scooters sink in soft sand. Beach wheelchairs have wide wheels that spread the weight. Most need someone to push, and they’re only for the beach they’re hired from.</p>
      <h2>Choosing a beach</h2>
      <p>The tide matters as much as the car park. When it’s falling, it leaves firm, damp sand that’s easier to cross; at high tide there may be only soft sand or none. Each beach page shows predicted tide times and what we know about steps and paths from map data. The map doesn’t record gradients or surfaces well, so ask locally too.</p>
      <h2>Surfing</h2>
      <p>Big Blue Surf School in Bude says it offers adaptive lessons for disabled people. See <Link href="/guides/surf-lessons/">our surf lessons guide</Link>.</p>
      <h2>Beyond the beach</h2>
      <p>The South West Coast Path website lets you search for easier-going stretches. For places to stay, look for a National Accessible Scheme rating, and ask for photos and door widths before you pay.</p>
    </GuidePage>
  );
}
