import Link from 'next/link';
import { PRACTICAL } from '../../data/practical';
import { weeks } from '../../lib/weeks';
import { walks } from '../../lib/walks';
import FeatureCards from '../../components/FeatureCards';
import ToolHero from '../../components/ToolHero';
import { Container, SectionHeading } from '../../components/Blocks';

export const metadata = { alternates: { canonical: '/guides/' }, title: 'Guides and tools for a week in Cornwall', description: 'The best walks, towns, pubs, surf beaches and sea pools in Cornwall, a seven-day road trip, ready-made weeks, when to visit and where to stay.' };
const BIG = [
  ['/weeks/', 'Itineraries', `${weeks.length} day-by-day plans for 3, 5 or 7 days.`, '#0d7f78'],
  ['/where-to-stay/', 'Where should we stay?', 'A few questions, then three towns with reasons.', '#c2412d'],
  ['/walks/', 'Coast path walks', `${walks.length} walks with height profiles and pubs marked.`, '#1d4f7c'],
  ['/months/', 'When to go', 'Weather, crowds, dogs and daylight, month by month.', '#0b1d2e'],
];
const MORE = [['/raining/', 'It’s raining, now what?', 'Indoor places near you that should be open.'], ['/compare/', 'Compare beaches or towns', 'Up to three, side by side.'], ['/events/', 'Events', 'Festivals, regattas and feast days, with dates where they’re confirmed.'], ['/my-week/', 'Plan your own week', 'Start from your dates and get a draft.']];

export default function Guides() {
  return (
    <>
      <ToolHero crumbs={[['Home', '/'], ['Guides']]} title="Work it all out" standfirst="Where to base yourselves, when to come, what to do when it rains, and where to put the car." />
      <Container className="mt-10">
        <section className="mb-24"><SectionHeading>Good reads</SectionHeading><FeatureCards lead /></section>
        <SectionHeading>Plan it</SectionHeading>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">{BIG.map(([h, t, d, c]) => <Link key={h} href={h} style={{ background: c }} className="group flex min-h-[220px] flex-col justify-end rounded-[2rem] p-7 text-white no-underline transition hover:-translate-y-1 hover:text-white motion-reduce:transform-none sm:min-h-[280px] sm:p-9"><span className="font-[family-name:var(--font-display)] text-4xl leading-none sm:text-5xl">{t}</span><span className="mt-3 max-w-[38ch] text-[17px] text-white/90">{d}</span></Link>)}</div>
        {[['More tools', MORE], ['Practical guides', PRACTICAL.map(([s, t, d]) => [`/guides/${s}/`, t, d])]].map(([title, list]) => (
          <section key={title} className="mt-20"><SectionHeading>{title}</SectionHeading><ul className="grid grid-cols-1 gap-x-10 md:grid-cols-2">{list.map(([h, t, d]) => <li key={h} className="border-t border-atlantic-950/12"><Link href={h} className="group block py-5 text-atlantic-950 no-underline hover:text-atlantic-950"><span className="font-[family-name:var(--font-display)] text-2xl group-hover:text-seaglass-600">{t}</span><span className="mt-1 block text-[16px] text-atlantic-950/75">{d}</span></Link></li>)}</ul></section>
        ))}
      </Container>
    </>
  );
}
