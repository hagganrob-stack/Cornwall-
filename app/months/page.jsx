import Link from 'next/link';
import { months, BEACHES } from '../../lib/months';
import { MET, TERMS } from '../../data/months';
import ToolHero from '../../components/ToolHero';
import YearCharts, { YearTable } from '../../components/YearCharts';
import Byline from '../../components/Byline';
import { Container, AuthorBio, Sources } from '../../components/Blocks';

export const metadata = { alternates: { canonical: '/months/' }, title: 'When to visit Cornwall, month by month', description: 'Weather averages, daylight, school holidays, beach dog bans and events for every month of the year in Cornwall.' };

export default function Months() {
  return (
    <>
      <ToolHero crumbs={[['Home', '/'], ['When to go']]} title="Which month?" standfirst="May is the sunniest on average, August the warmest and September the best compromise, we think. Tap any bar to see that month.">
        <YearCharts months={months} />
        <YearTable months={months} />
      </ToolHero>
      <Container className="mt-6">
        <Byline lastChecked="2026-12-31" />
        <ol className="mt-10 grid grid-cols-1 gap-x-10 md:grid-cols-2">
          {months.map((m) => (
            <li key={m.slug} className="border-t border-atlantic-950/12">
              <Link href={`/months/${m.slug}/`} className="group block py-6 text-atlantic-950 no-underline hover:text-atlantic-950">
                <span className="font-[family-name:var(--font-display)] text-3xl group-hover:text-seaglass-600">{m.name}</span>
                <span className="mt-1.5 block text-[17px]">{m.line}</span>
                <span className="mt-1.5 block text-[15px] text-atlantic-950/70">{Math.round(m.max)}°C, sunset about {m.set}, {m.bans ? `dogs banned at times on ${m.bans} of ${BEACHES} beaches` : 'no Council dog bans on beaches'}</span>
              </Link>
            </li>
          ))}
        </ol>
        <AuthorBio />
        <Sources sources={[MET, TERMS]} lastChecked="2026-12-31" note="Weather figures are averages for Camborne, in the west. The coast can be cooler and windier, and no single year follows the average." />
      </Container>
    </>
  );
}
