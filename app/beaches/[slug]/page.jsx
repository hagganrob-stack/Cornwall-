import InOurGuides from '../../../components/InOurGuides';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { beaches, beachBySlug, townBySlug, regionBySlug, heroImage, displayName, isLifeguarded, has } from '../../../lib/data';
import { ROUNDUPS, roundupPath } from '../../../lib/roundups';
import Hero from '../../../components/Hero';
import Byline from '../../../components/Byline';
import Badges from '../../../components/Badges';
import Gallery from '../../../components/Gallery';
import SaveButton from '../../../components/SaveButton';
import { galleryPhotos } from '../../../lib/data';
import FactTable from '../../../components/FactTable';
import SunDial from '../../../components/SunDial';
import TidePanel from '../../../components/TidePanel';
import Forecast from '../../../components/Forecast';
import { away } from '../../../lib/driveServer';
import { tideSpot } from '../../../lib/tides';
import GettingDown from '../../../components/GettingDown';
import { WalksHere } from '../../../components/TownGuide';
import { walksAtBeach } from '../../../lib/walks';
import BeachAnswers, { BeachParking } from '../../../components/BeachAnswers';
import DogYear from '../../../components/DogYear';
import OsmMap from '../../../components/OsmMap';
import Nearby from '../../../components/Nearby';
import { Container, Crumbs, WeVisited, Sources, Callout } from '../../../components/Blocks';
import JsonLd from '../../../components/JsonLd';
import { beachTitle, beachDescription, beachLd } from '../../../lib/seo';
import { imgSrc } from '../../../lib/data';
import { enrichment, pairLookup } from '../../../lib/enrichment';
import { EnrichedOverview, EnrichedExpect, EnrichedGoodToKnow, EnrichedNote, EnrichedWeek, EnrichedTips } from '../../../components/Enriched';

export const dynamicParams = false;
export const generateStaticParams = () => beaches.map((b) => ({ slug: b.slug }));
export async function generateMetadata({ params }) {
  const b = beachBySlug((await params).slug);
  const img = heroImage(b);
  return {
    title: { absolute: beachTitle(b) },
    description: beachDescription(b),
    alternates: { canonical: `/beaches/${b.slug}/` },
    openGraph: { title: beachTitle(b), description: beachDescription(b), url: `/beaches/${b.slug}/`, ...(img ? { images: [{ url: imgSrc(img), alt: displayName(b) }] } : {}) },
  };
}

function Planner({ guide }) {
  if (!guide) return null;
  const items = [
    ['Who it suits', guide.whoItSuits?.join('; ')],
    ['How long to allow', guide.howLongToAllow],
    ['Best time to go', guide.bestTimeToGo?.join('. ')],
  ].filter(([, v]) => v);
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {items.map(([k, v]) => (
        <div key={k} className="border-t border-atlantic-950/15 pt-4">
          <p className="text-[14px] font-medium text-atlantic-950/60">{k}</p>
          <p className="mt-2 font-[family-name:var(--font-display)] text-xl leading-snug">{v[0].toUpperCase() + v.slice(1)}</p>
        </div>
      ))}
    </div>
  );
}

export default async function BeachPage({ params }) {
  const b = beachBySlug((await params).slug);
  if (!b) notFound();
  const town = townBySlug(b.town);
  const region = regionBySlug(b.region);
  const hero = heroImage(b);
  const gallery = (b.images || []).filter((i) => i !== hero);
  const name = displayName(b);
  const inRoundups = Object.values(ROUNDUPS).filter((r) => r.test(b));
  const e = enrichment('beach', b.slug);
  return (
    <article>
      <JsonLd data={beachLd(b, `/beaches/${b.slug}/`)} />
      <Hero crumbs={[['Home', '/'], [region.name, `/regions/${region.slug}/`], [town.name, `/towns/${town.slug}/`], [name]]} lastChecked={b.lastChecked} image={hero} title={name} kicker={`Near ${town.name}, ${region.name} · ${away(`w/${town.slug}`, `b/${b.slug}`, b.townDistanceKm)}`} lat={b.lat} lng={b.lng} actions={<><SaveButton wide k="b" s={b.slug} name={name} /><a href={`https://www.google.com/maps/dir/?api=1&destination=${b.lat},${b.lng}`} rel="nofollow noopener" target="_blank" className="btn-ghost">Directions</a></>}>
        <Badges b={b} />
      </Hero>

      <Container className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div>
          <WeVisited place={b} />
          {b.noAccess ? <Callout tone="warn" title="You can’t get down to this beach">{b.noAccess.text} <a href={b.noAccess.url} rel="noopener" target="_blank">{b.noAccess.label}</a></Callout> : null}
          {e?.alert ? <Callout tone="warn" title="Before you go">{e.alert.text} <a href={e.alert.url} rel="noopener" target="_blank">{e.alert.label}</a></Callout> : null}
          {e ? <EnrichedOverview e={e} /> : <p className="max-w-[60ch] font-[family-name:var(--font-display)] text-[1.6rem] leading-[1.45] text-atlantic-950">{b.customDescription || b.description}</p>}
          <EnrichedNote e={e} />
          {b.altNames?.length ? <p className="mt-2 text-sm text-atlantic-950/60">Also known as {b.altNames.join(', ')}.</p> : null}

          {b.noAccess ? null : <BeachAnswers b={b} e={e} name={name} />}
          {isLifeguarded(b) ? (
            <Callout title="Lifeguards">
              {b.lifeguards.note} <a href={b.lifeguards.rnliPage} rel="nofollow noopener" target="_blank">RNLI page for {b.lifeguards.unit}</a>
            </Callout>
          ) : null}

          <TidePanel name={name} spot={tideSpot(b.lat, b.lng)} lat={b.lat} lng={b.lng} />
          <Forecast lat={b.lat} lng={b.lng} bearing={b.noAccess ? null : b.facing.bearing ?? null} name={name} />
          {has(b.facing) ? <SunDial name={name} bearing={b.facing.bearing} lat={b.lat} lng={b.lng} /> : null}
          <DogYear b={b}>{b.dogs.mapPdf ? <a href={b.dogs.mapPdf} rel="nofollow noopener" target="_blank">Council map of the restricted area (PDF)</a> : null}</DogYear>
          {b.noAccess ? null : <BeachParking b={b} e={e} name={name} />}

          {b.noAccess ? null : <GettingDown slug={b.slug} />}
          <EnrichedExpect e={e} title="What’s it like?" />
          <EnrichedWeek e={e} nearby={pairLookup(b, e, `b/${b.slug}`)} />
          <EnrichedGoodToKnow e={e} />
          <EnrichedTips e={e} />

          {!e?.week && !b.noAccess ? <h2 className="mt-16 mb-6 text-3xl sm:text-4xl">Planning your visit</h2> : null}
          {!e?.week && !b.noAccess ? <Planner guide={b.guide} /> : null}
          {!e?.week && !b.noAccess && b.guide?.method ? <p className="mt-2 text-xs text-atlantic-950/60">{b.guide.method}</p> : null}

          <h2 className="mt-16 mb-6 text-3xl sm:text-4xl">The facts</h2>
          <FactTable
            rows={[
              ['Dogs', b.dogs],
              ['Lifeguards', b.lifeguards],
              ['Swimming', b.swimming],
              ['Surface', b.surface],
              ['Size', b.size, b.size.areaM2 ? <span className="block text-sm text-atlantic-950/60">Mapped area about {(b.size.areaM2 / 10000).toFixed(1)} ha, which changes with the tide</span> : null],
              ['Faces', b.facing],
              ['Parking', b.parking],
              ['Toilets', b.toilets],
              ['Café or kiosk', b.cafeNearby],
              ['Surfing', b.surf],
            ]}
          />

          {gallery.length ? (
            <section className="mt-16">
              <h2 className="mb-6 text-3xl sm:text-4xl">Have a look round</h2>
              <Gallery photos={galleryPhotos(gallery)} />
            </section>
          ) : null}

          <WalksHere walks={walksAtBeach(b.slug)} title="Walks that pass this way" />
          <InOurGuides about={`b/${b.slug}`} />
          <Sources sources={[...(e?.sources || []), ...b.sources.filter((s) => !e?.sources?.some((x) => x.url === s.url))]} lastChecked={b.lastChecked} note={b.curated ? b.curated.note : ''} />
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <OsmMap lat={b.lat} lng={b.lng} label={name} />
          <Nearby title="Nearby beaches" items={b.nearbyBeaches?.slice(0, 6)} from={`b/${b.slug}`} base="/beaches/" />
          <Nearby title="Pubs and cafés nearby" items={b.nearbyFood?.slice(0, 6)} from={`b/${b.slug}`} base="/food-and-drink/" />
          <Nearby title="Things to do nearby" items={b.nearbyAttractions?.slice(0, 5)} from={`b/${b.slug}`} base="/things-to-do/" />
          <Nearby title="Nearby towns and villages" items={b.nearbyTowns?.slice(0, 4)} from={`b/${b.slug}`} base="/towns/" />
          {inRoundups.length ? (
            <div className="flex flex-wrap gap-2">
              {inRoundups.map((r) => (
                <Link key={r.slug} href={roundupPath(r)} className="pill-link">More {r.label.toLowerCase()} beaches →</Link>
              ))}
            </div>
          ) : null}
        </aside>
      </Container>
    </article>
  );
}
