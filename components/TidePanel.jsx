'use client';
import { useEffect, useMemo, useState } from 'react';
import { at, clock, todayISO, niceDate, addDays, sunTimes } from '../lib/sun';

const W = 720, H = 200, PAD = 34;
const WORD = { big: 'A big tide: it goes out further and comes in higher than usual.', small: 'A small tide: less difference between high and low than usual.', middling: 'A middling tide.' };
const midnight = (iso) => { const g = at(iso, 0); return clock(g).startsWith('1.') ? g - 3600e3 : g; }; // local midnight, summer or winter

// Tide times and the day's curve for one beach. The maths loads only on pages that show it.
export default function TidePanel({ name, spot, lat, lng }) {
  const [T, setT] = useState(null);
  const [date, setDate] = useState('');
  const [now, setNow] = useState(0);
  useEffect(() => {
    setDate(todayISO());
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 60000);
    import('../lib/tides').then(setT, () => {});
    return () => clearInterval(id);
  }, []);
  const day = useMemo(() => {
    if (!T || !date) return null;
    const a = midnight(date), b = midnight(addDays(date, 1));
    const wide = T.tides(spot, a - 9 * 3600e3, b + 9 * 3600e3);
    const list = wide.filter((e) => e.ms >= a && e.ms < b);
    const pts = [];
    for (let t = a; t <= b; t += 15 * 60000) pts.push([t, T.heightAt(wide, t)]);
    const good = pts.filter((p) => p[1] != null), top = Math.max(...good.map((p) => p[1]), ...list.map((e) => e.m));
    return { a, b, wide, list, pts: good, top: Math.max(5, top), size: T.tideSize(spot, list), sun: sunTimes(date, lat, lng) };
  }, [T, date, spot, lat, lng]);
  const x = (t) => ((t - day.a) / (day.b - day.a)) * W;
  const y = (m) => H - PAD + 10 - (m / day.top) * (H - PAD * 1.6);
  const today = day && now >= day.a && now < day.b;
  const next = today ? day.wide.find((e) => e.ms > now) : null;
  const h = today ? T.heightAt(day.wide, now) : null;
  const time = (e) => clock(T.round5(e.ms));
  const lows = day?.list.filter((e) => !e.high) || [];
  const light = day ? lows.filter((e) => e.ms > at(date, day.sun.rise) && e.ms < at(date, day.sun.set)) : [];
  return (
    <section className="mt-14" aria-labelledby="tide-h">
      <h2 id="tide-h" className="scroll-mt-24 text-3xl sm:text-4xl">When’s the tide out?</h2>
      <div className="mt-5 min-h-[420px] overflow-hidden rounded-[2rem] bg-seaglass-100 p-5 sm:min-h-[430px] sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <p className="max-w-[34ch] font-[family-name:var(--font-display)] text-[1.45rem] leading-snug" aria-live="polite">
            {!day ? 'Working out the tides…' : next ? `The tide is ${next.high ? 'coming in' : 'going out'}. ${next.high ? 'High' : 'Low'} tide is about ${time(next)}${next.ms >= day.b ? ' tomorrow' : ''}.` : light.length ? `Low tide in daylight is about ${light.map(time).join(' and ')}.` : 'There’s no low tide in daylight on this day.'}
          </p>
          <label htmlFor="tide-date" className="flex items-center gap-3 text-[15px]">On <input id="tide-date" type="date" value={date} onChange={(e) => e.target.value && setDate(e.target.value)} className="h-11 rounded-full border border-atlantic-950/25 bg-white px-4 text-[16px]" /></label>
        </div>
        {day ? (
          <>
            <svg viewBox={`0 0 ${W} ${H}`} className="mt-5 block w-full overflow-visible" role="img" aria-label={`Tides on ${niceDate(date, { day: 'numeric', month: 'long' })}: ${day.list.map((e) => `${e.high ? 'high' : 'low'} about ${time(e)}`).join(', ')}`}>
              <rect x={x(at(date, day.sun.rise))} y="0" width={x(at(date, day.sun.set)) - x(at(date, day.sun.rise))} height={H} rx="14" fill="#fff" />
              <path d={`M0 ${H}L${day.pts.map((p) => `${x(p[0]).toFixed(1)} ${y(p[1]).toFixed(1)}`).join('L')}L${W} ${H}Z`} fill="#12a196" fillOpacity=".85" />
              {today && h != null ? <g><line x1={x(now)} x2={x(now)} y1="0" y2={H} stroke="#0b1d2e" strokeWidth="2" strokeDasharray="3 5" /><circle cx={x(now)} cy={y(h)} r="10" fill="#0b1d2e" stroke="#fff" strokeWidth="4" /></g> : null}
              {day.list.map((e) => <circle key={e.ms} cx={x(e.ms)} cy={y(e.m)} r="6" fill="#fff" stroke="#0b1d2e" strokeWidth="2.5" />)}
            </svg>
            <div className="mt-1 flex justify-between text-[13px] text-atlantic-950/70" aria-hidden="true"><span>Midnight</span><span>6am</span><span>Noon</span><span>6pm</span><span>Midnight</span></div>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4">
              {day.list.map((e) => (
                <li key={e.ms} className="border-t border-atlantic-950/20 pt-2">
                  <span className="block text-[15px] text-atlantic-950/75">{e.high ? 'High' : 'Low'} tide</span>
                  <span className="block font-[family-name:var(--font-display)] text-[1.6rem] leading-tight tabular-nums">{time(e)}</span>
                  <span className="block text-[14px] text-atlantic-950/70 tabular-nums">about {e.m.toFixed(1)} m</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[15px] leading-relaxed text-atlantic-950/80">{WORD[day.size]} The white band is daylight. There’s usually most sand at {name} in the two hours either side of low tide.</p>
          </>
        ) : null}
        <p className="mt-3 text-[14px] leading-relaxed text-atlantic-950/70">Predictions, not measurements: wind and air pressure can shift the real tide by a quarter of an hour or more, and raise it. Don’t use them for navigation or for walks where you could be cut off. Check <a href="https://easytide.admiralty.co.uk/" rel="noopener" target="_blank" className="text-inherit">EasyTide</a> and local signs first.</p>
      </div>
    </section>
  );
}
