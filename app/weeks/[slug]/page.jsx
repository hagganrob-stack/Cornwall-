import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { weeks, weekBySlug, facts, imgSrc, dayCount } from '../../../lib/weeks';
import { heroImage } from '../../../lib/data';
import { mins } from '../../../lib/minutes';
import { project } from '../../../lib/projection';
import { mapLabels } from '../../../lib/mapRows';
import CoastBase from '../../../components/CoastBase';
import Hero from '../../../components/Hero';
import SaveButton from '../../../components/SaveButton';
import { Container, SectionHeading, AuthorBio, Sources } from '../../../components/Blocks';

export const dynamicParams = false;
export const generateStaticParams = () => weeks.map((w) => ({ slug: w.slug }));
export async function generateMetadata({ params }) {
  const w = weekBySlug((await params).slug);
  return { title: w.pageTitle || `${w.name} in Cornwall: a day-by-day plan`, description: `${w.line} ${dayCount(w)} days based in ${w.town.name}, with drive times, ready to open and change in our planner.`, alternates: { canonical: `/weeks/${w.slug}/` } };
}

export default async function WeekPage({ params }) {
  const w = weekBySlug((await params).slug);
  if (!w) notFound();
  const pts = w.days.map((d) => project(d.items[0].p.lat, d.items[0].p.lng));
  const home = project(w.town.lat, w.town.lng);
  const xs = [...pts, home].map((p) => p[0]), ys = [...pts, home].map((p) => p[1]);
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2;
  const span = Math.max(300, Math.max(...xs) - Math.min(...xs) + 150, Math.max(...ys) - Math.min(...ys) + 150);
  const u = span / 520;
  // Nudge numbered dots apart when two days start in the same place.
  const dots = pts.map((p, i) => { const same = pts.slice(0, i).filter((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < 26 * u).length; return [p[0] + same * 27 * u, p[1]]; });
  return (
    <article>
      <Hero crumbs={[['Home', '/'], ['Itineraries', '/weeks/'], [w.name]]} lastChecked="2026-12-31" image={w.img} title={w.name} kicker={`${dayCount(w)} days, based in ${w.town.name}`} lat={w.town.lat} lng={w.town.lng} actions={<><a href={w.plan} className="btn-primary">Open in my planner</a><Link href={`/towns/${w.town.slug}/`} className="btn-ghost">About {w.town.name}</Link></>} />
      <Container className="mt-10 grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,1fr)_400px]">
        <div>
          <p className="max-w-[56ch] font-[family-name:var(--font-display)] text-[1.7rem] leading-[1.4]">{w.line}</p>
          <p className="mt-5 max-w-[62ch] text-[17px] leading-relaxed text-atlantic-950/85">{w.why}</p>
          <ol className="mt-14 space-y-14">
            {w.days.map((d, i) => {
              const pic = d.items.map((x) => ({ x, img: heroImage(x.p) })).find((y) => y.img);
              return (
                <li key={d.title} id={`day-${i + 1}`} className="scroll-mt-24">
                  <p className="text-[15px] font-medium text-atlantic-950/65">Day {i + 1}</p>
                  <h2 className="mt-1 text-4xl sm:text-5xl">{d.title}</h2>
                  <p className="mt-3 max-w-[60ch] text-[17px] leading-relaxed">{d.text}</p>
                  <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-[1.1fr_1fr]">
                    {pic ? <figure className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-sand-100"><Image src={imgSrc(pic.img)} alt={pic.x.name} fill sizes="(min-width: 1024px) 420px, 100vw" className="object-cover" /><figcaption className="absolute right-2 bottom-2 max-w-[90%] truncate rounded-full bg-atlantic-950/70 px-2.5 py-0.5 text-[11px] text-white">{pic.x.name}. Photo: {pic.img.photographer || 'unknown'}{pic.img.licence ? ` · ${pic.img.licence}` : ''}</figcaption></figure> : null}
                    <ul className={pic ? '' : 'sm:col-span-2'}>
                      {d.items.map((x) => (
                        <li key={x.k + x.s} className="flex items-start justify-between gap-3 border-t border-atlantic-950/12 py-3.5 first:border-0 first:pt-0">
                          <Link href={x.href} className="min-w-0 text-atlantic-950 no-underline hover:text-seaglass-600"><span className="block font-[family-name:var(--font-display)] text-[1.35rem] leading-tight">{x.name}</span><span className="mt-1 block text-[15px] text-atlantic-950/70">{x.drive == null ? '' : x.drive <= 3 ? `In or near ${w.town.name}` : `${mins(x.drive)} drive`}{facts(x).map((f) => `, ${f.toLowerCase().replace('council', 'Council')}`).join('')}</span></Link>
                          <SaveButton k={x.k} s={x.s} name={x.name} className="!bg-sand-100 aria-pressed:!bg-seaglass-300" />
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ol>
          <section className="mt-16 rounded-[2rem] bg-seaglass-100 p-7 sm:p-10">
            <SectionHeading>Before you book</SectionHeading>
            <ul className="space-y-3 text-[17px] leading-relaxed">{w.tips.map((t) => <li key={t} className="border-t border-atlantic-950/12 pt-3 first:border-0 first:pt-0">{t}</li>)}</ul>
          </section>
        </div>
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="overflow-hidden rounded-[2rem] bg-atlantic-800 text-white">
            <svg viewBox={`${cx - span / 2} ${cy - span / 2} ${span} ${span}`} className="coast-map block w-full" style={{ '--land': '#1d4f7c', '--edge': '#8fdcd2', '--ink': '#fff', '--devon': '#234663' }} role="img" aria-label={`Map of the trip: ${w.days.map((d, i) => `day ${i + 1}, ${d.items[0].name}`).join('; ')}`}>
              <CoastBase labels={[]} />
              {dots.map((p, i) => <line key={i} x1={home[0]} y1={home[1]} x2={p[0]} y2={p[1]} stroke="#8fdcd2" strokeWidth={2 * u} strokeDasharray={`${5 * u} ${5 * u}`} />)}
              <circle cx={home[0]} cy={home[1]} r={8 * u} fill="#fff" />
              {dots.map((p, i) => <g key={i}><circle cx={p[0]} cy={p[1]} r={14 * u} fill="#ffd166" stroke="#0b1d2e" strokeWidth={2 * u} /><text x={p[0]} y={p[1] + 5.5 * u} textAnchor="middle" fontSize={16 * u} fontWeight="700" fill="#0b1d2e">{i + 1}</text></g>)}
            </svg>
            <div className="p-6"><p className="text-[16px] leading-relaxed">Like the shape of it? Open it in the planner, set your dates, then move days around. It’ll warn you about dog rules and closing days.</p><a href={w.plan} className="btn-primary mt-4 w-full justify-center">Open in my planner</a></div>
          </div>
        </aside>
      </Container>
      <Container>
        <section className="mt-20"><SectionHeading>Other plans</SectionHeading><ul className="flex flex-wrap gap-3">{weeks.filter((x) => x !== w).map((x) => <li key={x.slug}><Link href={`/weeks/${x.slug}/`} className="pill-link">{x.short}</Link></li>)}</ul></section>
        <AuthorBio />
        <Sources sources={[...new Map(w.days.flatMap((d) => d.items.flatMap((x) => x.p.sources || [])).map((s) => [s.url, s])).values()].slice(0, 8)} lastChecked="2026-12-31" note="This is a suggested plan built from the facts in our listings, not a diary of a trip we’ve taken. Drive times are estimates from mapped roads without traffic. Each place page has its own full list of sources." />
      </Container>
    </article>
  );
}
