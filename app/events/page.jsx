import Link from 'next/link';
import { EVENTS } from '../../data/events';
import { NAMES, mslug } from '../../data/months';
import { townName } from '../../lib/data';
import ToolHero from '../../components/ToolHero';
import Byline from '../../components/Byline';
import { Container, AuthorBio, Sources } from '../../components/Blocks';

export const metadata = { alternates: { canonical: '/events/' }, title: 'Events in Cornwall 2027', description: 'Festivals, regattas and feast days in Cornwall, with dates where organisers have confirmed them.' };

export default function Events() {
  const by = NAMES.map((n, i) => [n, i, EVENTS.filter((e) => e.m === i)]).filter(([, , l]) => l.length);
  return (
    <>
      <ToolHero crumbs={[['Home', '/'], ['Events']]} title="What’s on in 2027" standfirst="The big ones worth planning around, or avoiding. We mark which dates come from the organisers themselves." />
      <Container className="mt-6">
        <Byline lastChecked="2026-12-31" />
        {by.map(([n, i, list]) => (
          <section key={n} className="mt-12 grid grid-cols-1 gap-x-12 gap-y-3 lg:grid-cols-[240px_1fr]">
            <h2 className="text-4xl"><Link href={`/months/${mslug(i)}/`} className="text-atlantic-950 no-underline hover:text-seaglass-600">{n}</Link></h2>
            <ul>{list.map((e) => (
              <li key={e.name} className="border-t border-atlantic-950/12 py-5">
                <h3 className="text-[1.7rem] leading-tight">{e.name}</h3>
                <p className="mt-1.5 text-[16px] font-medium">{e.when}{e.sure ? '' : <span className="font-normal text-atlantic-950/70">. Not confirmed with the organiser</span>}</p>
                <p className="mt-1.5 max-w-[60ch] text-[17px]">{e.what}</p>
                <p className="mt-1.5 text-[16px]"><Link href={`/towns/${e.town}/`}>About {townName(e.town)}</Link>{e.url ? <>, or <a href={e.url} rel="noopener" target="_blank">the organiser’s site</a></> : null}</p>
              </li>))}</ul>
          </section>
        ))}
        <p className="mt-12 max-w-[60ch] text-[17px]">Know one we’ve missed, or a date that’s moved? <Link href="/corrections/">Tell us</Link>.</p>
        <AuthorBio />
        <Sources sources={EVENTS.filter((e) => e.url).map((e) => ({ label: `${e.name}: organiser’s dates`, url: e.url }))} lastChecked="2026-12-31" note="Where we haven’t found a date on the organiser’s own site, we give the usual timing or say where the date came from. Always check before you book travel." />
      </Container>
    </>
  );
}
