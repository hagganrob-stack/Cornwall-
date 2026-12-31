import Link from 'next/link';
import ToolHero from '../components/ToolHero';
import OpenSearch from '../components/OpenSearch';
import { Container } from '../components/Blocks';

export const metadata = { title: 'Page not found', description: 'This page isn’t here.', alternates: { canonical: null } };

const WAYS = [
  ['/beaches/', 'Find a beach', 'All 199 of them, with dog rules, tides and lifeguards.'],
  ['/towns/', 'Choose a town', '80 places to stay, and who each one suits.'],
  ['/things-to-do/', 'Plan a day out', 'Gardens, castles, museums and mines.'],
  ['/food-and-drink/', 'Find somewhere to eat', 'Pubs, cafés and restaurants on a map.'],
  ['/weeks/', 'Borrow a ready-made week', 'Seven days planned, ready to change.'],
  ['/raining/', 'Get out of the rain', 'What’s indoors, open and close.'],
];

export default function NotFound() {
  return (
    <>
      <ToolHero title="This page has gone out with the tide" standfirst="It may have moved, or the link might have a typo. Unlike the tide, it probably isn’t coming back.">
        <div className="flex flex-wrap gap-3">
          <Link href="/" className="btn-primary">Back to the start</Link>
          <OpenSearch className="btn-ghost gap-2">Search for a place</OpenSearch>
        </div>
      </ToolHero>
      <Container className="mt-14 sm:mt-20">
        <h2 className="mb-6 text-3xl sm:text-4xl">Try one of these</h2>
        <ul className="grid grid-cols-1 gap-x-12 md:grid-cols-2">
          {WAYS.map(([h, t, d]) => (
            <li key={h} className="border-t border-atlantic-950/15"><Link href={h} className="group block py-5 text-atlantic-950 no-underline hover:text-atlantic-950"><span className="font-[family-name:var(--font-display)] text-2xl group-hover:text-seaglass-600">{t}</span><span className="mt-1 block text-[16px] text-atlantic-950/75">{d}</span></Link></li>
          ))}
        </ul>
        <p className="mt-10 text-[16px] text-atlantic-950/75">Followed a link from one of our own pages? Please <Link href="/corrections/">let us know</Link>.</p>
      </Container>
    </>
  );
}
