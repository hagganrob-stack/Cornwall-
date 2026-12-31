import Link from 'next/link';
import Image from 'next/image';
import { weeks, imgSrc } from '../../lib/weeks';
import ToolHero from '../../components/ToolHero';
import Byline from '../../components/Byline';
import { Container, AuthorBio } from '../../components/Blocks';

export const metadata = { alternates: { canonical: '/weeks/' }, title: 'Ready-made weeks in Cornwall', description: 'Six day-by-day plans: with toddlers, teenagers or a dog, without a car, on a budget and in winter. Open one in the planner and make it yours.' };

export default function Weeks() {
  return (
    <>
      <ToolHero crumbs={[['Home', '/'], ['Ready-made weeks']]} title="Borrow a week" standfirst="Six plans for different kinds of family. Take one as it is, or open it in the planner and move things about." />
      <Container className="mt-6">
        <Byline lastChecked="2026-12-31" />
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {weeks.map((w) => (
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
        <p className="mt-10 max-w-[60ch] text-[17px]">None of these quite right? <Link href="/my-week/">Start from your own dates</Link> and we’ll draft one, or let us <Link href="/where-to-stay/">help you pick a base</Link> first.</p>
        <AuthorBio />
      </Container>
    </>
  );
}
