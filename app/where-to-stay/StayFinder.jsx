'use client';
import { useEffect, useMemo, useState } from 'react';

const KINDS = ['Hotel', 'B&B or guest house', 'Campsite', 'Holiday or caravan park', 'Hostel'];

// The directory: listed, never ranked.
export default function StayFinder({ towns }) {
  const [all, setAll] = useState(null);
  const [failed, setFailed] = useState(false);
  const [town, setTown] = useState('');
  const [kind, setKind] = useState('');
  const [n, setN] = useState(24);
  useEffect(() => { fetch('/stays.json').then((r) => { if (!r.ok) throw 0; return r.json(); }).then(setAll).catch(() => setFailed(true)); }, []);
  const name = useMemo(() => Object.fromEntries(towns.map((t) => [t.slug, t.name])), [towns]);
  const list = (all || []).filter((s) => (!town || s.t === town) && (!kind || s.k === kind)).sort((a, b) => (town ? a.km - b.km : 0) || a.n.localeCompare(b.n));
  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <label htmlFor="stay-town" className="sr-only">Town</label>
        <select id="stay-town" value={town} onChange={(e) => (setTown(e.target.value), setN(24))} className="field"><option value="">Anywhere in Cornwall</option>{towns.map((t) => <option key={t.slug} value={t.slug}>{t.name}</option>)}</select>
        {KINDS.map((k) => <button key={k} type="button" aria-pressed={kind === k} onClick={() => (setKind(kind === k ? '' : k), setN(24))} className="toggle">{k}</button>)}
      </div>
      <p className="mt-5 text-[16px] text-atlantic-950/70" aria-live="polite">{failed ? 'The list didn’t load. Check your connection and refresh.' : all ? `${list.length} ${list.length === 1 ? 'place' : 'places'} to stay` : 'Loading…'}</p>
      <ul className="mt-3 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
        {list.slice(0, n).map((s) => (
          <li key={s.osm} className="border-t border-atlantic-950/12 py-4">
            <a href={s.web || s.osm} rel="nofollow noopener" target="_blank" className="font-[family-name:var(--font-display)] text-xl text-atlantic-950 no-underline hover:text-seaglass-600 hover:underline">{s.n}</a>
            <span className="mt-0.5 block text-[15px] text-atlantic-950/65">{s.k}, {s.km < 1 ? 'in' : `${s.km} km from`} {name[s.t]}{s.web ? '' : ' (map link only)'}</span>
          </li>
        ))}
      </ul>
      {list.length > n ? <button type="button" onClick={() => setN(n + 48)} className="toggle mt-6">Show more</button> : null}
    </div>
  );
}
