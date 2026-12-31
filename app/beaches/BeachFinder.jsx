'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import PlaceMap from '../../components/PlaceMap';
import SaveButton from '../../components/SaveButton';
import { compassName, COMPASS, sheltered, angle, sunPosition, sunTimes, at, todayISO } from '../../lib/sun';

const PAGE = 24;
const MAP_KINDS = {
  ok: { label: 'No Council dog restriction', color: '#12a196' },
  season: { label: 'Seasonal dog rules', color: '#c2410c' },
};

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const TOGGLES = [
  ['lifeguards', 'Lifeguarded'],
  ['parking', 'Parking'],
  ['toilets', 'Toilets'],
  ['cafe', 'Café'],
  ['surf', 'Surf'],
];

// Council restriction covers any part of the month? (seasonal bans run in MM-DD ranges)
function restricted(r, m) {
  if (!r.dogsListed) return false;
  if (r.dogsAllYear) return true;
  const f = +r.dogFrom.slice(0, 2), t = +r.dogTo.slice(0, 2);
  return f <= t ? m >= f && m <= t : m >= f || m <= t;
}

export default function BeachFinder({ rows, regions }) {
  const [q, setQ] = useState('');
  const [region, setRegion] = useState('');
  const [dogMonth, setDogMonth] = useState(''); // '' = ignore, 'any' = no restriction at all, '1'..'12'
  const [need, setNeed] = useState({});
  const [wind, setWind] = useState(''); // compass bearing the wind comes from
  const [evening, setEvening] = useState(false); // faces tonight's sunset
  const [shown, setShown] = useState(PAGE);
  const sunset = useMemo(() => { if (!evening) return null; const d = todayISO(); return sunPosition(at(d, sunTimes(d).set)).az; }, [evening]);
  const counts = useMemo(() => Object.fromEntries(TOGGLES.map(([k]) => [k, rows.filter((r) => r[k]).length])), [rows]);
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return rows.filter(
      (r) =>
        (!s || r.name.toLowerCase().includes(s) || r.town.toLowerCase().includes(s)) &&
        (!region || r.region === region) &&
        (dogMonth === '' || (dogMonth === 'any' ? !r.dogsListed : !restricted(r, +dogMonth) || r.dogsLeads)) &&
        // Asking for shelter, a sunset or lifeguards means you want to be on the sand.
        (!r.noAccess || (wind === '' && sunset == null && dogMonth === '' && !TOGGLES.some(([k]) => need[k]))) &&
        (wind === '' || sheltered(r.bearing, +wind)) &&
        (sunset == null || (r.bearing != null && angle(r.bearing, sunset) <= 45)) &&
        TOGGLES.every(([k]) => !need[k] || r[k])
    );
  }, [rows, q, region, dogMonth, need, wind, sunset]);
  useEffect(() => setShown(PAGE), [list]);
  const mapPoints = useMemo(() => list.map((r) => ({ slug: r.slug, name: r.name, lat: r.lat, lng: r.lng, kind: r.dogsListed ? 'season' : 'ok', sub: r.town, href: `/beaches/${r.slug}/` })), [list]);
  const dogLabel = (r) => {
    if (r.noAccess) return ['No access to the sand', 'bg-coral-100 text-atlantic-950'];
    if (!r.dogsListed) return ['Dogs welcome', 'bg-seaglass-100 text-seaglass-600'];
    if (r.dogsLeads) return ['Dogs on leads in season', 'bg-coral-100 text-coral-700'];
    if (r.dogsAllYear) return ['No dogs', 'bg-coral-100 text-coral-700'];
    if (dogMonth && dogMonth !== 'any' && !restricted(r, +dogMonth)) return [`Dogs OK in ${MONTHS[+dogMonth - 1]}`, 'bg-seaglass-100 text-seaglass-600'];
    return ['Seasonal dog ban', 'bg-coral-100 text-coral-700'];
  };
  return (
    <div>
      <div className="rounded-[2rem] bg-sand-100 p-4 sm:p-6">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_auto_auto_auto]">
          <input type="search" placeholder="Search a beach or town" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search a beach or town" className="field" />
          <select value={region} onChange={(e) => setRegion(e.target.value)} aria-label="Region" className="field">
            <option value="">All regions</option>
            {regions.map((r) => <option key={r.slug} value={r.slug}>{r.name}</option>)}
          </select>
          <select value={dogMonth} onChange={(e) => setDogMonth(e.target.value)} aria-label="Dogs" className="field">
            <option value="">Dogs: any rules</option>
            <option value="any">Dogs welcome all year</option>
            {MONTHS.map((m, i) => <option key={m} value={i + 1}>Dogs allowed in {m}</option>)}
          </select>
          <select value={wind} onChange={(e) => setWind(e.target.value)} aria-label="Sheltered from the wind" className="field">
            <option value="">Any wind</option>
            {COMPASS.map((c, i) => <option key={c} value={i * 45}>Sheltered from a {c} wind</option>)}
          </select>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" className="toggle" aria-pressed={evening} onClick={() => setEvening((x) => !x)}>Faces tonight’s sunset</button>
          {TOGGLES.map(([k, l]) => (
            <button
              key={k}
              type="button"
              aria-pressed={!!need[k]}
              onClick={() => setNeed((n) => ({ ...n, [k]: !n[k] }))}
              disabled={!counts[k]}
              className="toggle"
            >
              {l} <span className="opacity-60">({counts[k]})</span>
            </button>
          ))}
        </div>
      </div>
      <section className={`mt-6 ${list.length ? "" : "hidden"}`} aria-label="Map of matching beaches"><PlaceMap points={mapPoints} kinds={MAP_KINDS} label="Map of beaches" /></section>
      <p className="mt-10 font-[family-name:var(--font-display)] text-3xl" aria-live="polite">{list.length === rows.length ? `All ${rows.length} beaches` : `${list.length} ${list.length === 1 ? 'beach' : 'beaches'} to choose from`}</p>
      {wind !== '' || evening ? <p className="mt-2 max-w-[68ch] text-[15px] text-atlantic-950/70">Wind and sunset filters use the direction each beach faces, so beaches where we don’t know it are left out.{wind !== '' ? ` These have their back to a ${compassName(+wind)} wind.` : ''}</p> : null}
      {!list.length ? <p className="mt-6 rounded-3xl bg-sand-100 p-8 text-lg">No beach matches all of that. Try taking one filter off.</p> : null}
      <ul className="mt-6 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {list.slice(0, shown).map((r) => {
          const [dl, dc] = dogLabel(r);
          return (
            <li key={r.slug} className="relative">
              <Link href={`/beaches/${r.slug}/`} className="group block no-underline">
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-sand-100">
                  {r.img ? (
                    <Image src={r.img.src} alt={r.name} fill sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" className="bg-sand-100 object-cover transition duration-500 group-hover:scale-[1.03]" />
                  ) : (
                    <div className="flex h-full items-end bg-gradient-to-br from-seaglass-600 to-atlantic-950 p-4 font-[family-name:var(--font-display)] text-xl text-white">{r.name}</div>
                  )}
                </div>
                <div className="pt-4">
                  <h3 className="text-[1.55rem] leading-tight text-atlantic-950 group-hover:text-seaglass-600">{r.name}</h3>
                  <p className="mt-1 text-[15px] text-atlantic-950/70">
                    Near {r.town}
                    {r.size ? ` · ${r.size}` : ''}
                    {r.surface ? ` ${r.surface}` : ''}
                    {r.facing ? ` · faces ${r.facing}` : ''}
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    <li className={`chip ${dc.includes("seaglass") ? "chip-accent" : ""}`}>{dl}</li>
                    {r.lifeguards ? <li className="chip">Lifeguards</li> : null}
                    {r.parking ? <li className="chip">Parking</li> : null}
                    {r.toilets ? <li className="chip">Toilets</li> : null}
                  </ul>
                </div>
              </Link>
              <SaveButton k="b" s={r.slug} name={r.name} className="absolute top-3 right-3" />
              {r.img ? <p className="mt-2 text-[11px] text-atlantic-950/60">Photo: {r.img.by}{r.img.licence ? ` · ${r.img.licence}` : ''}</p> : null}
            </li>
          );
        })}
      </ul>
      {shown < list.length ? (
        <p className="mt-14 text-center"><button type="button" onClick={() => setShown((n) => n + PAGE)} className="h-14 rounded-full bg-atlantic-950 px-8 text-lg font-semibold text-white hover:bg-seaglass-600">Show {Math.min(PAGE, list.length - shown)} more</button></p>
      ) : null}
    </div>
  );
}
