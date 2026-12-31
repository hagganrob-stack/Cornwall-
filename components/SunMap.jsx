'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import CoastBase from './CoastBase';
import SaveButton from './SaveButton';
import Icon from './Icons';
import { sunPosition, sunTimes, at, clock, todayISO, niceDate, facesSun, sheltered, compassName, COMPASS } from '../lib/sun';
import { inMonth, hours } from '../lib/dogs';
import { useWeather } from '../lib/useWeather';
import { MetCredit } from './Forecast';

const W = 1200, H = 1120;
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const mix = (a, b, t) => `rgb(${[0, 1, 2].map((i) => Math.round(parseInt(a.slice(1 + i * 2, 3 + i * 2), 16) * (1 - t) + parseInt(b.slice(1 + i * 2, 3 + i * 2), 16) * t)).join(' ')})`;
// Sea and land from first light to full daylight.
const LOW = { deep: '#0f2a41', shallow: '#c98a5a', land: '#e9c99a', devon: '#3a4d60', edge: '#ffe6b8' };
const DAY = { deep: '#15385a', shallow: '#12a196', land: '#f7f0e2', devon: '#3f6079', edge: '#ffffff' };
const palette = (t) => Object.fromEntries(Object.keys(DAY).map((k) => [`--${k}`, mix(LOW[k], DAY[k], t)]));

const LENSES = [
  ['sun', 'Follow the sun', 'sun', 'Sun'],
  ['wind', 'Get out of the wind', 'wind', 'Wind'],
  ['dogs', 'Bring the dog', 'dog', 'Dog'],
];

export default function SunMap({ rows, labels }) {
  const [lens, setLens] = useState('sun');
  const [date, setDate] = useState('2027-06-21'); // replaced by today's date once the page loads
  const [min, setMin] = useState(1080);
  const [wind, setWind] = useState(270);
  const [month, setMonth] = useState(8);
  const [active, setActive] = useState(null);
  const [playing, setPlaying] = useState(false);
  const moved = useRef(false); // true once the visitor has dragged or paused the sun, so play carries on from there
  const wrap = useRef(null);
  // Live wind: the average of the forecast points for this hour, used until someone picks a direction.
  const weather = useWeather();
  const live = useMemo(() => {
    if (!weather) return null;
    const h = Math.floor(Date.now() / 3600e3);
    const now = weather.points.filter(Boolean).map((p) => p.hours.find((x) => x[0] === h) || p.hours[0]).filter(Boolean);
    if (!now.length) return null;
    const sum = (f) => now.reduce((t, x) => t + f(x), 0) / now.length;
    const from = (Math.atan2(sum((x) => x[3] * Math.sin((x[2] * Math.PI) / 180)), sum((x) => x[3] * Math.cos((x[2] * Math.PI) / 180))) * 180) / Math.PI;
    return { from: (Math.round(from / 45) * 45 + 360) % 360, mph: Math.round(sum((x) => x[3])), temp: Math.round(sum((x) => x[1])) };
  }, [weather]);
  useEffect(() => { if (live) setWind(live.from); }, [live]);

  useEffect(() => {
    const d = todayISO(), t = sunTimes(d);
    const now = Math.round((Date.now() - at(d, 0)) / 60000);
    setDate(d);
    setMonth(+d.slice(5, 7));
    setMin(now > t.rise + 40 && now < t.set - 40 ? now : t.set - 75);
  }, []);

  const { rise, set } = useMemo(() => sunTimes(date), [date]);
  const m = Math.min(set, Math.max(rise, min));
  const sun = useMemo(() => sunPosition(at(date, m)), [date, m]);

  // "Play the day": sunrise to sunset in about ten seconds.
  useEffect(() => {
    if (!playing) return;
    let id, last = performance.now(), cur = moved.current && m < set - 5 ? m : rise;
    const step = (t) => {
      cur += ((t - last) / 10000) * (set - rise);
      last = t;
      setMin(Math.min(set, Math.round(cur)));
      if (cur < set) id = requestAnimationFrame(step); else setPlaying(false);
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [playing]); // eslint-disable-line react-hooks/exhaustive-deps

  const lit = useMemo(() => rows.map((r) => (r.no && lens !== 'dogs' && lens !== 'dog' ? false : lens === 'sun' ? facesSun(r.f, sun) : lens === 'wind' ? sheltered(r.f, wind) : !inMonth(r.dog, month))), [rows, lens, sun, wind, month]);
  const on = rows.filter((_, i) => lit[i]);
  const picks = on.filter((r) => r.img && !r.no && !r.care).slice(0, 4);
  const t = lens === 'sun' ? Math.max(0, Math.min(1, (sun.alt - 1) / 11)) : 1;
  const rad = (sun.az * Math.PI) / 180;
  const sx = W / 2 + 560 * Math.sin(rad), sy = 570 - 460 * Math.cos(rad);

  const nearest = (e) => {
    if (e.target.closest?.('[data-card]')) return;
    const box = wrap.current.getBoundingClientRect(), k = W / box.width;
    const x = (e.clientX - box.left) * k, y = (e.clientY - box.top) * k;
    let best = null, d = (e.pointerType === 'mouse' ? 30 : 46) * Math.max(k, 1);
    rows.forEach((r, i) => { const q = Math.hypot(r.x - x, r.y - y) + (lit[i] ? 0 : 8); if (q < d) { d = q; best = r; } });
    if (best || e.type === 'pointerdown') setActive(best);
  };

  const dayOf = niceDate(date, { day: 'numeric', month: 'long' });
  const headline = lens === 'sun' ? `${on.length} ${on.length === 1 ? 'beach faces' : 'beaches face'} the sun at ${clock(at(date, m))}` : lens === 'wind' ? `${on.length} beaches have their back to a ${compassName(wind)} wind` : `${on.length} of ${rows.length} beaches have no dog restriction in ${MONTHS[month - 1]}`;
  const why = {
    sun: 'Worked out from the direction each beach faces and where the sun is on the day you pick. High cliffs can still put a beach in the shade.',
    wind: 'Worked out from the direction each beach faces: with the wind coming off the land, the sand is usually calmer. Offshore wind can push inflatables out to sea, so leave those at home.',
    dogs: 'From Cornwall Council’s dog rules. The rest are only restricted for part of the day, usually 10am to 6pm. Private beaches can set their own rules.',
  }[lens];

  return (
    <section aria-labelledby="sunmap-h" className="relative isolate overflow-hidden text-white transition-colors duration-300" style={{ ...palette(t), background: 'var(--deep)' }}>
      <div className="mx-auto grid max-w-7xl gap-x-4 px-4 pt-14 sm:px-6 lg:grid-cols-[minmax(0,400px)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:px-8 lg:pt-20">
        <div className="relative z-10">
          <h2 id="sunmap-h" className="text-[2.6rem] !text-white sm:text-6xl">Which beach, <br className="hidden lg:block" />right now?</h2>
          <p className="mt-4 max-w-[46ch] text-[17px] leading-relaxed text-white/85">Every dot is one of Cornwall’s {rows.length} named beaches. Move the sun, turn the wind or bring the dog, and see which ones suit.</p>
          <div role="group" aria-label="What matters today" className="mt-7 flex gap-2 lg:flex-col lg:items-start">
            {LENSES.map(([k, l, i, short]) => (
              <button key={k} type="button" aria-pressed={lens === k} onClick={() => { setLens(k); setPlaying(false); setActive(null); }} className={`inline-flex h-12 items-center gap-2.5 rounded-full px-5 text-[16px] font-semibold transition ${lens === k ? 'bg-white text-atlantic-950' : 'bg-white/12 text-white hover:bg-white/22'}`}>
                <Icon name={i} /> <span className="sm:hidden">{short}</span><span className="hidden sm:inline">{l}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="relative z-10 order-3 lg:order-none lg:col-start-1 lg:pb-14">
          <div className="mt-5 min-h-[196px] lg:mt-8">
            <p className="font-[family-name:var(--font-display)] text-[1.7rem] leading-tight" aria-live={playing ? 'off' : 'polite'}>{headline}</p>
            {lens === 'sun' ? (
              <>
                <div className="mt-4 flex items-center gap-3">
                  <button type="button" onClick={() => { if (playing) moved.current = true; setPlaying(!playing); }} aria-label={playing ? 'Pause' : 'Play the day from sunrise to sunset'} className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-sun-500 text-atlantic-950 hover:bg-sun-300"><Icon name={playing ? 'pause' : 'play'} /></button>
                  <input id="sun-time" type="range" className="slider" min={rise} max={set} value={m} onChange={(e) => { moved.current = true; setPlaying(false); setMin(+e.target.value); }} aria-label="Time of day" aria-valuetext={clock(at(date, m))} style={{ '--thumb': '#f7b32b', '--track': 'linear-gradient(90deg,#e58a4e,#ffd98a 22%,#8fdcd2 50%,#ffd98a 78%,#e0693d)' }} />
                </div>
                <div className="mt-1 flex justify-between pl-[60px] text-[14px] text-white/80 tabular-nums"><span>Sunrise {clock(at(date, rise))}</span><span>Sunset {clock(at(date, set))}</span></div>
                <label htmlFor="sun-date" className="mt-3 flex items-center gap-3 text-[15px] text-white/85">
                  On
                  <input id="sun-date" type="date" value={date} onChange={(e) => e.target.value && setDate(e.target.value)} className="h-11 rounded-full border border-white/35 bg-transparent px-4 text-[16px] text-white [color-scheme:dark]" />
                </label>
              </>
            ) : lens === 'wind' ? (
              <div className="mt-4">
                <p className="mb-2 text-[15px] text-white/85">{live ? `Right now it’s blowing ${live.mph} mph from the ${compassName(live.from)}. Try another direction:` : 'Wind coming from the…'}</p>
                <div role="radiogroup" aria-label="Wind direction" className="grid max-w-[380px] grid-cols-4 gap-2">
                  {COMPASS.map((c, i) => (
                    <button key={c} type="button" role="radio" aria-checked={wind === i * 45} onClick={() => setWind(i * 45)} className={`h-11 rounded-xl text-[15px] font-semibold ${wind === i * 45 ? 'bg-seaglass-300 text-atlantic-950' : 'bg-white/12 hover:bg-white/22'}`}>{c.split('-').map((x) => x[0].toUpperCase() + (c.includes('-') ? '' : x.slice(1))).join('')}</button>
                  ))}
                </div>
                {live ? <p className="mt-3 text-[14px] text-white/80"><MetCredit className="text-inherit hover:text-white" />, <a href="https://creativecommons.org/licenses/by/4.0/" rel="license noopener" target="_blank" className="text-inherit hover:text-white">CC BY 4.0</a>. Averaged across Cornwall.</p> : <p className="mt-3 text-[14px] text-white/80">Check today’s on the <a href="https://www.metoffice.gov.uk/weather/forecast/gbumumz5g" rel="noopener" target="_blank" className="text-inherit hover:text-white">Met Office forecast</a>.</p>}
              </div>
            ) : (
              <div className="mt-4">
                <input id="dog-month" type="range" className="slider" min={1} max={12} value={month} onChange={(e) => setMonth(+e.target.value)} aria-label="Month" aria-valuetext={MONTHS[month - 1]} style={{ '--thumb': '#12a196', '--track': 'linear-gradient(90deg,#8fdcd2 32%,#f3b394 38%,#f3b394 48%,#e0693d 54%,#e0693d 65%,#f3b394 71%,#8fdcd2 80%)' }} />
                <div className="mt-1 flex justify-between text-[14px] text-white/80"><span>January</span><span>December</span></div>
              </div>
            )}
          </div>
          <p className="mt-5 max-w-[52ch] text-[14px] leading-relaxed text-white/75">{why}</p>
        </div>

        <div ref={wrap} className="relative order-2 mx-auto mt-10 w-full max-w-[900px] touch-pan-y lg:order-none lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:-mr-20 lg:w-[calc(100%+80px)] lg:max-w-none" onPointerMove={(e) => e.pointerType === 'mouse' && nearest(e)} onPointerDown={nearest} onPointerLeave={(e) => e.pointerType === 'mouse' && setActive(null)}>
          <svg viewBox={`0 0 ${W} ${H}`} className="cmap" role="img" aria-label={`Map of Cornwall. ${headline}.`}>
            <defs>
              <clipPath id="windbox"><rect x="0" y="-60" width="1700" height="1240" /></clipPath>
              <radialGradient id="glow"><stop offset="0" stopColor="#ffd98a" stopOpacity=".85" /><stop offset=".25" stopColor="#f7b32b" stopOpacity=".42" /><stop offset="1" stopColor="#f7b32b" stopOpacity="0" /></radialGradient>
            </defs>
            <CoastBase labels={labels}>
              {lens === 'sun' ? (
                <g style={{ opacity: Math.max(0.25, Math.min(1, (sun.alt + 1) / 4)) }}>
                  <circle cx={sx} cy={sy} r={620 - t * 160} fill="url(#glow)" />
                  <circle cx={sx} cy={sy} r="40" fill="#ffe7b0" />
                  <circle cx={sx} cy={sy} r="31" fill="#f7b32b" />
                </g>
              ) : null}
              {lens === 'wind' ? (
                <g clipPath="url(#windbox)"><g className="wind-lines" transform={`rotate(${wind + 180} 600 560)`} fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeDasharray="70 250" strokeOpacity=".55">
                  {Array.from({ length: 15 }, (_, i) => { const x = -160 + i * 110; return <path key={i} strokeDashoffset={(i * 97) % 320} d={`M${x} 1400C${x + 26} 1100 ${x - 26} 800 ${x} 500S${x + 26} -100 ${x} -400`} />; })}
                </g></g>
              ) : null}
            </CoastBase>
            <g>
              {rows.map((r, i) => {
                if (lit[i]) return null;
                return <circle key={r.s} cx={r.x} cy={r.y} r={lens === 'dogs' ? 6.5 : 4.5} fill={lens === 'dogs' ? '#e0693d' : '#5c7286'} stroke="#fff" strokeWidth="1.5" />;
              })}
              {rows.map((r, i) => {
                if (!lit[i]) return null;
                const c = lens === 'sun' ? '#f7b32b' : '#12a196';
                const a = lens === 'sun' ? rad : (r.f * Math.PI) / 180;
                return (
                  <g key={r.s}>
                    {lens !== 'dogs' ? <line x1={r.x} y1={r.y} x2={r.x + 30 * Math.sin(a)} y2={r.y - 30 * Math.cos(a)} stroke={lens === 'sun' ? '#ffd98a' : '#8fdcd2'} strokeWidth="3" strokeLinecap="round" strokeOpacity=".8" /> : null}
                    <circle cx={r.x} cy={r.y} r="8.5" fill={c} stroke="#fff" strokeWidth="2.5" />
                  </g>
                );
              })}
              {active ? <circle cx={active.x} cy={active.y} r="17" fill="none" stroke="#fff" strokeWidth="4" /> : null}
              {active ? <circle cx={active.x} cy={active.y} r="13" fill="none" stroke="#0b1d2e" strokeWidth="3" /> : null}
            </g>
          </svg>
          {active ? (
            <div data-card className="absolute z-20 w-[240px] rounded-2xl bg-white p-4 text-atlantic-950 shadow-2xl" style={{ left: `clamp(0px, calc(${(active.x / W) * 100}% - ${active.x > W * 0.62 ? 260 : active.x < W * 0.3 ? -22 : 120}px), calc(100% - 240px))`, top: `calc(${(active.y / H) * 100}% ${active.y > H * 0.55 ? '- 26px' : '+ 24px'})`, transform: active.y > H * 0.55 ? 'translateY(-100%)' : 'none' }}>
              <Link href={`/beaches/${active.s}/`} className="font-[family-name:var(--font-display)] text-xl leading-tight text-atlantic-950">{active.n}</Link>
              <p className="mt-1 text-[14px] text-atlantic-950/70">Near {active.t}{active.f != null ? `, faces ${compassName(active.f)}` : ''}</p>
              <p className="mt-1 text-[14px] text-atlantic-950/70">{active.dog ? `${active.dog.type === 'leads' ? 'Dogs on leads' : 'No dogs'} ${niceDate(`2027-${active.dog.from}`, { day: 'numeric', month: 'short' })} to ${niceDate(`2027-${active.dog.to}`, { day: 'numeric', month: 'short' })}${hours(active.dog)}` : 'No Council dog restriction'}</p>
            </div>
          ) : null}
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-8 pb-16 sm:px-6 lg:px-8 lg:pb-20">
        <p className="mb-4 text-[17px] font-medium">{picks.length ? { sun: `In the sun at ${clock(at(date, m))} on ${dayOf}`, wind: `Sheltered from a ${compassName(wind)} wind`, dogs: `Dogs welcome all day in ${MONTHS[month - 1]}` }[lens] : 'The sun is too low for any beach to face it. Slide towards the middle of the day.'}</p>
        <ul className="scroller -mx-4 gap-4 px-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:px-0 lg:grid-cols-4">
          {picks.map((r) => (
            <li key={r.s} className="relative w-[74vw] sm:w-auto">
              <Link href={`/beaches/${r.s}/`} className="group block text-white no-underline hover:text-white">
                <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl bg-atlantic-900">
                  <Image src={r.img} alt={r.n} fill sizes="(min-width: 1024px) 340px, 74vw" className="object-cover transition duration-700 group-hover:scale-105" />
                </span>
                <span className="mt-1.5 block truncate text-[12px] text-white/70">Photo: {r.by}</span>
                <span className="mt-1 block font-[family-name:var(--font-display)] text-xl leading-tight group-hover:underline">{r.n}</span>
                <span className="block text-[15px] text-white/80">Near {r.t}{r.f != null ? `, faces ${compassName(r.f)}` : ''}</span>
              </Link>
              <SaveButton k="b" s={r.s} name={r.n} className="absolute top-3 right-3" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
