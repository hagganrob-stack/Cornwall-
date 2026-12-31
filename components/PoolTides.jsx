'use client';
import { useEffect, useMemo, useState } from 'react';
import { clock, todayISO, addDays, niceDate, at, sunTimes } from '../lib/sun';

const midnight = (iso) => { const g = at(iso, 0); return clock(g).startsWith('1.') ? g - 3600e3 : g; };
// Daytime low tides at each pool for a chosen day. rows: [{ n, name, spot, tip }]
export default function PoolTides({ rows }) {
  const [T, setT] = useState(null);
  const [date, setDate] = useState('');
  useEffect(() => { setDate(todayISO()); import('../lib/tides').then(setT, () => {}); }, []);
  const out = useMemo(() => {
    if (!T || !date) return null;
    const { rise, set } = sunTimes(date), a = midnight(date), b = midnight(addDays(date, 1));
    const lit = (ms) => ms >= at(date, rise) && ms <= at(date, set);
    return rows.map((r) => { const l = T.tides(r.spot, a, b).filter((e) => e.ms >= a && e.ms < b); const f = (h) => l.filter((e) => e.high === h && lit(e.ms)).map((e) => clock(T.round5(e.ms))).join(' and ') || 'after dark'; return { ...r, low: f(false), high: f(true) }; });
  }, [T, date, rows]);
  return (
    <div className="overflow-hidden rounded-[2rem] bg-seaglass-100 p-6 sm:p-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="text-[2.2rem] sm:text-[2.8rem]">When’s the water right?</h2>
        <label className="text-[15px]">Day <input type="date" className="field ml-2" value={date} min={todayISO()} max={addDays(todayISO(), 400)} onChange={(e) => e.target.value && setDate(e.target.value)} /></label>
      </div>
      <div className="mt-6 overflow-x-auto" tabIndex={0} role="region" aria-label="Tide times at each pool">
        <table className="w-full text-left text-[16px]">
          <caption className="pb-3 text-left text-[15px] text-atlantic-950/70">{date ? `Daylight tides on ${niceDate(date, { weekday: 'long', day: 'numeric', month: 'long' })}` : 'Working out the tides…'}</caption>
          <thead><tr className="border-b border-atlantic-950/20">{['Pool', 'Low tide', 'High tide', 'Go'].map((h) => <th key={h} scope="col" className={`py-2.5 pr-3 font-semibold sm:pr-5 ${h === 'Go' ? 'hidden sm:table-cell' : ''}`}>{h}</th>)}</tr></thead>
          <tbody className="divide-y divide-atlantic-950/12">{(out || rows).map((r) => <tr key={r.n}><th scope="row" className="py-3 pr-3 align-top font-medium sm:pr-5"><a href={`#pick-${r.n}`}>{r.name}</a><span className="mt-1 block text-[14px] leading-snug font-normal text-atlantic-950/70 sm:hidden">Go: {r.tip}</span></th><td className="py-3 pr-3 align-top tabular-nums sm:pr-5">{r.low || '…'}</td><td className="py-3 pr-3 align-top tabular-nums sm:pr-5">{r.high || '…'}</td><td className="hidden py-3 pr-5 align-top sm:table-cell">{r.tip}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="mt-4 max-w-[66ch] text-[14px] leading-relaxed text-atlantic-950/70">Our own predictions, for planning rather than navigation. Wind and air pressure shift the real sea. The tide is only half of it: if waves are breaking over the wall, stay out.</p>
    </div>
  );
}
