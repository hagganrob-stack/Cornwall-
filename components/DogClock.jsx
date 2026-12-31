'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import CoastBase from './CoastBase';
import { inForce } from '../lib/dogs';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const FULL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const say = (h) => (h === 12 ? 'noon' : `${h % 12 || 12}${h < 12 ? 'am' : 'pm'}`);
const at = (r, mmdd, h) => { if (!inForce(r, mmdd)) return 'yes'; if (r.hf && (h < +r.hf.slice(0, 2) + +r.hf.slice(3) / 60 || h >= +r.ht.slice(0, 2) + +r.ht.slice(3) / 60)) return 'yes'; return r.type === 'leads' ? 'lead' : 'no'; };
const FILL = { yes: '#ffd98a', lead: '#8fdcd2', no: '#ff8f7a' };

// How many beaches will have the dog, on the 15th of a month at a given hour. rows: [{ s, n, x, y, dog }]
export default function DogClock({ rows, start = 7 }) {
  const [m, setM] = useState(start);
  const [h, setH] = useState(13);
  const now = useMemo(() => { const d = `${String(m + 1).padStart(2, '0')}-15`; return rows.map((r) => ({ ...r, is: at(r.dog, d, h) })); }, [rows, m, h]);
  const n = (k) => now.filter((r) => r.is === k).length;
  const no = n('no'), lead = n('lead');
  // The next hour at which a daytime ban has lifted everywhere it's going to that day.
  const later = h < 21 && no ? [...Array(22 - h).keys()].map((i) => h + i).find((x) => rows.filter((r) => at(r.dog, `${String(m + 1).padStart(2, '0')}-15`, x) === 'no').length < no / 2) : null;
  return (
    <div className="grid grid-cols-1 items-center gap-8 rounded-[2rem] bg-atlantic-900 p-5 text-white sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-12">
      <div>
        <p aria-live="polite"><span className="block font-[family-name:var(--font-display)] text-[4.2rem] leading-none text-sun-300 tabular-nums">{rows.length - no}<span className="text-[1.6rem] text-white/75"> of {rows.length}</span></span><span className="mt-3 block font-[family-name:var(--font-display)] text-[1.6rem] leading-snug">beaches have no dog ban in mid {FULL[m]} at {say(h)}</span></p>
        <p className="mt-3 min-h-[5rem] max-w-[44ch] text-[16px] leading-relaxed text-white/80">{no ? `${no} ${no === 1 ? 'says' : 'say'} no${lead ? `, and ${lead} ${lead === 1 ? 'wants' : 'want'} a lead` : ''}. ${later ? `Come back at ${say(later)} and most of those let you on.` : ''}` : `Not one bans dogs${lead ? `, though ${lead} ${lead === 1 ? 'wants' : 'want'} a lead` : ''}. Off you go.`}</p>
        <div role="group" aria-label="Month" className="mt-5 grid grid-cols-6 gap-1.5">{MONTHS.map((x, i) => <button key={x} type="button" aria-label={FULL[i]} aria-pressed={i === m} onClick={() => setM(i)} className="min-h-11 rounded-full bg-atlantic-800 text-[15px] font-semibold text-white transition aria-pressed:bg-sun-300 aria-pressed:text-atlantic-950">{x}</button>)}</div>
        <label className="mt-6 block text-[16px] font-semibold">Time of day: {say(h)}<input type="range" min="7" max="21" step="1" value={h} onChange={(e) => setH(+e.target.value)} aria-valuetext={say(h)} className="mt-3 block w-full accent-[#ffd98a]" /></label>
        <p className="mt-6 text-[16px]"><Link href="/beaches/dog-friendly/" className="text-white">Every beach’s dog rule</Link></p>
      </div>
      <figure>
        <div className="overflow-hidden rounded-3xl bg-atlantic-800">
          <svg viewBox="0 0 1200 1120" className="cmap block w-full" style={{ '--land': '#1d4f7c', '--edge': '#8fdcd2', '--devon': '#234663' }} role="img" aria-label={`Map: ${rows.length - no} beaches without a dog ban and ${no} with one`}>
            <CoastBase />
            {['yes', 'lead', 'no'].map((k) => <path key={k} d={now.filter((r) => r.is === k).map((r) => `M${r.x} ${r.y}h0`).join('')} fill="none" stroke={FILL[k]} strokeWidth={k === 'no' ? 22 : 17} strokeLinecap="round" />)}
          </svg>
        </div>
        <figcaption className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-[15px] text-white/80">{[['yes', 'No ban'], ['lead', 'On a lead'], ['no', 'No dogs']].map(([k, t]) => <span key={k} className="flex items-center gap-2"><span className="h-3 w-3 rounded-full" style={{ background: FILL[k] }} />{t}</span>)}</figcaption>
      </figure>
    </div>
  );
}
