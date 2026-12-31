import Link from 'next/link';
import Image from 'next/image';
import { fullWeeks, shortTrips, imgSrc } from '../../lib/weeks';
import ToolHero from '../../components/ToolHero';
import Byline from '../../components/Byline';
import { Container, AuthorBio } from '../../components/Blocks';

export const metadata = { alternates: { canonical: '/weeks/' }, title: 'Cornwall itineraries: 3, 5 and 7 days', description: 'Day-by-day Cornwall itineraries for 3, 5 or 7 days, with drive times: for a first visit, with toddlers, teenagers or a dog, without a car or in winter.' };

const Cards = ({ list }) => (
  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
    {list.map((w) => (
      <Link key={w.slug} href={`/weeks/${w.slug}/`} className="group relative isolate flex min-h-[380px] flex-col justify-end overflow-hidden rounded-[2rem] bg-atlantic-800 p-6 text-white no-underline hover:text-white sm:min-h-[440px] sm:p-8">
        {w.img ? <Image src={imgSrc(w.img)} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="-z-20 object-cover transition duration-700 group-hover:scale-[1.04]" /> : null}
        <span className="absolute inset-0 -z-10 bg-gradient-to-t from-atlantic-950/90 via-atlantic-950/45 to-transparent" />
        <span className="font-[family-name:var(--font-display)] text-4xl leading-none sm:text-5xl">{w.short}</span>
        <span className="mt-3 max-w-[40ch] text-[17px] leading-snug text-white/90">{w.line}</span>
        <span className="mt-4 text-[15px] text-white/85">Based in {w.town.name}</span>
        {w.img ? <span className="mt-3 text-[11px] text-white/75">{w.imgName}. Photo: {w.img.photographer || 'unknown'}{w.img.licence ? ` · ${w.img.licence}` : ''}</span> : null}
      </Link>
    ))}
  </div>
);

export default function Weeks() {
  return (
    <>
      <ToolHero crumbs={[['Home', '/'], ['Itineraries']]} title="Cornwall itineraries" standfirst="Plans for three, five or seven days. Take one as it is, or open it in the planner and move things about." />
      <Container className="mt-6">
        <Byline lastChecked="2026-12-31" sourcesHref={null} />
        <div className="prose-copy mt-10">
          <h2>How many days do you need?</h2>
          <p>A week is the best fit, because Cornwall is longer than it looks and the roads are slow. With <strong>three days</strong>, stay in one area. With <strong>five</strong>, use a central base and go out in a different direction each day. With <strong>seven</strong>, you can add rest days and wait for the right weather.</p>
        </div>
        <h2 className="mt-12 mb-6 text-4xl sm:text-5xl">Three or five days</h2>
        <Cards list={shortTrips} />
        <h2 className="mt-16 mb-6 text-4xl sm:text-5xl">A whole week</h2>
        <Cards list={fullWeeks} />
        <p className="mt-10 max-w-[60ch] text-[17px]">None of these quite right? <Link href="/my-week/">Start from your own dates</Link> and we’ll draft a week, or let us <Link href="/where-to-stay/">help you pick a base</Link> first.</p>
        <AuthorBio />
      </Container>
    </>
  );
}
