import Link from 'next/link';
import { SectionHeading } from './Blocks';
import { EnrichedNote } from './Enriched';

const Src = ({ e, i }) => (e.sources?.[i] ? <p className="mt-2 text-xs text-atlantic-950/60">Source: <a href={e.sources[i].url} rel="nofollow noopener" target="_blank" className="text-inherit underline">{e.sources[i].label}</a></p> : null);

// "Should we stay here?": who it suits, the downsides, then the practical bits.
export default function TownGuide({ e, name }) {
  if (!e?.suits) return null;
  return (
    <section className="mt-16" aria-labelledby="stay-h">
      <h2 id="stay-h" className="text-4xl sm:text-5xl">Should we stay in {name.replace(/^The /, 'the ')}?</h2>
      <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="rounded-[2rem] bg-seaglass-100 p-7"><h3 className="text-2xl">It suits</h3><ul className="mt-3 space-y-2.5 text-[17px] leading-snug">{e.suits.map((x) => <li key={x} className="border-t border-atlantic-950/12 pt-2.5 first:border-0 first:pt-0">{x[0].toUpperCase() + x.slice(1)}</li>)}</ul></div>
        <div className="rounded-[2rem] bg-coral-100 p-7"><h3 className="text-2xl">Think twice</h3><ul className="mt-3 space-y-2.5 text-[17px] leading-snug">{e.thinkTwice.map((x) => <li key={x} className="border-t border-atlantic-950/12 pt-2.5 first:border-0 first:pt-0">{x}</li>)}</ul></div>
      </div>
      <dl className="mt-8">
        {[['On foot', e.onFoot], ['Parking', e.parking], ['Getting around', e.gettingAround]].filter(([, x]) => x?.text).map(([k, x]) => (
          <div key={k} className="grid gap-x-8 gap-y-1 border-t border-atlantic-950/12 py-5 sm:grid-cols-[170px_1fr]"><dt className="font-[family-name:var(--font-display)] text-xl">{k}</dt><dd className="text-[17px] leading-relaxed">{x.text}<Src e={e} i={x.source} /></dd></div>
        ))}
      </dl>
      <EnrichedNote e={e} />
    </section>
  );
}

export function Stays({ list, name, slug }) {
  if (!list.length) return null;
  const kinds = Object.entries(list.reduce((o, s) => ({ ...o, [s.kind]: [...(o[s.kind] || []), s] }), {})).sort((a, b) => b[1].length - a[1].length);
  return (
    <section className="mt-20" id="stay">
      <SectionHeading action={<Link href={`/where-to-stay/#places`}>All places to stay</Link>}>Places to stay in and around {name}</SectionHeading>
      <p className="-mt-2 mb-6 max-w-[62ch] text-[16px] text-atlantic-950/75">These come from map data. They aren’t recommendations, we haven’t stayed in them, and nobody has paid to be here.</p>
      <div className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
        {kinds.map(([k, l]) => (
          <div key={k}><h3 className="text-2xl">{k}</h3><ul className="mt-2">{l.sort((a, b) => a.km - b.km).slice(0, 8).map((s) => <li key={s.osm} className="border-t border-atlantic-950/12 py-2.5 text-[16px]">{s.web ? <a href={s.web} rel="nofollow noopener" target="_blank">{s.name}</a> : s.name}<span className="text-atlantic-950/65">{s.km < 0.25 ? ', in the middle' : `, ${s.km < 1 ? `${Math.round(s.km * 10) * 100} m` : `${s.km.toFixed(1)} km`} out`}</span></li>)}</ul>{l.length > 8 ? <p className="mt-1 text-[15px] text-atlantic-950/65">and {l.length - 8} more</p> : null}</div>
        ))}
      </div>
    </section>
  );
}

export function WalksHere({ walks, title }) {
  if (!walks.length) return null;
  return (
    <section className="mt-20"><SectionHeading action={<Link href="/walks/">All walks</Link>}>{title}</SectionHeading>
      <ul className="grid grid-cols-1 gap-x-10 md:grid-cols-2">{walks.map((w) => <li key={w.slug} className="border-t border-atlantic-950/12"><Link href={`/walks/${w.slug}/`} className="group block py-4 text-atlantic-950 no-underline hover:text-atlantic-950"><span className="font-[family-name:var(--font-display)] text-2xl group-hover:text-seaglass-600">{w.name}</span><span className="mt-1 block text-[16px] text-atlantic-950/70">{w.km} km one way, {w.up} m of climbing</span></Link></li>)}</ul>
    </section>
  );
}
