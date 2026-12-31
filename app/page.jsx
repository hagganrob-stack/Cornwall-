import Link from 'next/link';
import Image from 'next/image';
import { beaches, towns, regions, attractions, food, beachBySlug, attractionBySlug, latestChecked, townName, imgSrc } from '../lib/data';
import { ROUNDUPS, roundupBeaches, roundupPath } from '../lib/roundups';
import { TTD_ROUNDUPS, ttdRoundupItems, ttdRoundupPath } from '../lib/ttd';
import { FOOD_ROUNDUPS, foodRoundupItems, foodRoundupPath } from '../lib/foodRoundups';
import { mapRows, mapLabels } from '../lib/mapRows';
import { CATEGORY_HEROES } from '../lib/siteImages';
import Byline from '../components/Byline';
import PlaceCard, { CardGrid } from '../components/PlaceCard';
import SunMap from '../components/SunMap';
import TodayPanel from '../components/TodayPanel';
import WeekStarter from '../components/WeekStarter';
import Waves from '../components/Waves';
import { fullWeeks } from '../lib/weeks';
import { walks } from '../lib/walks';
import { Container, SectionHeading } from '../components/Blocks';

const FEATURED = ['porthcurno', 'kynance-cove', 'summerleaze-beach', 'godrevy-beach', 'sennen-cove', 'porthgwidden-beach'];
// Hand-picked photos (place and photo number) for the big tiles; every one is credited under the picture.
const photo = (place, n = 0) => place?.images?.[n] || null;
const REGION_PHOTO = {
  'north-coast': () => photo(beachBySlug('holywell-beach')),
  'west-cornwall': () => photo(beachBySlug('pedn-vounder'), 3),
  'the-lizard': () => photo(beachBySlug('polurrian-cove')),
  'south-coast': () => photo(beachBySlug('great-molunan')),
  'bodmin-moor-east-cornwall': () => photo(beachBySlug('cawsand-beach')),
};

const PhotoCredit = ({ credit: c, className }) => <p className={className}>Photo: <a className="text-inherit hover:text-inherit" href={c.sourceUrl} rel="nofollow noopener" target="_blank">{c.photographer}</a>{c.licence ? ` · ${c.licence}` : ''}</p>;

function Tile({ href, title, sub, img, src, credit = img, alt = '', className = '', big = false }) {
  return (
    <div className={`flex flex-col ${className}`}>
      <Link href={href} className="group relative isolate block min-h-[240px] flex-1 overflow-hidden rounded-3xl bg-atlantic-900 no-underline">
        {img || src ? <Image src={src || imgSrc(img)} alt={alt} fill sizes="(min-width: 1024px) 60vw, (min-width: 640px) 50vw, 100vw" className="drift object-cover" /> : null}
        <div className="absolute inset-0 bg-gradient-to-t from-atlantic-950/85 via-atlantic-950/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
          <h3 className={`!text-white group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4 ${big ? 'text-4xl sm:text-6xl' : 'text-3xl'}`}>{title}</h3>
          <p className="mt-1.5 text-[16px] text-white/85">{sub}</p>
        </div>
      </Link>
      {credit ? <PhotoCredit credit={credit} className="mt-1.5 truncate text-[12px] text-atlantic-950/60" /> : null}
    </div>
  );
}

export default function Home() {
  const featured = FEATURED.map(beachBySlug).filter(Boolean);
  const rows = mapRows();
  const count = (r, f) => f(r).length;
  return (
    <>
      {/* Big header photo: see lib/siteImages.js for its credit. */}
      <section data-hero className="relative isolate overflow-hidden bg-atlantic-950">
        <div className="absolute inset-0 -z-10">
          <Image src={CATEGORY_HEROES.home.src} alt={CATEGORY_HEROES.home.alt} fill priority sizes="100vw" className="hero-zoom object-cover object-[50%_60%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-atlantic-950/85 via-atlantic-950/25 to-atlantic-950/45" />
        </div>
        <div className="mx-auto flex min-h-[640px] max-w-7xl flex-col justify-end px-4 pt-[calc(var(--head)+120px)] pb-24 sm:px-6 sm:pb-32 lg:h-[98vh] lg:max-h-[980px] lg:px-8">
          <h1 className="max-w-5xl text-[3.4rem] !text-white sm:text-8xl lg:text-[7.4rem]">
            Plan your <span className="text-seaglass-300 italic">favourite</span> week of the year
          </h1>
          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl">
                A family-run guide to Cornwall: where to stay, which beach suits which day, what to do when it rains, and a planner to fit it all together.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a href="#week" className="inline-flex h-14 items-center rounded-full bg-white px-8 text-lg font-semibold text-atlantic-950 no-underline hover:bg-seaglass-300 hover:text-atlantic-950">Plan my week</a>
                <a href="#today" className="inline-flex h-14 items-center rounded-full bg-atlantic-950/45 px-7 text-lg font-semibold text-white no-underline hover:bg-atlantic-950/80 hover:text-white">Find today’s beach</a>
              </div>
            </div>
            <TodayPanel rows={rows.filter((r) => !r.no).map(({ f, dog }) => ({ f, dog }))} />
          </div>
        </div>
        <PhotoCredit credit={CATEGORY_HEROES.home.credit} className="absolute right-4 bottom-[4.75rem] text-[12px] text-white/85 sm:right-6 sm:bottom-24 lg:right-8" />
        <Waves fill="#15385a" />
      </section>

      <div id="today"><SunMap rows={rows} labels={mapLabels()} /></div>

      <section id="week" className="relative isolate overflow-hidden bg-seaglass-300">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-16 lg:px-8 lg:py-28">
          <div>
            <h2 className="text-[2.9rem] sm:text-7xl">Seven days, yours to fill</h2>
            <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-atlantic-950/85">
              You’ve got one precious week and a hundred places you could go. Say where you’re staying and we’ll sketch out a week nearby. Then drag things between days until it feels like yours.
            </p>
            <ul className="mt-7 grid max-w-[52ch] gap-2.5 text-[17px] leading-snug">
              {['Warns you if your dog isn’t allowed on that beach that day', 'Spots places listed as closed on the day you’ve picked', 'Finds somewhere indoors nearby if it rains', 'Shares as a link the whole family can open'].map((x) => (
                <li key={x} className="flex gap-3"><svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>{x}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-[2rem] bg-paper p-6 sm:p-9">
            <h3 className="mb-6 text-3xl">Where shall we start?</h3>
            <WeekStarter towns={towns.map((t) => ({ slug: t.slug, name: t.name })).sort((a, b) => a.name.localeCompare(b.name))} />
          </div>
        </div>
      </section>

      <Container className="mt-24 sm:mt-28">
        <SectionHeading>What sort of day is it?</SectionHeading>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
          <Tile big className="sm:col-span-2 lg:col-span-7 lg:row-span-2 min-h-[420px]" href={roundupPath(ROUNDUPS['dog-friendly'])} title="Everyone’s coming, even the dog" sub={`${count(ROUNDUPS['dog-friendly'], roundupBeaches)} beaches with no Council dog ban`} src={CATEGORY_HEROES.dogs.src} alt={CATEGORY_HEROES.dogs.alt} credit={CATEGORY_HEROES.dogs.credit} />
          <Tile className="lg:col-span-5 min-h-[270px]" href={ttdRoundupPath(TTD_ROUNDUPS['rainy-day'])} title="It’s chucking it down" sub={`${count(TTD_ROUNDUPS['rainy-day'], ttdRoundupItems)} places with somewhere dry to be`} img={photo(attractionBySlug('pk-porthcurno'))} />
          <Tile className="lg:col-span-5 min-h-[270px]" href={roundupPath(ROUNDUPS['family-friendly'])} title="Buckets, spades, lifeguards" sub={`${count(ROUNDUPS['family-friendly'], roundupBeaches)} beaches with the basics for families`} img={photo(beachBySlug('porthcurno'))} />
          <Tile className="lg:col-span-6 min-h-[300px]" href={ttdRoundupPath(TTD_ROUNDUPS['with-kids'])} title="Tire the kids out" sub={`${count(TTD_ROUNDUPS['with-kids'], ttdRoundupItems)} family days out`} img={photo(attractionBySlug('eden-project'), 1)} />
          <Tile className="lg:col-span-6 min-h-[300px]" href={ttdRoundupPath(TTD_ROUNDUPS.free)} title="Days out for nothing" sub={`${count(TTD_ROUNDUPS.free, ttdRoundupItems)} places that are free to get into`} img={photo(attractionBySlug('hurlers-stone-circles'))} />
        </div>
      </Container>

      <Container className="mt-24 sm:mt-28">
        <SectionHeading action={<Link href="/weeks/" className="link-arrow !text-base">3, 5 and 7 day plans</Link>}>Or borrow a ready-made week</SectionHeading>
        <div className="scroller -mx-4 gap-4 px-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:px-0 lg:grid-cols-3">
          {fullWeeks.map((w) => <Tile key={w.slug} className="w-[78vw] sm:w-auto min-h-[330px]" href={`/weeks/${w.slug}/`} title={w.short} sub={`Seven days from ${w.town.name}`} img={w.img} />)}
        </div>
      </Container>

      <section className="mt-28 bg-atlantic-950 text-white">
        <div className="grid lg:grid-cols-[1fr_1.15fr]">
          <div className="relative min-h-[340px] overflow-hidden lg:min-h-[640px]">
            <Image src={CATEGORY_HEROES.food.src} alt={CATEGORY_HEROES.food.alt} fill sizes="(min-width: 1024px) 48vw, 100vw" className="drift object-cover" />
            <PhotoCredit credit={CATEGORY_HEROES.food.credit} className="absolute right-3 bottom-3 rounded-full bg-atlantic-950/75 px-3 py-1 text-[12px] text-white" />
          </div>
          <div className="px-4 py-14 sm:px-10 lg:self-center lg:px-16 lg:py-20">
            <h2 className="text-5xl !text-white sm:text-6xl">Hungry?</h2>
            <p className="mt-5 max-w-[50ch] text-[17px] leading-relaxed text-white/80">
              {food.length} pubs, cafés and restaurants with their Google rating. We only say dog-friendly, sea view or gluten-free when the venue’s own website does.
            </p>
            <ul className="mt-8 grid sm:grid-cols-2 sm:gap-x-10">
              {Object.values(FOOD_ROUNDUPS).map((r) => (
                <li key={r.slug} className="border-b border-white/15">
                  <Link href={foodRoundupPath(r)} className="group flex items-baseline justify-between gap-4 py-4 text-white no-underline hover:text-seaglass-300">
                    <span className="font-[family-name:var(--font-display)] text-[1.7rem]">{r.label}</span>
                    <span className="shrink-0 tabular-nums text-white/70">{foodRoundupItems(r).length}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/food-and-drink/" className="mt-9 inline-flex h-14 items-center rounded-full bg-white px-8 text-lg font-semibold text-atlantic-950 no-underline hover:bg-seaglass-300 hover:text-atlantic-950">See them all on a map</Link>
          </div>
        </div>
      </section>

      <Container className="mt-24 sm:mt-28">
        <SectionHeading action={<Link href="/guides/" className="link-arrow !text-base">All guides and tools</Link>}>Settle the big questions</SectionHeading>
        <ul className="grid grid-cols-1 gap-x-12 md:grid-cols-2">
          {[['/where-to-stay/', 'Where should we stay?', 'A few questions, then three towns with reasons.'], ['/months/', 'When should we go?', 'Weather, crowds and dog rules, month by month.'], ['/raining/', 'It’s raining, now what?', 'Indoor places near you that should be open.'], ['/walks/', 'Shall we walk?', `${walks.length} coast path walks with the hills drawn in.`], ['/compare/', 'This beach or that one?', 'Put up to three side by side.'], ['/events/', 'Anything on?', 'Festivals, regattas and feast days for 2027.']].map(([h, t, d]) => (
            <li key={h} className="border-t border-atlantic-950/15"><Link href={h} className="group block py-6 text-atlantic-950 no-underline hover:text-atlantic-950"><span className="font-[family-name:var(--font-display)] text-[2rem] leading-tight group-hover:text-seaglass-600 sm:text-4xl">{t}</span><span className="mt-1 block text-[17px] text-atlantic-950/75">{d}</span></Link></li>
          ))}
        </ul>
      </Container>

      <Container className="mt-24 sm:mt-28">
        <div id="regions" />
        <SectionHeading>Five corners of Cornwall</SectionHeading>
        <div className="scroller -mx-4 gap-4 px-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:px-0 lg:grid-cols-6">
          {regions.map((r, i) => (
            <Tile key={r.slug} className={`w-[78vw] sm:w-auto min-h-[380px] ${i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}`} href={`/regions/${r.slug}/`} title={r.name} sub={`${beaches.filter((b) => b.region === r.slug).length} beaches, ${towns.filter((t) => t.region === r.slug).length} places to stay`} img={REGION_PHOTO[r.slug]?.()} />
          ))}
        </div>
      </Container>

      <Container className="mt-24 sm:mt-28">
        <SectionHeading action={<Link href="/beaches/" className="link-arrow !text-base">All {beaches.length} beaches →</Link>}>Beaches to start with</SectionHeading>
        <CardGrid cols={3}>
          {featured.map((b) => (
            <PlaceCard key={b.slug} place={b} beach href={`/beaches/${b.slug}/`} meta={`Near ${townName(b.town)}`} />
          ))}
        </CardGrid>
      </Container>

      <section className="mt-28 bg-sand-100">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:px-8 lg:py-24">
          <div>
            <h2 className="text-[2.6rem] sm:text-6xl">Like a friend who knows the county and shows their working</h2>
            <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-atlantic-950/80">
              Dog rules come from Cornwall Council, lifeguard cover from the RNLI, and parking, toilets and cafés from OpenStreetMap. Every fact links to its source. If we can’t confirm something we say so, and personal notes appear only where we’ve been.
            </p>
          </div>
          <div className="lg:justify-self-end">
            <Byline lastChecked={latestChecked(beaches)} sourcesHref="/editorial-policy/" />
            <Link href="/editorial-policy/" className="mt-6 inline-flex h-14 items-center rounded-full bg-atlantic-950 px-8 text-lg font-semibold text-white no-underline hover:bg-seaglass-600 hover:text-white">How we check the facts</Link>
          </div>
        </div>
      </section>
    </>
  );
}
