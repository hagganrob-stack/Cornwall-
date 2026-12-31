'use client';
import { useEffect, useMemo, useState } from 'react';
import { sunPosition, sunTimes, at, clock, todayISO, niceDate, facesSun, sheltered, compassName, COMPASS, FACING } from '../lib/sun';

const C = 200, R = 140;
const pt = (deg, r) => [C + r * Math.sin((deg * Math.PI) / 180), C - r * Math.cos((deg * Math.PI) / 180)].map((n) => +n.toFixed(1));
const arc = (a, b, r) => { const [x1, y1] = pt(a, r), [x2, y2] = pt(b, r); return `M${x1} ${y1}A${r} ${r} 0 ${(b - a + 360) % 360 > 180 ? 1 : 0} 1 ${x2} ${y2}`; };
const half = (bearing, r) => `${arc(bearing - 90, bearing + 90, r)}Z`;
const list = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} or ${a.at(-1)}`);

// When is this beach in the sun? A compass with the sea on the side the beach faces, and the sun's path for the day.
export default function SunDial({ name, bearing, lat, lng }) {
  const [date, setDate] = useState('2027-06-21');
  const [min, setMin] = useState(780);
  useEffect(() => setDate(todayISO()), []);
  const day = useMemo(() => {
    const { rise, set } = sunTimes(date, lat, lng);
    const spans = [];
    for (let m = rise; m <= set; m += 5) {
      if (facesSun(bearing, sunPosition(at(date, m), lat, lng))) { const l = spans.at(-1); if (l && m - l[1] <= 5) l[1] = m; else spans.push([m, m]); }
    }
    return { rise, set, spans, a: sunPosition(at(date, rise), lat, lng).az, b: sunPosition(at(date, set), lat, lng).az };
  }, [date, bearing, lat, lng]);
  const m = Math.min(day.set, Math.max(day.rise, min));
  const sun = sunPosition(at(date, m), lat, lng);
  const lit = facesSun(bearing, sun);
  const [sx, sy] = pt(sun.az, R + 26);
  const [wx, wy] = pt(bearing - FACING, R), [vx, vy] = pt(bearing + FACING, R);
  const calm = COMPASS.filter((_, i) => sheltered(bearing, i * 45));
  const when = day.spans.map(([a, b]) => `${clock(at(date, a))} to ${clock(at(date, b))}`).join(' and ');
  return (
    <section className="mt-14 overflow-hidden rounded-[2rem] bg-atlantic-800 text-white" aria-labelledby="dial-h">
      <div className="grid items-center gap-x-8 gap-y-2 p-6 sm:p-9 md:grid-cols-[1fr_300px]">
        <div>
          <h2 id="dial-h" className="text-3xl text-white sm:text-4xl">When is it in the sun?</h2>
          <p className="mt-4 font-[family-name:var(--font-display)] text-[1.4rem] leading-snug" aria-live="polite">
            {name} faces {compassName(bearing)}. {when ? `On ${niceDate(date, { day: 'numeric', month: 'long' })} the sun is out in front from ${when}.` : `On ${niceDate(date, { day: 'numeric', month: 'long' })} the sun stays behind the beach all day.`}
          </p>
          <p className="mt-3 text-[16px] leading-relaxed text-white/80">It has its back to the wind when it blows from the {list(calm)}.</p>
          <input id="dial-time" type="range" className="slider mt-5" min={day.rise} max={day.set} value={m} onChange={(e) => setMin(+e.target.value)} aria-label="Time of day" aria-valuetext={clock(at(date, m))} style={{ '--thumb': '#f7b32b', '--track': 'linear-gradient(90deg,#e58a4e,#ffd98a 22%,#8fdcd2 50%,#ffd98a 78%,#e0693d)' }} />
          <div className="flex justify-between text-[14px] text-white/80 tabular-nums"><span>Sunrise {clock(at(date, day.rise))}</span><span className="font-semibold text-white">{clock(at(date, m))}</span><span>Sunset {clock(at(date, day.set))}</span></div>
          <label htmlFor="dial-date" className="mt-4 flex items-center gap-3 text-[15px]">On <input id="dial-date" type="date" value={date} onChange={(e) => e.target.value && setDate(e.target.value)} className="h-11 rounded-full border border-white/35 bg-transparent px-4 text-[16px] text-white [color-scheme:dark]" /></label>
        </div>
        <svg viewBox="0 0 400 400" className="mx-auto block w-full max-w-[330px]" role="img" aria-label={`Compass: ${name} faces ${compassName(bearing)}; at ${clock(at(date, m))} the sun is in the ${compassName(sun.az)}`}>
          <circle cx={C} cy={C} r={R} fill="#e7dccb" />
          <path d={half(bearing, R)} fill="#12a196" />
          <path d={`M${C} ${C}L${wx} ${wy}A${R} ${R} 0 0 1 ${vx} ${vy}Z`} fill={lit ? '#ffd98a' : '#8fdcd2'} fillOpacity={lit ? 0.75 : 0.28} />
          <path d={arc(day.a, day.b, R + 26)} fill="none" stroke="#ffd98a" strokeWidth="3" strokeDasharray="1 9" strokeLinecap="round" />
          <line x1={sx} y1={sy} x2={C} y2={C} stroke="#ffd98a" strokeWidth="2.5" strokeOpacity={lit ? 0.95 : 0.3} />
          <g transform={`rotate(${bearing} ${C} ${C})`}><path d={`M${C - 44} ${C}Q${C} ${C - 24} ${C + 44} ${C}Q${C} ${C + 20} ${C - 44} ${C}Z`} fill="#fbf9f5" stroke="#0b1d2e" strokeWidth="2.5" /></g>
          <circle cx={sx} cy={sy} r="27" fill="#f7b32b" fillOpacity=".25" /><circle cx={sx} cy={sy} r="16" fill="#f7b32b" />
          {[['N', 0], ['E', 90], ['S', 180], ['W', 270]].map(([l, d]) => { const [x, y] = pt(d, R - 18); return <text key={l} x={x} y={y + 6} textAnchor="middle" fill="#0b1d2e" fontSize="18" fontWeight="600">{l}</text>; })}
          {[['sea', bearing], ['land', bearing + 180]].map(([l, d]) => { const [x, y] = pt(d, 84); return <text key={l} x={x} y={y + 6} textAnchor="middle" fill="#0b1d2e" fontSize="19" fontStyle="italic" fontFamily="var(--font-display)">{l}</text>; })}
        </svg>
      </div>
      <p className="px-6 pb-6 text-[14px] leading-relaxed text-white/75 sm:px-9 sm:pb-8">Worked out from the mapped coastline and the sun’s position. It can’t see cliffs, so steep coves may lose the sun earlier.</p>
    </section>
  );
}
