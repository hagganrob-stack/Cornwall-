import Link from 'next/link';
import GuidePage from '../../../components/GuidePage';
import { towns } from '../../../lib/data';
import { townFacts } from '../../../lib/townStats';

export const metadata = { alternates: { canonical: '/guides/without-a-car/' }, title: 'Cornwall without a car', description: 'Branch lines, the Ride Cornwall day ticket, the night train and which towns have a station.' };
const LINES = [['St Erth to St Ives', 'Runs beside the sand for much of the way. Best for a beach day without the parking.', 'st-ives'], ['Truro to Falmouth', 'A cathedral city at one end, beaches and boats at the other.', 'falmouth'], ['Liskeard to Looe', 'Down a wooded valley and along the river to the harbour.', 'looe'], ['Par to Newquay', 'Coast to coast, across the middle of the county.', 'newquay'], ['Plymouth to Gunnislake', 'Crosses the high viaduct at Calstock, on the Tamar.', 'calstock']];

export default function NoCar() {
  const st = towns.filter((t) => townFacts(t.slug).station.n && townFacts(t.slug).station.km <= 1.6).sort((a, b) => a.name.localeCompare(b.name));
  return (
    <GuidePage slug="without-a-car" title="Without a car" standfirst="Pick the right base and you can have a proper week by train, bus and on foot."
      sources={[{ label: 'National Rail: Ride Cornwall ticket', url: 'https://www.nationalrail.co.uk/tickets-railcards-and-offers/ticket-types/promotions/ride-cornwall/' }, { label: 'Great Western Railway: Night Riviera sleeper', url: 'https://www.gwr.com/travelling-with-us/night-riviera-sleeper' }, { label: 'Visit Cornwall: scenic railways', url: 'https://www.visitcornwall.com/things-to-do/travel/cornwalls-great-scenic-railways' }, { label: 'Good Journey: car-free Cornwall', url: 'https://www.goodjourney.org.uk/inspiration/cornwall/' }, { label: 'OpenStreetMap contributors (stations)', url: 'https://www.openstreetmap.org/copyright', licence: 'ODbL' }]}
      note="Tickets and timetables change. Check with the operator before you travel."
      wide={<section className="mt-14"><h2 className="mb-6 text-3xl sm:text-4xl">Five branch lines worth the ride</h2><ul className="grid grid-cols-1 gap-x-12 md:grid-cols-2">{LINES.map(([n, d, s]) => <li key={n} className="border-t border-atlantic-950/12 py-5"><Link href={`/towns/${s}/`} className="font-[family-name:var(--font-display)] text-2xl text-atlantic-950 no-underline hover:text-seaglass-600">{n}</Link><p className="mt-1 text-[16px]">{d}</p></li>)}</ul><h2 className="mt-14 mb-5 text-3xl sm:text-4xl">Towns with a station</h2><ul className="flex flex-wrap gap-3">{st.map((t) => <li key={t.slug}><Link href={`/towns/${t.slug}/`} className="pill-link">{t.name}</Link></li>)}</ul></section>}>
      <h2>Getting here</h2>
      <p>The main line runs from Plymouth through Liskeard, Bodmin, St Austell and Truro to Penzance. The Night Riviera sleeper runs between London Paddington and Penzance, so you can go to bed in the city and wake up by the sea. Book berths well ahead for the school holidays.</p>
      <h2>One ticket for the day</h2>
      <p>The Ride Cornwall ticket covers a day on all trains in Cornwall and to Plymouth, and most buses too. On weekdays it’s valid on most trains after 8.45am, and on the St Ives branch line all day. At weekends and on bank holidays you can use it at any time. Buy it from a station, a train conductor or a bus driver.</p>
      <h2>Buses</h2>
      <p>Buses fill in the gaps between stations and serve many of the coastal villages. Summer timetables are fuller than winter ones, and Sundays are thin. Look up your journey home before you set out, using <a href="https://www.traveline.info/" rel="noopener" target="_blank">Traveline</a>.</p>
      <h2>Where to base yourselves</h2>
      <p>St Ives, Falmouth, Looe, Newquay and Penzance all have a station and a beach. We’ve drafted <Link href="/weeks/without-a-car/">a whole week without a car from St Ives</Link>, which you can open and change.</p>
      <h2>Walk one way, ride the other</h2>
      <p>Coast path walks don’t loop, so a train or bus back is handy even if you did drive. See <Link href="/walks/">our walks</Link>.</p>
    </GuidePage>
  );
}
