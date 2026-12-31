'use client';
import { useState } from 'react';
import Link from 'next/link';
import CoastBase from '../../components/CoastBase';
import HeightLine from '../../components/HeightLine';
import Icon from '../../components/Icons';

const LEN = [['', 'Any length'], ['5', 'Up to 5 km'], ['8', 'Up to 8 km']];
const TONE = { easy: '#8fdcd2', moderate: '#ffd166', hard: '#ff8f73' };

export default function WalkFinder({ walks, labels }) {
  const [len, setLen] = useState('');
  const [level, setLevel] = useState('');
  const [hot, setHot] = useState(null);
  const list = walks.filter((w) => (!len || w.km <= +len) && (!level || w.level === level));
  const on = new Set(list.map((w) => w.slug));
  const max = Math.max(...walks.flatMap((w) => w.profile));
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:items-start">
      <div className="lg:sticky lg:top-24">
        <svg viewBox="0 60 1200 1080" className="cmap !overflow-hidden rounded-3xl" style={{ '--land': '#1d4f7c', '--edge': '#8fdcd2', '--ink': '#fff', '--devon': '#234663' }} role="img" aria-label={`Map of Cornwall with ${list.length} walks marked along the coast`}>
          <CoastBase labels={labels} />
          {walks.map((w) => (
            <a key={w.slug} href={w.href} onMouseEnter={() => setHot(w.slug)} onMouseLeave={() => setHot(null)} aria-label={w.name} tabIndex={-1} className={on.has(w.slug) ? '' : 'pointer-events-none opacity-15'}>
              <path d={`M${w.d}`} fill="none" stroke="transparent" strokeWidth="34" />
              <path d={`M${w.d}`} fill="none" stroke={TONE[w.level]} strokeWidth={hot === w.slug ? 17 : 9} strokeLinecap="round" strokeLinejoin="round" />
            </a>
          ))}
        </svg>
        <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[15px] text-white/85">{[['easy', 'Easier'], ['moderate', 'Moderate'], ['hard', 'Strenuous']].map(([k, l]) => <li key={k} className="flex items-center gap-2"><span className="h-2.5 w-6 rounded-full" style={{ background: TONE[k] }} />{l}</li>)}</ul>
      </div>
      <div>
        <div className="flex flex-wrap gap-2">
          {LEN.map(([k, l]) => <button key={l} type="button" aria-pressed={len === k} onClick={() => setLen(k)} className="toggle aria-pressed:!bg-seaglass-300 aria-pressed:!text-atlantic-950">{l}</button>)}
          {[['easy', 'Easier'], ['moderate', 'Moderate'], ['hard', 'Strenuous']].map(([k, l]) => <button key={k} type="button" aria-pressed={level === k} onClick={() => setLevel(level === k ? '' : k)} className="toggle aria-pressed:!bg-seaglass-300 aria-pressed:!text-atlantic-950">{l}</button>)}
        </div>
        <p className="mt-4 text-[16px] text-white/85" aria-live="polite">{list.length ? `${list.length} ${list.length === 1 ? 'walk' : 'walks'}, north coast first` : 'No walks match both. Try a longer distance or another level.'}</p>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {list.map((w) => (
            <li key={w.slug} onMouseEnter={() => setHot(w.slug)} onMouseLeave={() => setHot(null)}>
              <Link href={w.href} className={`group block h-full overflow-hidden rounded-3xl bg-white text-atlantic-950 no-underline hover:text-atlantic-950 ${hot === w.slug ? 'ring-4 ring-seaglass-300' : ''}`}>
                <HeightLine profile={w.profile} max={max} className="block h-16 w-full bg-seaglass-100" />
                <span className="block p-5">
                  <span className="block font-[family-name:var(--font-display)] text-[1.45rem] leading-tight group-hover:text-seaglass-600">{w.name}</span>
                  <span className="mt-2 block text-[15px] text-atlantic-950/75">{w.km} km ({w.miles} miles), about {w.time}</span>
                  <span className="mt-0.5 block text-[15px] text-atlantic-950/75">{w.levelName}, {w.up} m of climbing</span>
                  {w.pub ? <span className="mt-3 flex items-center gap-2 text-[15px]"><Icon name="food" className="h-4 w-4 text-seaglass-600" /> {w.pub}</span> : null}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
