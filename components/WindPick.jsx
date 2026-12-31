'use client';
import { useEffect, useState } from 'react';
import { useWeather, forecastFor } from '../lib/useWeather';
import { angle, COMPASS } from '../lib/sun';
import { MetCredit } from './Forecast';

// Which of these beaches is the wind blowing off the land at? Starts from the live wind at each region's
// forecast point when we have it; tap the compass to try another. rows: [{ n, name, bearing, lat, lng }]
export default function WindPick({ rows }) {
  const w = useWeather();
  const [from, setFrom] = useState(135);
  const [live, setLive] = useState(null);
  useEffect(() => {
    if (!w) return;
    const now = forecastFor(w, 50.415, -5.09)?.now; // mid north coast
    if (!now) return;
    const f = (Math.round(now.from / 45) * 45) % 360;
    setLive({ from: f, mph: Math.round(now.mph) }); setFrom(f);
  }, [w]);
  const off = (r) => angle((r.bearing + 180) % 360, from);
  const clean = rows.filter((r) => off(r) <= 34), side = rows.filter((r) => off(r) > 34 && off(r) < 100), on = rows.filter((r) => off(r) >= 100);
  const list = (l) => l.map((r) => <li key={r.n}><a href={`#pick-${r.n}`} className="text-white no-underline hover:text-seaglass-300">{r.name}</a></li>);
  return (
    <div className="grid grid-cols-1 items-center gap-10 rounded-[2rem] bg-atlantic-900 p-6 text-white sm:p-10 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:gap-16">
      <div role="group" aria-label="Wind direction" className="relative mx-auto aspect-square w-full max-w-[300px]">
        <svg viewBox="0 0 300 300" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <circle cx="150" cy="150" r="92" fill="#15385a" stroke="#8fdcd2" strokeOpacity=".5" />
          <g transform={`rotate(${from} 150 150)`} style={{ transition: 'transform .5s' }}><path d="M150 82V206M150 214l-17-30M150 214l17-30" fill="none" stroke="#ffd98a" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" /></g>
        </svg>
        {COMPASS.map((c, i) => { const a = (i * 45 * Math.PI) / 180, short = c.split('-').map((x) => x[0].toUpperCase()).join(''); return <button key={c} type="button" aria-pressed={from === i * 45} aria-label={`Wind from the ${c}`} onClick={() => setFrom(i * 45)} style={{ left: `${50 + 42 * Math.sin(a)}%`, top: `${50 - 42 * Math.cos(a)}%` }} className="absolute grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-atlantic-800 text-[15px] font-semibold text-white aria-pressed:bg-sun-300 aria-pressed:text-atlantic-950">{short}</button>; })}
      </div>
      <div>
        <p className="font-[family-name:var(--font-display)] text-[1.7rem] leading-snug" aria-live="polite">{live && live.from === from ? `Right now it’s blowing about ${live.mph} mph from the ${COMPASS[from / 45]} at Newquay.` : `With ${/^e/.test(COMPASS[from / 45]) ? 'an' : 'a'} ${COMPASS[from / 45]} wind…`}</p>
        <dl className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {[['Off the land', 'Usually the cleanest waves', clean], ['From the side', 'Mixed', side], ['Off the sea', 'Usually messy', on]].map(([t, d, l]) => <div key={t} className="border-t border-white/20 pt-3"><dt><span className="block font-semibold">{t}</span><span className="block text-[14px] text-white/70">{d}</span></dt><dd className="mt-2"><ul className="space-y-1 text-[16px]">{l.length ? list(l) : <li className="text-white/60">None of these</li>}</ul></dd></div>)}
        </dl>
        <p className="mt-6 max-w-[60ch] text-[14px] leading-relaxed text-white/70">This only knows which way each beach faces. It can’t see the size of the swell, the tide or the cliffs, and a strong wind off the land can blow boards and inflatables out to sea.</p>
        {live ? <MetCredit className="mt-2 text-[13px] text-white/70" /> : null}
      </div>
    </div>
  );
}
