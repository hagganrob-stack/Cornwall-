import InOurGuides from '../../../components/InOurGuides';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { towns, townBySlug, regionBySlug, beachBySlug, attractionBySlug, heroImage } from '../../../lib/data';
import { TTD_ROUNDUPS, townTtdItems, townTtdPath, MIN_TOWN_TTD } from '../../../lib/ttd';
import { FOOD_ROUNDUPS, townFoodItems, townFoodPath, MIN_TOWN_FOOD } from '../../../lib/foodRoundups';
import { foodBySlug } from '../../../lib/data';
import { ROUNDUPS, townRoundupBeaches, townRoundupPath, MIN_TOWN_ROUNDUP } from '../../../lib/roundups';
import Hero from '../../../components/Hero';
import Byline from '../../../components/Byline';
import PlaceCard, { CardGrid } from '../../../components/PlaceCard';
import OsmMap from '../../../components/OsmMap';
import FoodBadges from '../../../components/FoodBadges';
import Rating from '../../../components/Rating';
import Forecast from '../../../components/Forecast';
import { away, drive } from '../../../lib/driveServer';
import Nearby from '../../../components/Nearby';
import { Container, SectionHeading, WeVisited, Sources, AuthorBio } from '../../../components/Blocks';
import TownGuide, { Stays, WalksHere } from '../../../components/TownGuide';
import { EnrichedOverview, EnrichedWeek, EnrichedTips } from '../../../components/Enriched';
import { enrichment, pairLookup } from '../../../lib/enrichment';
import { staysIn } from '../../../lib/townStats';
import { walksNearTown } from '../../../lib/walks';
import JsonLd from '../../../components/JsonLd';
import { townTitle, townDescription, townLd } from '../../../lib/seo';
import { imgSrc } from '../../../lib/data';

export const dynamicParams = false;
export const generateStaticParams = () => towns.map((t) => ({ slug: t.slug }));
export async function generateMetadata({ params }) {
  const t = townBySlug((await params).slug);
  const img = heroImage(t);
  return {
    title: { absolute: townTitle(t) },
    description: townDescription(t),
    alternates: { canonical: `/towns/${t.slug}/` },
    openGraph: { title: townTitle(t), description: townDescription(t), url: `/towns/${t.slug}/`, ...(img ? { images: [{ url: imgSrc(img), alt: t.name }] } : {}) },
  };
}

export default async function TownPage({ params }) {
  const t = townBySlug((await params).slug);
  if (!t) notFound();
  const region = regionBySlug(t.region);
  const near = (t.beachesNearby || []).map((n) => ({ ...n, b: beachBySlug(n.slug) })).filter((n) => n.b)
    // Nearest by road, so beaches across an estuary come last.
    .sort((x, y) => (drive(`w/${t.slug}`, `b/${x.slug}`) ?? x.km * 2) - (drive(`w/${t.slug}`, `b/${y.slug}`) ?? y.km * 2) || x.km - y.km);
  const combos = [
    ...Object.values(ROUNDUPS).map((r) => ({ r, n: townRoundupBeaches(t, r).length, href: townRoundupPath(t, r), what: 'beaches' })).filter((x) => x.n >= MIN_TOWN_ROUNDUP),
    ...Object.values(TTD_ROUNDUPS).map((r) => ({ r, n: townTtdItems(t, r).length, href: townTtdPath(t, r), what: 'things to do' })).filter((x) => x.n >= MIN_TOWN_TTD),
    ...Object.values(FOOD_ROUNDUPS).map((r) => ({ r, n: townFoodItems(t, r).length, href: townFoodPath(t, r), what: 'places to eat' })).filter((x) => x.n >= MIN_TOWN_FOOD),
  ];
  const eat = (t.foodNearby || []).map((n) => ({ ...n, v: foodBySlug(n.slug) })).filter((n) => n.v);
  const ttd = (t.attractionsNearby || []).map((n) => ({ ...n, a: attractionBySlug(n.slug) })).filter((n) => n.a);
  const e = enrichment('town', t.slug);
  const stays = staysIn(t.slug);
  return (
    <article>
      <JsonLd data={townLd(t, `/towns/${t.slug}/`)} />
      <Hero crumbs={[['Home', '/'], [region.name, `/regions/${region.slug}/`], [t.name]]} lastChecked={t.lastChecked} image={heroImage(t)} title={t.name} kicker={`${region.name} · ${near.length} beaches within 5 km`} lat={t.lat} lng={t.lng} />
      <Container className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div>
          <WeVisited place={t} />
          {e ? <EnrichedOverview e={e} /> : <p className="max-w-[60ch] font-[family-name:var(--font-display)] text-[1.6rem] leading-[1.45] text-atlantic-950">{t.description}</p>}
          {combos.length ? (
            <div className="mt-6 flex flex-wrap gap-2">
              {combos.map(({ r, n, href, what }) => (
                <Link key={href} href={href} className="pill-link">
                  {n} {r.label.toLowerCase()} {what} nearby →
                </Link>
              ))}
            </div>
          ) : null}
          <Forecast lat={t.lat} lng={t.lng} name={t.name} town={t.slug} />
          <TownGuide e={e} name={t.name} />
          <EnrichedWeek e={e} nearby={pairLookup(t, e, `w/${t.slug}`)} />
          <EnrichedTips e={e} />
        </div>
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <OsmMap lat={t.lat} lng={t.lng} zoomDeg={0.03} label={t.name} />
          <Nearby title="Other places to stay nearby" items={t.nearbyTowns?.slice(0, 5)} from={`w/${t.slug}`} base="/towns/" />
        </aside>
      </Container>
      <Container>
          <section className="mt-20">
            <SectionHeading kicker="Within 5 km">Beaches near {t.name}</SectionHeading>
            {near.length ? (
              <CardGrid cols={3}>
                {near.map(({ b, km }) => (
                  <PlaceCard key={b.slug} place={b} beach href={`/beaches/${b.slug}/`} meta={away(`w/${t.slug}`, `b/${b.slug}`, km)} />
                ))}
              </CardGrid>
            ) : (
              <p className="text-atlantic-950/70">No named beaches are mapped within 5 km.</p>
            )}
          </section>
          <section className="mt-20">
            <SectionHeading kicker="Within 10 km">Things to do near {t.name}</SectionHeading>
            {ttd.length ? (
              <CardGrid cols={4}>
                {ttd.slice(0, 8).map(({ a, km }) => (
                  <PlaceCard key={a.slug} place={a} attraction href={`/things-to-do/${a.slug}/`} meta={`${a.category} · ${away(`w/${t.slug}`, `t/${a.slug}`, km)}`} />
                ))}
              </CardGrid>
            ) : (
              <p className="text-atlantic-950/70">We haven’t listed any attractions within 10 km yet.</p>
            )}
            {ttd.length > 8 ? <p className="mt-4"><Link href="/things-to-do/">See all {ttd.length} nearby in the things-to-do finder →</Link></p> : null}
          </section>
          <section className="mt-20">
            <SectionHeading kicker="Within 3 km">Where to eat and drink</SectionHeading>
            {eat.length ? (
              <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
                {eat.slice(0, 12).map(({ v, km }) => (
                  <li key={v.slug} className="border-t border-atlantic-950/10">
                    <Link href={`/food-and-drink/${v.slug}/`} className="group block h-full py-4 text-atlantic-950 no-underline">
                      <span className="block font-[family-name:var(--font-display)] text-xl group-hover:text-seaglass-600">{v.name}</span>
                      <span className="text-sm text-atlantic-950/60">{v.category} · {away(`w/${t.slug}`, `f/${v.slug}`, km)}</span>
                      <Rating rating={v.rating} compact className="ml-2" />
                      <FoodBadges v={v} className="mt-2.5" max={2} kind={false} />
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-atlantic-950/70">We haven’t listed anywhere to eat within 3 km yet.</p>
            )}
            {eat.length > 12 ? <p className="mt-4"><Link href="/food-and-drink/">See all {eat.length} nearby in the food and drink finder →</Link></p> : null}
          </section>
          <Stays list={stays} name={t.name} slug={t.slug} />
          <WalksHere walks={walksNearTown(t)} title={`Coast path walks from ${t.name}`} />
          <p className="mt-14 text-[17px]">Still deciding? <Link href={`/compare/#w=${t.slug}`}>Compare {t.name} with somewhere else</Link> or <Link href="/where-to-stay/">take the quiz</Link>.</p>
          <InOurGuides about={`w/${t.slug}`} />
          <AuthorBio />
          <Sources sources={[...(e?.sources || []), ...t.sources.filter((s) => !e?.sources?.some((x) => x.url === s.url))]} lastChecked={t.lastChecked} />
      </Container>
    </article>
  );
}
