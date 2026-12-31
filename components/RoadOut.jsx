'use client';
import { useState } from 'react';

// How far it really is: clear-road driving times from three cities to four places in Devon and three in Cornwall.
// Times in minutes from the OSRM public router, 31 December 2026, with no traffic.
const TO = [['Exeter', 'd'], ['Torquay', 'd'], ['Plymouth', 'd'], ['Ilfracombe', 'd'], ['Bude', 'c'], ['Newquay', 'c'], ['Penzance', 'c']];
const FROM = { London: [220, 242, 264, 269, 288, 309, 340], Birmingham: [185, 208, 230, 228, 252, 275, 306], Bristol: [99, 122, 143, 141, 166, 188, 219] };
const MAX = 360;
const say = (m) => `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}`;
export default function RoadOut() {
  const [from, setFrom] = useState('London');
  const t = FROM[from];
  return (
    <div>
      <h2 className="text-[1.9rem] leading-tight text-white sm:text-[2.3rem]">How far is it, really?</h2>
      <div role="group" aria-label="Driving from" className="mt-5 flex flex-wrap items-center gap-2">
        <span className="mr-1 text-[16px] text-white/75">Driving from</span>
        {Object.keys(FROM).map((c) => <button key={c} type="button" aria-pressed={from === c} onClick={() => setFrom(c)} className="min-h-11 rounded-full bg-atlantic-800 px-4 text-[16px] font-semibold text-white transition aria-pressed:bg-sun-300 aria-pressed:text-atlantic-950">{c}</button>)}
      </div>
      <ul className="mt-8 space-y-3.5" aria-live="polite">
        {TO.map(([name, c], i) => (
          <li key={name}>
            <div className="flex items-baseline justify-between gap-4 text-[16px]"><span><span className="font-semibold">{name}</span> <span className="text-[14px] text-white/65">{c === 'd' ? 'Devon' : 'Cornwall'}</span></span><span className="tabular-nums">{say(t[i])}</span></div>
            <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-white/10"><div className={`h-full rounded-full transition-[width] duration-500 motion-reduce:transition-none ${c === 'd' ? 'bg-seaglass-300' : 'bg-sun-300'}`} style={{ width: `${(t[i] / MAX) * 100}%` }} /></div>
          </li>
        ))}
      </ul>
      <p className="mt-6 max-w-[52ch] text-[14px] leading-relaxed text-white/65">Town centre to town centre on an empty road, without stops. Routes from OSRM and <a href="https://www.openstreetmap.org/copyright" className="text-white/80">OpenStreetMap</a>. Add whatever you’d normally add for August.</p>
    </div>
  );
}
