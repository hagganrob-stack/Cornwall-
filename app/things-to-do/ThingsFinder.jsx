'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import PlaceMap from '../../components/PlaceMap';
import SaveButton from '../../components/SaveButton';

const PAGE = 24;
const MAP_KINDS = {
  indoor: { label: 'Indoors', color: '#7c3aed' },
  both: { label: 'Indoors and outdoors', color: '#c2410c' },
  outdoor: { label: 'Outdoors', color: '#12a196' },
  other: { label: 'Not stated', color: '#5c7286' },
};
const kindOf = (r) => ({ indoor: 'indoor', outdoor: 'outdoor', 'indoor and outdoor': 'both' })[r.setting] || 'other';

const TOGGLES = [
  ['rainy', 'Rainy day'],
  ['kids', 'With kids'],
  ['free', 'Free entry'],
];

export default function ThingsFinder({ rows, regions }) {
  const [q, setQ] = useState('');
  const [region, setRegion] = useState('');
  const [setting, setSetting] = useState('');
  const [need, setNeed] = useState({});
  const counts = useMemo(() => Object.fromEntries(TOGGLES.map(([k]) => [k, rows.filter((r) => r[k]).length])), [rows]);
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return rows.filter(
      (r) =>
        (!s || r.name.toLowerCase().includes(s) || r.town.toLowerCase().includes(s) || (r.category || '').toLowerCase().includes(s)) &&
        (!region || r.region === region) &&
        (!setting || (setting === 'indoor' ? r.setting === 'indoor' || r.setting === 'indoor and outdoor' : r.setting === 'outdoor' || r.setting === 'indoor and outdoor')) &&
        TOGGLES.every(([k]) => !need[k] || r[k])
    );
  }, [rows, q, region, setting, need]);
  const [shown, setShown] = useState(PAGE);
  useEffect(() => setShown(PAGE), [list]);
  const mapPoints = useMemo(() => list.map((r) => ({ slug: r.slug, name: r.name, lat: r.lat, lng: r.lng, kind: kindOf(r), sub: r.town, href: `/things-to-do/${r.slug}/` })), [list]);
  return (
    <div>
      <div className="rounded-[2rem] bg-sand-100 p-4 sm:p-6">
        <div className="grid gap-3 md:grid-cols-[1fr_auto_auto]">
          <input type="search" placeholder="Search a place, town or type (e.g. museum)" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search" className="field" />
          <select value={region} onChange={(e) => setRegion(e.target.value)} aria-label="Region" className="field">
            <option value="">All regions</option>
            {regions.map((r) => <option key={r.slug} value={r.slug}>{r.name}</option>)}
          </select>
          <select value={setting} onChange={(e) => setSetting(e.target.value)} aria-label="Indoor or outdoor" className="field">
            <option value="">Indoor or outdoor</option>
            <option value="indoor">Has indoor space</option>
            <option value="outdoor">Has outdoor space</option>
          </select>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {TOGGLES.map(([k, l]) => (
            <button
              key={k}
              type="button"
              aria-pressed={!!need[k]}
              onClick={() => setNeed((n) => ({ ...n, [k]: !n[k] }))}
              className="toggle"
            >
              {l} <span className="opacity-60">({counts[k]})</span>
            </button>
          ))}
        </div>
      </div>
      <section className={`mt-6 ${list.length ? "" : "hidden"}`} aria-label="Map of matching things to do"><PlaceMap points={mapPoints} kinds={MAP_KINDS} label="Map of things to do" /></section>
      <p className="mt-10 font-[family-name:var(--font-display)] text-3xl" aria-live="polite">{list.length === rows.length ? `All ${rows.length} things to do` : `${list.length} ${list.length === 1 ? 'idea' : 'ideas'} for you`}</p>
      {!list.length ? <p className="mt-6 rounded-3xl bg-sand-100 p-8 text-lg">Nothing matches all of that. Try taking one filter off.</p> : null}
      <ul className="mt-6 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {list.slice(0, shown).map((r) => (
          <li key={r.slug} className="relative">
            <Link href={`/things-to-do/${r.slug}/`} className="group block no-underline">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-sand-100">
                {r.img ? (
                  <Image src={r.img.src} alt={r.name} fill sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" className="bg-sand-100 object-cover transition duration-500 group-hover:scale-[1.03]" />
                ) : (
                  <div className="flex h-full items-end bg-gradient-to-br from-seaglass-500 via-atlantic-700 to-atlantic-900 p-5 font-[family-name:var(--font-display)] text-2xl text-white">{r.name}</div>
                )}
              </div>
              <div className="pt-4">
                <h3 className="text-[1.55rem] leading-tight text-atlantic-950 group-hover:text-seaglass-600">{r.name}</h3>
                <p className="mt-1 text-[15px] text-atlantic-950/70">{r.category} · near {r.town}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {r.setting === 'indoor' ? <li className="chip">Indoors</li> : r.setting === 'indoor and outdoor' ? <li className="chip">Indoor & outdoor</li> : r.setting === 'outdoor' ? <li className="chip">Outdoors</li> : null}
                  {r.kids ? <li className="chip">With kids</li> : null}
                  {r.free ? <li className="chip">Free entry</li> : null}
                  {r.allow ? <li className="chip">{r.allow}</li> : null}
                </ul>
              </div>
            </Link>
            <SaveButton k="t" s={r.slug} name={r.name} className="absolute top-3 right-3" />
            {r.img ? <p className="mt-2 text-[11px] text-atlantic-950/60">Photo: {r.img.by}{r.img.licence ? ` · ${r.img.licence}` : ''}</p> : null}
          </li>
        ))}
      </ul>
      {shown < list.length ? (
        <p className="mt-14 text-center"><button type="button" onClick={() => setShown((n) => n + PAGE)} className="h-14 rounded-full bg-atlantic-950 px-8 text-lg font-semibold text-white hover:bg-seaglass-600">Show {Math.min(PAGE, list.length - shown)} more</button></p>
      ) : null}
    </div>
  );
}
