import Link from 'next/link';
import GuidePage from '../../../components/GuidePage';
import { towns } from '../../../lib/data';
import { townFacts } from '../../../lib/townStats';

export const metadata = { alternates: { canonical: '/guides/parking/' }, title: 'Parking in Cornwall', description: 'Car parks by town, how charging works and how to avoid the summer queue.' };

export default function Parking() {
  const rows = towns.map((t) => ({ t, p: (townFacts(t.slug).parking.named || []).map((c) => (c.name === 'Sloop Car Park' ? { ...c, fee: null } : c)).slice(0, 4) })).filter((r) => r.p.length).sort((a, b) => a.t.name.localeCompare(b.t.name));
  return (
    <GuidePage slug="parking" title="Parking" standfirst="Old harbours weren’t built for cars. A little planning saves a lot of circling."
      sources={[{ label: 'OpenStreetMap contributors (car parks, charges and spaces)', url: 'https://www.openstreetmap.org/copyright', licence: 'ODbL' }, { label: 'Cornwall Council: parking', url: 'https://www.cornwall.gov.uk/transport-parking-and-streets/parking/' }]}
      note="Car parks come from map data, which can be out of date or incomplete. We don’t list prices, because they change by season."
      wide={<section className="mt-14"><h2 className="mb-2 text-3xl sm:text-4xl">Car parks by town</h2><p className="mb-6 max-w-[62ch] text-[16px] text-atlantic-950/75">Up to four named car parks nearest the middle of each place. “Charge” and “free” are as marked on the map, so check the board when you arrive.</p><ul className="grid grid-cols-1 gap-x-12 md:grid-cols-2">{rows.map(({ t, p }) => <li key={t.slug} className="border-t border-atlantic-950/12 py-5"><Link href={`/towns/${t.slug}/`} className="font-[family-name:var(--font-display)] text-2xl text-atlantic-950 no-underline hover:text-seaglass-600">{t.name}</Link><ul className="mt-2 space-y-1 text-[16px]">{p.map((x) => <li key={x.name}>{x.name}<span className="text-atlantic-950/65">{`, ${x.km < 1 ? `${Math.max(50, Math.round(x.km * 20) * 50)} m` : `${x.km.toFixed(1)} km`} from the middle`}{x.fee === 'yes' ? ', charge' : x.fee === 'no' ? ', free' : ''}{x.spaces ? `, ${x.spaces} spaces` : ''}</span></li>)}</ul></li>)}</ul></section>}>
      <h2>In summer, get there early</h2>
      <p>At small coves there may be one car park and nothing else. In the school holidays, aim to arrive before ten or after three. If it’s full, go somewhere else on your list and don’t leave the car in a lane: farm traffic and ambulances need the width.</p>
      <h2>Park at the edge and walk or ride in</h2>
      <p>St Ives, Polperro, Port Isaac and Mousehole all have very narrow streets. Use the first big car park you come to. For St Ives, you can also leave the car at St Erth station and take the branch line along the bay.</p>
      <h2>Paying</h2>
      <p>Most car parks charge, and many charge in the evening and in winter too. Council car parks accept payment by phone. Signal is patchy on the coast, so set up the app before you leave, and keep some coins in the car for private ones.</p>
      <h2>Members and Blue Badge holders</h2>
      <p>National Trust members can usually park free at National Trust car parks by scanning their card. At Council car parks, Blue Badge holders whose vehicle is adapted for them to drive can park free. For other badge holders the rules vary, so read the board.</p>
      <h2>Beaches</h2>
      <p>Each <Link href="/beaches/">beach page</Link> shows the nearest car park we know about and how far it is from the sand. If you’re choosing a base, <Link href="/where-to-stay/">our quiz</Link> can look for somewhere with a beach you can walk to.</p>
    </GuidePage>
  );
}
