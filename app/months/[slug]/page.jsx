import Link from 'next/link';
import { notFound } from 'next/navigation';
import { months, monthBySlug, BEACHES } from '../../../lib/months';
import { MET, TERMS } from '../../../data/months';
import { townName } from '../../../lib/data';
import ToolHero from '../../../components/ToolHero';
import YearCharts from '../../../components/YearCharts';
import Byline from '../../../components/Byline';
import { Container, SectionHeading, AuthorBio, Sources } from '../../../components/Blocks';

export const dynamicParams = false;
export const generateStaticParams = () => months.map((m) => ({ slug: m.slug }));
export async function generateMetadata({ params }) {
  const m = monthBySlug((await params).slug);
  return { title: `Cornwall in ${m.name}`, description: `${m.line} Average highs of ${Math.round(m.max)}°C, sunset around ${m.set}, plus dog rules, school holidays and what’s on.`, alternates: { canonical: `/months/${m.slug}/` } };
}

export default async function Month({ params }) {
  const m = monthBySlug((await params).slug);
  if (!m) notFound();
  const prev = months[(m.i + 11) % 12], next = months[(m.i + 1) % 12];
  const guards = m.i >= 4 && m.i <= 8;
  const hrs = Math.floor(m.light), min = Math.round((m.light - hrs) * 60 / 10) * 10;
  return (
    <article>
      <ToolHero crumbs={[['Home', '/'], ['When to go', '/months/'], [m.name]]} title={`Cornwall in ${m.name}`} standfirst={m.line}>
        <YearCharts months={months} current={m.i} />
      </ToolHero>
      <Container className="mt-6">
        <Byline lastChecked="2026-12-31" />
        <div className="mt-10 grid grid-cols-1 gap-x-14 gap-y-12 lg:grid-cols-2">
          <section><SectionHeading>Good for</SectionHeading><ul>{m.good.map((x) => <li key={x} className="border-t border-atlantic-950/12 py-3 text-[17px]">{x}</li>)}</ul></section>
          <section><SectionHeading>Bear in mind</SectionHeading><ul>{m.bad.map((x) => <li key={x} className="border-t border-atlantic-950/12 py-3 text-[17px]">{x}</li>)}</ul></section>
        </div>
        <div className="prose-copy mt-14">
          <h2>How busy is it?</h2>
          <p>{m.crowd} Other parts of the country break up on different dates, so the edges of each holiday can be busy too.</p>
          <h2>Daylight</h2>
          <p>In the middle of the month the sun rises at about {m.rise} and sets at about {m.set}, which gives you {hrs} hours{min && min < 60 ? ` ${min} minutes` : ''} of light.</p>
          <h2>Dogs on the beach</h2>
          <p>{m.bans ? <>The Council bans dogs for at least part of the day on {m.bans} of the {BEACHES} beaches we list, for some or all of {m.name}. The other {BEACHES - m.bans} have no Council ban{m.leads ? `, though ${m.leads} ask for a lead` : ''}. The <Link href="/beaches/">beach map</Link> can show you which.</> : <>No Council seasonal bans apply in {m.name}{m.leads ? `, though ${m.leads} beaches ask for a lead` : ''}. Private beaches can set their own rules, so read the signs.</>}</p>
          <h2>Lifeguards</h2>
          <p>{guards ? 'The main lifeguard season runs from May to September, and the exact dates vary from beach to beach.' : 'This is outside the main lifeguard season, which runs from May to September. A few beaches have cover either side of it, but assume there’s nobody watching.'} Check the beach on the <a href="https://rnli.org/find-my-nearest/lifeguarded-beaches" rel="noopener" target="_blank">RNLI’s website</a> before you swim.</p>
          <h2>What’s open</h2>
          <p>{m.i >= 3 && m.i <= 9 ? 'Most attractions and cafés are open, though some still close for a day or two a week.' : 'Plenty of attractions, beach cafés and small museums close or keep short hours at this time of year.'} The hours on our pages are the ones listed when we last checked and may not show seasonal changes, so ring or look at the place’s own website before a long drive.</p>
          <h2>What to pack</h2>
          <p>{m.pack}</p>
        </div>
        {m.events.length ? <section className="mt-16"><SectionHeading action={<Link href="/events/">All events</Link>}>On in {m.name}</SectionHeading><ul>{m.events.map((e) => <li key={e.name} className="grid gap-x-8 gap-y-1 border-t border-atlantic-950/12 py-5 md:grid-cols-[260px_1fr]"><span className="text-[16px] font-medium">{e.when}</span><span><span className="block font-[family-name:var(--font-display)] text-2xl">{e.name}</span><span className="mt-1 block text-[16px]">{e.what} <Link href={`/towns/${e.town}/`}>{townName(e.town)}</Link></span></span></li>)}</ul></section> : null}
        <nav aria-label="Other months" className="mt-16 flex justify-between gap-4 border-t border-atlantic-950/12 pt-6 text-[17px]"><Link href={`/months/${prev.slug}/`}>{prev.name}</Link><Link href={`/months/${next.slug}/`}>{next.name}</Link></nav>
        <AuthorBio />
        <Sources sources={[MET, TERMS, { label: 'Cornwall Council: dogs on beaches', url: 'https://www.cornwall.gov.uk/environment/animal-welfare-and-enforcement/dogs-on-beaches/' }, { label: 'Cornwall Council: beach safety (lifeguard season)', url: 'https://www.cornwall.gov.uk/parks-leisure-and-culture/beaches-in-cornwall/beach-safety/' }]} lastChecked="2026-12-31" note="Weather figures are averages for Camborne from 1991 to 2020. What the month is good for is our own reading of these facts." />
      </Container>
    </article>
  );
}
