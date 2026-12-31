import Link from 'next/link';
import { notFound } from 'next/navigation';
import { walks, walkBySlug, walkPath, hm, LEVELS, displayName } from '../../../lib/walks';
import { regionBySlug } from '../../../lib/data';
import { mins } from '../../../lib/minutes';
import ToolHero from '../../../components/ToolHero';
import Byline from '../../../components/Byline';
import WalkExplorer from '../../../components/WalkExplorer';
import SaveButton from '../../../components/SaveButton';
import PlaceCard, { CardGrid } from '../../../components/PlaceCard';
import { Container, SectionHeading, Callout, AuthorBio, Sources } from '../../../components/Blocks';
import { WALK_SOURCES } from '../sources';

export const dynamicParams = false;
export const generateStaticParams = () => walks.map((w) => ({ slug: w.slug }));
export async function generateMetadata({ params }) {
  const w = walkBySlug((await params).slug);
  return { title: `${w.name}: coast path walk`, description: `${w.km} km (${w.miles} miles) with ${w.up} m of climbing. Map, height profile, beaches on the way and where to eat.`, alternates: { canonical: walkPath(w) } };
}
const names = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`);

export default async function WalkPage({ params }) {
  const w = walkBySlug((await params).slug);
  if (!w) notFound();
  const stops = [...w.beaches.map((x) => ({ ...x, k: 'b', name: displayName(x.p), href: `/beaches/${x.p.slug}/`, what: 'Beach' })), ...w.sights.map((x) => ({ ...x, k: 't', name: x.p.name, href: `/things-to-do/${x.p.slug}/`, what: x.p.category })), ...w.eats.filter((x, i, a) => a.filter((y) => Math.abs(y.at - x.at) < 0.6).indexOf(x) < 3).map((x) => ({ ...x, k: 'f', name: x.p.name, href: `/food-and-drink/${x.p.slug}/`, what: x.p.category }))].sort((a, b) => a.at - b.at);
  const steep = w.profile.reduce((best, h, i, a) => { const j = Math.min(a.length - 1, i + 4), d = Math.abs(a[j] - h); return d > best.d ? { d, at: (i / 79) * w.km } : best; }, { d: 0, at: 0 });
  const gap = stops.filter((s) => s.k === 'f').map((s) => s.at);
  const longest = [0, ...gap, w.km].reduce((b, v, i, a) => (i && v - a[i - 1] > b ? v - a[i - 1] : b), 0);
  const cards = w.beaches.filter((x) => x.p.images?.length).slice(0, 3);
  return (
    <article>
      <ToolHero crumbs={[['Home', '/'], ['Walks', '/walks/'], [w.name]]} title={w.name} standfirst={`${LEVELS[w.level]} coast path walking on the ${regionBySlug(w.region).name.replace(/^The /, '')}${w.beaches.length ? `, passing ${names(w.beaches.slice(0, 3).map((x) => displayName(x.p)))}` : ''}.`}>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-5 sm:flex sm:gap-x-14">
          {[['Distance', `${w.km} km`, `${w.miles} miles, one way`], ['Climbing', `${w.up} m`, `highest point ${w.top} m`], ['Walking time', hm(w.mins), 'without stops'], ['Pub on the way', w.pubs[0]?.p.name || 'None listed', !w.pubs[0] ? 'take a picnic' : w.pubs[0].at < 0.2 ? 'at the start' : w.pubs[0].at > w.km - 0.3 ? 'at the finish' : `about ${w.pubs[0].at} km in`]].map(([a, b, c]) => <div key={a}><dt className="text-[15px] text-white/75">{a}</dt><dd className="font-[family-name:var(--font-display)] text-3xl leading-tight sm:text-4xl">{b}<span className="mt-1 block font-sans text-[15px] text-white/75">{c}</span></dd></div>)}
        </dl>
      </ToolHero>
      <Container className="mt-6">
        <Byline lastChecked="2026-12-31" />
        <div className="mt-8"><WalkExplorer name={w.name} line={w.line} profile={w.profile} km={w.km} stops={stops.map(({ at, name }) => ({ at, name }))} /></div>
        <div className="mt-16 grid gap-14 lg:grid-cols-[1.2fr_1fr]">
          <section>
            <SectionHeading>What you’ll pass</SectionHeading>
            {stops.length ? <ol>{stops.map((s) => (
              <li key={s.k + s.p.slug} className="flex items-center gap-4 border-t border-atlantic-950/12 py-3">
                <span className="w-16 shrink-0 text-[15px] text-atlantic-950/65 tabular-nums">{s.at < 0.1 ? 'Start' : `${s.at} km`}</span>
                <Link href={s.href} className="min-w-0 flex-1 text-atlantic-950 no-underline hover:text-seaglass-600"><span className="block font-[family-name:var(--font-display)] text-xl">{s.name}</span><span className="block text-[15px] text-atlantic-950/65">{s.what}{s.off > 0.15 ? `, about ${Math.round(s.off * 20) * 50} m off the path` : ''}</span></Link>
                <SaveButton k={s.k} s={s.p.slug} name={s.name} className="!bg-sand-100 aria-pressed:!bg-seaglass-300" />
              </li>))}</ol> : <p className="text-[17px]">Nothing in our listings is right beside this stretch: it’s you, the path and the sea.</p>}
          </section>
          <section>
            <SectionHeading>Worth knowing</SectionHeading>
            <div className="prose-copy">
              <p><strong>The hard bit.</strong> {steep.d >= 35 ? `The steepest stretch is about ${steep.at.toFixed(1)} km in, where the path changes height by roughly ${Math.round(steep.d)} m in ${Math.round(w.km / 79 * 4 * 1000 / 50) * 50} m.` : 'There are no big single climbs, just gentle ups and downs.'}</p>
              <p><strong>Food and loos.</strong> {gap.length ? `The longest stretch without anywhere listed to eat is about ${longest.toFixed(1)} km.` : 'We don’t have anywhere to eat listed along the way, so pack lunch.'} Use the toilets before you start.</p>
              <p><strong>Getting back.</strong> {w.shuttle ? `It’s about ${mins(w.shuttle)} by road between the two ends, or ${(w.km * 2).toFixed(1)} km if you walk both ways.` : `Walking back the same way makes it ${(w.km * 2).toFixed(1)} km in all.`} Check bus times before you go; many coastal buses run less often, or not at all, in winter.</p>
            </div>
            <Callout tone="warn" title="Check first">Paths are diverted after cliff falls. See the <a href="https://www.southwestcoastpath.org.uk/walk-coast-path/south-west-coast-path-national-trail/route-changes/" rel="noopener" target="_blank">coast path’s current route changes</a> before you set off.</Callout>
            {w.towns.length ? <p className="mt-6 text-[17px]">Staying nearby? See our {w.towns.map((t, i) => <span key={t.slug}>{i ? ' and ' : ''}<Link href={`/towns/${t.slug}/`}>{t.name}</Link></span>)} {w.towns.length > 1 ? 'guides' : 'guide'}.</p> : null}
          </section>
        </div>
        {cards.length ? <section className="mt-20"><SectionHeading>Beaches on the way</SectionHeading><CardGrid cols={3}>{cards.map((x) => <PlaceCard key={x.p.slug} place={x.p} beach href={`/beaches/${x.p.slug}/`} meta={x.at < 0.1 ? 'At the start' : `${x.at} km in`} />)}</CardGrid></section> : null}
        <AuthorBio />
        <Sources sources={WALK_SOURCES} lastChecked="2026-12-31" note="The level is our own, worked out from length and climb. Times assume 4 km an hour plus time for hills. We haven’t walked every route ourselves." />
      </Container>
    </article>
  );
}
