'use client';
import Link from 'next/link';
import Icon from './Icons';
import { useWeather, forecastFor, SKY } from '../lib/useWeather';
import { niceDate, compassName, sheltered, todayISO } from '../lib/sun';

export const MetCredit = ({ className = '' }) => <a href="https://www.met.no/en" rel="noopener" target="_blank" className={className}>Data from MET Norway</a>;

// Seven days of weather for a place. Shows nothing when the forecast is unavailable.
export default function Forecast({ lat, lng, bearing = null, name, town }) {
  const f = forecastFor(useWeather(), lat, lng);
  if (!f?.days.length) return null;
  const today = todayISO();
  const days = f.days.filter((d) => d.d >= today).slice(0, 7);
  const calm = bearing == null ? [] : days.filter((d) => sheltered(bearing, d.from) && d.rain < 1);
  const dry = days.filter((d) => d.rain < 1), wet = days.length - dry.length;
  const list = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`);
  return (
    <section className="mt-14" aria-labelledby="wx-h">
      <h2 id="wx-h" className="text-3xl sm:text-4xl">The week’s weather</h2>
      {bearing != null ? <p className="mt-3 max-w-[60ch] text-[17px] leading-relaxed text-atlantic-950/80">{calm.length ? `${name} should have the wind behind it, and little rain, on ${calm.map((d) => niceDate(d.d, { weekday: 'long' })).join(', ')}.` : `The wind isn’t coming off the land at ${name} on a dry day this week, so expect a breeze on the sand.`}</p> : null}
      {town ? (
        <p className="mt-3 max-w-[60ch] text-[17px] leading-relaxed text-atlantic-950/80">
          {!wet ? 'It looks mostly dry all week.' : dry.length ? `The driest ${dry.length === 1 ? 'day looks' : 'days look'} like ${list(dry.map((d) => (d.d === today ? 'today' : niceDate(d.d, { weekday: 'long' }))))}.` : 'There’s some rain about every day this week.'}
          {wet ? <> If you get caught out, <Link href={`/raining/#${town}`}>see what’s indoors near {name}</Link>.</> : null}
        </p>
      ) : null}
      <ul className="scroller -mx-4 mt-6 gap-2 px-4 sm:mx-0 sm:grid sm:grid-cols-7 sm:px-0">
        {days.map((d) => (
          <li key={d.d} className={`w-[104px] rounded-2xl p-3 sm:w-auto ${calm.includes(d) ? 'bg-seaglass-100' : 'bg-sand-100'}`}>
            <span className="block text-[14px] font-medium">{d.d === today ? 'Today' : niceDate(d.d, { weekday: 'short', day: 'numeric' })}</span>
            <Icon name={`sky_${d.k}`} className="my-2 h-9 w-9" />
            <span className="block font-[family-name:var(--font-display)] text-2xl leading-none">{d.hi}°</span>
            <span className="mt-1 block text-[13px] leading-snug text-atlantic-950/75">{SKY[d.k]}</span>
            <span className="mt-1.5 flex items-center gap-1 text-[13px] text-atlantic-950/75"><svg viewBox="0 0 20 20" className="h-3.5 w-3.5 shrink-0" style={{ transform: `rotate(${d.from + 180}deg)` }} aria-hidden="true"><path d="M10 2v16M10 2 5 8M10 2l5 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>{d.mph} mph<span className="sr-only"> from the {compassName(d.from)}</span></span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[13px] text-atlantic-950/65">Forecast for {f.place}, midday wind and daytime high. <MetCredit className="text-inherit" />, <a href="https://creativecommons.org/licenses/by/4.0/" rel="license noopener" target="_blank" className="text-inherit">CC BY 4.0</a>.</p>
    </section>
  );
}
