import Link from 'next/link';
import { months, BEACHES } from '../../lib/months';
import { MET, TERMS } from '../../data/months';
import ToolHero from '../../components/ToolHero';
import YearCharts, { YearTable } from '../../components/YearCharts';
import Byline from '../../components/Byline';
import { Container, AuthorBio, Sources } from '../../components/Blocks';

export const metadata = { alternates: { canonical: '/months/' }, title: 'The best time to visit Cornwall, month by month', description: 'For most people, the best time to visit Cornwall is September, with June close behind. Compare weather, daylight, school holidays and beach dog bans for all 12 months.' };

const n = (i, k) => Math.round(months[i][k]);
const BEST = [
  ['Beach days and swimming', 'July to September', `August is the warmest month, averaging ${n(7, 'max')}°C at Camborne. September is only a degree or two cooler, and far quieter once the schools go back.`],
  ['Sunshine', 'May', `About ${n(4, 'sun')} hours of it on average, more than July or August, and it’s the driest month too. The sea is still chilly.`],
  ['Fewer people', 'May, June or September', 'Everything’s open, but outside the school holidays the lanes and car parks are much easier.'],
  ['Bringing the dog', 'October to mid-May', 'None of the Council’s seasonal beach bans apply, so you can go anywhere there isn’t a year-round rule.'],
  ['Saving money', 'November to March', 'Places to stay usually cost least, apart from half term, Christmas and New Year. Many attractions close or cut their hours.'],
  ['Surfing', 'September and October', 'The sea’s still holding its warmth and there’s more swell than in high summer. Learners may prefer the smaller waves of July.'],
];

export default function Months() {
  return (
    <>
      <ToolHero crumbs={[['Home', '/'], ['When to go']]} title="The best time to visit Cornwall" standfirst="For most people it’s September: summer’s warmth, a sea close to its warmest, and the schools are back. June runs it close. Tap any bar to see that month.">
        <YearCharts months={months} />
        <YearTable months={months} />
      </ToolHero>
      <Container className="mt-6">
        <Byline lastChecked="2026-12-31" />
        <section className="mt-12">
          <h2 className="text-3xl sm:text-4xl">It depends what you’re coming for</h2>
          <ul className="mt-5 grid grid-cols-1 gap-x-10 md:grid-cols-2">
            {BEST.map(([what, when, why]) => <li key={what} className="border-t border-atlantic-950/12 py-4"><span className="block text-[15px] text-atlantic-950/70">{what}</span><span className="block font-[family-name:var(--font-display)] text-2xl">{when}</span><span className="mt-1 block text-[16px] leading-relaxed text-atlantic-950/80">{why}</span></li>)}
          </ul>
        </section>
        <h2 className="mt-16 text-3xl sm:text-4xl">Every month</h2>
        <ol className="mt-6 grid grid-cols-1 gap-x-10 md:grid-cols-2">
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
