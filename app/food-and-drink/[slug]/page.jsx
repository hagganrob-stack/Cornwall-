import { away } from '../../../lib/driveServer';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { food, foodBySlug, townBySlug, regionBySlug, heroImage, imgSrc, FOOD_FEATURES, KIND_LABEL, fmtDate } from '../../../lib/data';
import { FOOD_ROUNDUPS, foodRoundupPath } from '../../../lib/foodRoundups';
import { foodTitle, foodDescription, foodLd } from '../../../lib/seo';
import Hero from '../../../components/Hero';
import Byline from '../../../components/Byline';
import FoodBadges from '../../../components/FoodBadges';
import Rating from '../../../components/Rating';
import SaveButton from '../../../components/SaveButton';
import HoursTable from '../../../components/HoursTable';
import OsmMap from '../../../components/OsmMap';
import Nearby from '../../../components/Nearby';
import JsonLd from '../../../components/JsonLd';
import InOurGuides from '../../../components/InOurGuides';
import { Container, Crumbs, WeVisited, StayNearby, Sources } from '../../../components/Blocks';

export const dynamicParams = false;
export const generateStaticParams = () => food.map((v) => ({ slug: v.slug }));
export async function generateMetadata({ params }) {
  const v = foodBySlug((await params).slug);
  const img = heroImage(v);
  return {
    title: { absolute: foodTitle(v) },
    description: foodDescription(v),
    alternates: { canonical: `/food-and-drink/${v.slug}/` },
    openGraph: { title: foodTitle(v), description: foodDescription(v), url: `/food-and-drink/${v.slug}/`, ...(img ? { images: [{ url: imgSrc(img), alt: v.name }] } : {}) },
  };
}

// What the venue's own website says, feature by feature, with the quote and page.
function WebsiteSays({ v }) {
  const rows = FOOD_FEATURES.map(([k, label]) => ({ k, label, f: v.features?.[k] })).filter((r) => r.f);
  const said = rows.filter((r) => r.f.value !== 'unknown');
  const unsaid = rows.filter((r) => r.f.value === 'unknown').map((r) => r.label.toLowerCase());
  if (!v.features) return <p className="text-atlantic-950/70">We haven’t been able to check this venue’s website yet.</p>;
  return (
    <>
      {said.length ? (
        <dl className="divide-y divide-atlantic-950/10 border-y border-atlantic-950/10">
          {said.map(({ k, label, f }) => (
            <div key={k} className="grid gap-1 py-4 sm:grid-cols-[170px_1fr] sm:gap-8">
              <dt className="pt-0.5 text-[14px] font-medium text-atlantic-950/60">{label}</dt>
              <dd>
                <span className="font-medium">{f.value === 'yes' ? 'Yes' : 'No'}</span>
                {f.evidence?.quote ? <span className="mt-0.5 block text-sm text-atlantic-950/70">“{f.evidence.quote}”</span> : null}
                {f.evidence?.url ? (
                  <span className="mt-1 block text-xs text-atlantic-950/60">
                    Source: <a href={f.evidence.url} rel="nofollow noopener" target="_blank" className="text-inherit underline">their website</a>
                  </span>
                ) : null}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}
      {unsaid.length ? <p className="mt-3 text-sm text-atlantic-950/60">Not mentioned on their website: {unsaid.join(', ')}. Worth asking when you book.</p> : null}
      {v.featuresSource ? <p className="mt-1 text-xs text-atlantic-950/60">Checked from {v.featuresSource}.</p> : null}
    </>
  );
}

export default async function FoodPage({ params }) {
  const v = foodBySlug((await params).slug);
  if (!v) notFound();
  const town = townBySlug(v.town);
  const region = regionBySlug(v.region);
  const name = v.customTitle || v.name;
  const inRoundups = Object.values(FOOD_ROUNDUPS).filter((r) => r.test(v));
  return (
    <article>
      <JsonLd data={foodLd(v, `/food-and-drink/${v.slug}/`)} />
      <Hero crumbs={[['Home', '/'], ['Food and drink', '/food-and-drink/'], [town.name, `/towns/${town.slug}/`], [name]]} lastChecked={v.lastChecked} image={heroImage(v)} title={name} kicker={`${KIND_LABEL[v.kind]} · ${v.townDistanceKm < 1 ? `in ${town.name}` : `${away(`w/${town.slug}`, `f/${v.slug}`, v.townDistanceKm).replace(' away', '')} from ${town.name}`}`} lat={v.lat} lng={v.lng} mapSpan={150} actions={<><SaveButton wide k="f" s={v.slug} name={name} />{v.website ? <a href={v.website} rel="nofollow noopener" target="_blank" className="btn-ghost">Website and menus</a> : null}{v.phone ? <a href={`tel:${v.phone.replace(/\s/g, '')}`} className="btn-ghost">Call {v.phone}</a> : null}</>}>
        <FoodBadges v={v} max={6} />
      </Hero>
      <Container className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div>
          <WeVisited place={v} />
          <Rating rating={v.rating} className="mb-6" />
          <p className="max-w-[60ch] font-[family-name:var(--font-display)] text-[1.6rem] leading-[1.45] text-atlantic-950">{v.customDescription || v.description}</p>
          {v.menuPrices ? (
            <div className="mt-8 max-w-[60ch] rounded-3xl bg-sand-100 p-6">
              <p className="font-[family-name:var(--font-display)] text-2xl">About £{v.menuPrices.low} to £{v.menuPrices.high} a dish</p>
              <p className="mt-1.5 text-[15px] leading-relaxed text-atlantic-950/75">That’s the middle half of {v.menuPrices.n} prices on <a href={v.menuPrices.url} rel="nofollow noopener" target="_blank">their online menu</a>, sides and puddings included, on {fmtDate(v.menuPrices.checked)}. Menus change, so check before you go.</p>
            </div>
          ) : null}
          <h2 className="mt-16 mb-6 text-3xl sm:text-4xl">What their website says</h2>
          <WebsiteSays v={v} />

          {v.hours?.value === 'listed' ? (
            <>
              <h2 className="mt-16 mb-6 text-3xl sm:text-4xl">Opening hours</h2>
              <HoursTable hours={v.hours} />
            </>
          ) : null}

          {v.address ? <p className="mt-8 text-sm text-atlantic-950/70"><strong>Address:</strong> {v.address}</p> : null}
          <StayNearby place={v} />
          <InOurGuides about={`f/${v.slug}`} />
          <Sources sources={v.sources} lastChecked={v.lastChecked} note="Type, hours, address and the Google rating come from the Google Maps listing; facilities come only from the venue’s own website. We don’t use Google’s photos or review text." />
        </div>
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <OsmMap lat={v.lat} lng={v.lng} zoomDeg={0.006} label={name} />
          <Nearby title="Beaches nearby" items={v.nearbyBeaches} from={`f/${v.slug}`} base="/beaches/" />
          <Nearby title="Things to do nearby" items={v.nearbyAttractions} from={`f/${v.slug}`} base="/things-to-do/" />
          <Nearby title="Other places to eat nearby" items={v.nearbyFood} from={`f/${v.slug}`} base="/food-and-drink/" />
          {inRoundups.length ? (
            <div className="flex flex-wrap gap-2">
              {inRoundups.map((r) => (
                <Link key={r.slug} href={foodRoundupPath(r)} className="pill-link">More {r.label.toLowerCase()} →</Link>
              ))}
            </div>
          ) : null}
        </aside>
      </Container>
    </article>
  );
}
