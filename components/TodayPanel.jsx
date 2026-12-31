'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { sunPosition, sunTimes, at, clock, todayISO, angle } from '../lib/sun';
import { inForce } from '../lib/dogs';

// What today looks like: daylight left, tonight's sunset and dog rules in force. Worked out in the browser.
export default function TodayPanel({ rows }) {
  const [now, setNow] = useState(null);
  useEffect(() => { setNow(Date.now()); const id = setInterval(() => setNow(Date.now()), 60000); return () => clearInterval(id); }, []);
  if (!now) return <div className="h-[236px] w-full max-w-[400px]" />;
  const d = todayISO(), { rise, set } = sunTimes(d);
  const m = (now - at(d, 0)) / 60000, up = m > rise && m < set;
  const p = Math.max(0, Math.min(1, (m - rise) / (set - rise)));
  const az = sunPosition(at(d, set)).az;
  const facing = rows.filter((r) => r.f != null && angle(r.f, az) <= 45).length;
  const dogs = rows.filter((r) => inForce(r.dog, d.slice(5))).length;
  const left = set - m, x = 20 + 360 * p, y = 112 - Math.sin(Math.PI * p) * 88;
  return (
    <div className="w-full max-w-[400px] rounded-3xl bg-atlantic-950/72 p-5 text-white">
      <svg viewBox="0 0 400 128" className="block w-full" role="img" aria-label={`Sunrise ${clock(at(d, rise))}, sunset ${clock(at(d, set))}`}>
        <path d="M20 112Q200 -64 380 112" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" />
        <path d="M0 112H400" stroke="#8fdcd2" strokeWidth="2" />
        {up ? <><circle cx={x} cy={y} r="22" fill="#f7b32b" fillOpacity=".25" /><circle cx={x} cy={y} r="12" fill="#f7b32b" /></> : <circle cx="200" cy="44" r="11" fill="#e6edf3" />}
      </svg>
      <div className="mt-1 flex justify-between text-[14px] text-white/80 tabular-nums"><span>Sunrise {clock(at(d, rise))}</span><span>Sunset {clock(at(d, set))}</span></div>
      <p className="mt-3 font-[family-name:var(--font-display)] text-[1.35rem] leading-snug">
        {up ? `${left >= 60 ? `${Math.floor(left / 60)} hr ` : ''}${Math.round(left % 60)} min of daylight left in Cornwall today` : m <= rise ? 'The sun isn’t up in Cornwall yet' : 'The sun has set in Cornwall'}
      </p>
      <p className="mt-1.5 text-[15px] leading-snug text-white/80">
        {facing} beaches face {up ? 'tonight’s' : 'this evening’s'} sunset. {dogs ? <><Link href="/beaches/dog-friendly/" className="text-white hover:text-seaglass-300">{dogs} restrict dogs</Link> today.</> : 'No beach dog bans are in force today.'}
      </p>
    </div>
  );
}
