'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import CoastBase from '../../components/CoastBase';
import WeekStarter, { Toggle } from '../../components/WeekStarter';
import Icon from '../../components/Icons';
import { usePlaces, hrefOf } from '../../lib/usePlaces';
import { useWeek, setWeek, addItem, moveItem, removeItem, toast, encodeWeek, decodeWeek } from '../../lib/week';
import { addDays, niceDate, sunTimes, clock, at } from '../../lib/sun';
import { inForce, hours } from '../../lib/dogs';
import { closedOn } from '../../lib/draft';
import { haversine } from '../../lib/geo';
import { useDrive } from '../../lib/drive';
import { mins } from '../../lib/minutes';
import { useWeather, forecastFor, SKY } from '../../lib/useWeather';
import { MetCredit } from '../../components/Forecast';
import { project } from '../../lib/projection';

const DAYS = [1, 2, 3, 4, 5, 6, 7];
const ICON = { b: 'beach', t: 'things', f: 'food' };

// Things worth knowing about this place on this date.
function notes(p, iso, week) {
  const out = [];
  if (p.no) out.push('You can’t get down to the sand here');
  if (p.care) out.push('Read the safety notes before you go');
  if (week.dog && p.k === 'b' && p.dog && (!iso || inForce(p.dog, iso.slice(5)))) out.push(p.dog.type === 'leads' ? `Dogs on leads${hours(p.dog)}${iso ? '' : ' in season'}` : `No dogs${hours(p.dog)}${iso ? '' : ' in season'}`);
  if (closedOn(p, iso)) out.push(`Listed as closed on ${niceDate(iso, { weekday: 'long' })}s`);
  return out;
}

function Card({ p, d, iso, week, drag, fixed }) {
  const warn = notes(p, iso, week);
  const label = (n) => (n === 0 ? 'Shortlist' : week.start ? niceDate(addDays(week.start, n - 1), { weekday: 'short', day: 'numeric' }) : `Day ${n}`);
  return (
    <li draggable={!fixed} onDragStart={(e) => { e.dataTransfer.setData('text/plain', `${p.k}/${p.s}`); e.dataTransfer.effectAllowed = 'move'; drag(true); }} onDragEnd={() => drag(false)} className="relative overflow-hidden rounded-2xl bg-white text-atlantic-950 lg:cursor-grab">
      {p.img ? (
        <>
          <div className="relative aspect-[16/9] bg-sand-100"><Image src={p.img} alt="" fill sizes="(min-width: 1280px) 190px, (min-width: 640px) 50vw, 100vw" className="object-cover" draggable={false} /></div>
          <p className="truncate px-3 pt-1 text-[11px] text-atlantic-950/60">Photo: {p.by}</p>
        </>
      ) : null}
      <div className="px-3 pt-2 pb-3">
        <p className="flex items-center gap-1.5 text-[13px] text-atlantic-950/65"><Icon name={ICON[p.k]} className="h-4 w-4 shrink-0 text-seaglass-600" /><span className="truncate">{p.c}{p.t ? `, ${p.t}` : ''}</span></p>
        <Link href={hrefOf(p)} draggable={false} className="mt-1 block font-[family-name:var(--font-display)] text-[1.15rem] leading-tight text-atlantic-950 no-underline hover:underline">{p.n}</Link>
        {p.allow ? <p className="mt-1 text-[13px] text-atlantic-950/65">Allow {p.allow[0].toLowerCase() + p.allow.slice(1)}</p> : null}
        {warn.map((w) => <p key={w} className="mt-2 rounded-lg bg-coral-100 px-2.5 py-1.5 text-[13px] leading-snug font-medium text-coral-700">{w}</p>)}
        {fixed ? null : <div className="no-print mt-2 flex items-center gap-1">
          <select id={`move-${p.k}-${p.s}`} aria-label={`Move ${p.n}`} value={d} onChange={(e) => moveItem(p.k, p.s, +e.target.value)} className="h-10 min-w-0 flex-1 rounded-full bg-sand-100 px-2.5 text-[14px]">
            {[...DAYS, 0].map((n) => <option key={n} value={n}>{label(n)}</option>)}
          </select>
          <button type="button" onClick={() => { removeItem(p.k, p.s); toast({ k: p.k, s: p.s, name: p.n, removed: true, d }); }} aria-label={`Remove ${p.n}`} className="grid h-10 w-10 shrink-0 place-items-center rounded-full hover:bg-coral-100"><Icon name="close" className="h-4 w-4" /></button>
        </div>}
      </div>
    </li>
  );
}

const ASKS = [['b', 'Beach', (p) => p.k === 'b'], ['t', 'Day out', (p) => p.k === 't'], ['f', 'Food', (p) => p.k === 'f'], ['r', 'If it rains', (p) => p.k === 't' && p.rain]];

function Suggest({ d, iso, from, places, week, size }) {
  const [ask, setAsk] = useState(null);
  const drive = useDrive(ask ? [from?.i] : [], size);
  const taken = new Set(week.items.map((i) => i.k + i.s));
  const test = ASKS.find(([k]) => k === ask)?.[2];
  const list = !test || !from ? [] : places
    .filter((p) => test(p) && !p.no && !p.care && !taken.has(p.k + p.s) && !closedOn(p, iso) && !(week.dog && ((p.k === 'b' && p.dog && inForce(p.dog, (iso || '2000-07-15').slice(5))) || (p.k === 'f' && !p.dogOk))) && (p.k !== 'f' || p.rate >= 4.3))
    .map((p) => { const m = drive(from.i, p.i); return { p, m, by: m ?? 5 + haversine(from, p) * 1.8 }; }).sort((a, b) => a.by - b.by).slice(0, 4);
  return (
    <div className="no-print">
      <p className="mb-1.5 text-[14px] text-atlantic-950/70">Add something near {from.n}</p>
      <div className="flex flex-wrap gap-1.5">
        {ASKS.map(([k, l]) => <button key={k} type="button" aria-expanded={ask === k} onClick={() => setAsk(ask === k ? null : k)} className={`h-10 rounded-full px-3.5 text-[14px] font-medium ${ask === k ? 'bg-atlantic-950 text-white' : 'bg-white hover:bg-seaglass-100'}`}>{l}</button>)}
      </div>
      {ask ? (
        <ul className="mt-2 overflow-hidden rounded-2xl bg-white">
          {list.map(({ p, m }) => (
            <li key={p.s}>
              <button type="button" onClick={() => { addItem(p.k, p.s, d); setAsk(null); }} className="flex w-full items-center gap-2 px-3 py-2.5 text-left hover:bg-seaglass-100">
                <span className="min-w-0 flex-1"><span className="block text-[15px] leading-tight font-medium">{p.n}</span><span className="text-[13px] text-atlantic-950/65">{m == null ? p.c : `${mins(m)} by car`}{p.rate ? `, ★ ${p.rate.toFixed(1)}` : ''}</span></span>
                <Icon name="plus" className="h-4 w-4 shrink-0" />
              </button>
            </li>
          ))}
          {!list.length ? <li className="px-3 py-3 text-[14px]">Nothing nearby fits.</li> : null}
        </ul>
      ) : null}
    </div>
  );
}

export default function WeekPlanner({ towns, labels }) {
  const mine = useWeek();
  const { list: places, error } = usePlaces();
  const [shared, setShared] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [over, setOver] = useState(null);
  const [redraft, setRedraft] = useState(false);

  // A shared link opens as a read-first copy; it never overwrites a plan you already have.
  useEffect(() => {
    const read = () => { const w = decodeWeek(window.location.hash); if (w?.items.length) setShared(w); };
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, []);
  const week = shared || mine;
  const by = useMemo(() => new Map((places || []).map((p) => [`${p.k}/${p.s}`, p])), [places]);
  const base = by.get(`w/${week.base}`);
  const items = week.items.map((i) => ({ ...i, p: by.get(`${i.k}/${i.s}`) })).filter((i) => i.p);
  const on = (d) => items.filter((i) => i.d === d);
  const planned = items.filter((i) => i.d > 0);
  const empty = !week.items.length;
  const size = useMemo(() => (places || []).filter((p) => p.i != null).length, [places]);
  const drive = useDrive([base?.i, ...planned.map((i) => i.p.i)], size);
  const weather = useWeather();
  const [T, setT] = useState(null);
  const tidal = !!week.start && planned.some((i) => i.p.k === 'b');
  useEffect(() => { if (tidal && !T) import('../../lib/tides').then(setT, () => {}); }, [tidal, T]);
  // Low tides in daylight at the day's first beach.
  const lows = (beach, iso) => {
    if (!T || !beach || !iso) return null;
    const { rise, set } = sunTimes(iso, beach.lat, beach.lng);
    return T.tides(T.tideSpot(beach.lat, beach.lng), at(iso, rise), at(iso, set)).filter((e) => !e.high).map((e) => clock(T.round5(e.ms)));
  };
  const keep = () => { const before = mine; setWeek(shared); setShared(null); window.history.replaceState(null, '', window.location.pathname); toast({ text: 'Saved as your week', undo: before.items.length ? () => setWeek(before) : undefined }); };
  const share = async () => {
    const url = `${window.location.origin}/my-week/${encodeWeek(week)}`;
    try {
      if (navigator.share && matchMedia('(pointer: coarse)').matches) await navigator.share({ title: 'Our week in Cornwall', url });
      else { await navigator.clipboard.writeText(url); toast({ text: 'Link copied. Anyone who opens it sees this plan.' }); }
    } catch (e) { if (e.name !== 'AbortError') toast({ text: 'Couldn’t copy the link in this browser.' }); }
  };
  const drop = (d) => ({
    onDragOver: (e) => { e.preventDefault(); if (over !== d) setOver(d); },
    onDragLeave: (e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOver(null); },
    onDrop: (e) => { e.preventDefault(); setOver(null); setDragging(false); const [k, s] = e.dataTransfer.getData('text/plain').split('/'); if (by.has(`${k}/${s}`)) moveItem(k, s, d); },
  });

  const pins = planned.map((i) => { const [x, y] = project(i.p.lat, i.p.lng); return { ...i, x, y }; });
  const home = base ? project(base.lat, base.lng) : null;
  // Zoom the map to where the week actually happens.
  const all = [...pins.map((p) => [p.x, p.y]), ...(home ? [home] : [])];
  let view = [60, 60, 1080];
  if (planned.length && all.length) {
    const xs = all.map((q) => q[0]), ys = all.map((q) => q[1]);
    const size = Math.min(1080, Math.max(200, (Math.max(...xs) - Math.min(...xs)) * 1.35, (Math.max(...ys) - Math.min(...ys)) * 1.35));
    view = [(Math.max(...xs) + Math.min(...xs) - size) / 2, (Math.max(...ys) + Math.min(...ys) - size) / 2, size];
  }
  const z = view[2] / 1080;
  const range = week.start ? `${niceDate(week.start, { day: 'numeric', month: 'long' })} to ${niceDate(addDays(week.start, 6), { day: 'numeric', month: 'long', year: 'numeric' })}` : null;

  return (
    <>
      <section data-hero className="print-plain relative isolate overflow-hidden bg-atlantic-800 pt-[var(--head)] text-white" style={{ '--shallow': '#12a196', '--land': '#f3ede2', '--devon': '#3f6079' }}>
        <div className="mx-auto grid max-w-7xl gap-8 px-4 pt-10 pb-12 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:px-8 lg:pt-14">
          <div className="relative z-10">
            <h1 className="text-[2.9rem] !text-white sm:text-7xl">{shared ? 'A week someone shared' : empty ? 'Seven days, yours to fill' : 'Your week in Cornwall'}</h1>
            {empty ? (
              <>
                <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-white/85">Tell us where you’re staying and we’ll sketch out seven days nearby. Or start from scratch: tap the plus on any beach, day out or place to eat.</p>
                <div className="mt-8 rounded-3xl bg-sand-50 p-5 text-atlantic-950 sm:p-7"><WeekStarter towns={towns} onDone={() => {}} /></div>
              </>
            ) : (
              <>
                <p className="mt-4 text-xl text-white/85">{range || 'Pick your first day to check dog rules and closing days'}{base ? `, staying near ${base.n}` : ''}</p>
                {shared ? (
                  <button type="button" onClick={keep} className="mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 font-semibold text-atlantic-950 hover:bg-seaglass-300"><Icon name="check" /> Make this my week</button>
                ) : (
                  <div className="no-print mt-7 grid gap-3 text-atlantic-950">
                    <div className="flex flex-wrap gap-3">
                      <label htmlFor="week-start" className="sr-only">First day</label>
                      <input id="week-start" type="date" value={week.start} onChange={(e) => setWeek((w) => ({ ...w, start: e.target.value }))} className="h-12 rounded-full bg-white px-5 text-[16px]" />
                      <label htmlFor="week-base" className="sr-only">Staying in or near</label>
                      <select id="week-base" value={week.base} onChange={(e) => setWeek((w) => ({ ...w, base: e.target.value }))} className="h-12 max-w-[210px] rounded-full bg-white px-5 text-[16px]"><option value="">Where are you staying?</option>{towns.map((t) => <option key={t.slug} value={t.slug}>{t.name}</option>)}</select>
                      <Toggle id="week-dog" on={week.dog} set={(dog) => setWeek((w) => ({ ...w, dog }))} icon="dog">With a dog</Toggle>
                    </div>
                    <div className="flex flex-wrap gap-x-5 text-[16px] font-semibold text-white">
                      {[['share', 'Share', share], ['print', 'Print', () => window.print()], ['spark', 'Draft again', () => setRedraft((x) => !x)], ['close', 'Clear', () => { const before = mine; setWeek((w) => ({ ...w, items: [] })); toast({ text: 'Week cleared', undo: () => setWeek(before) }); }]].map(([i, l, f]) => (
                        <button key={l} type="button" onClick={f} className="inline-flex h-11 items-center gap-2 hover:text-seaglass-300"><Icon name={i} /> {l}</button>
                      ))}
                    </div>
                    {redraft ? <div className="rounded-3xl bg-sand-50 p-5 sm:p-7"><WeekStarter towns={towns} onDone={() => setRedraft(false)} /></div> : null}
                  </div>
                )}
              </>
            )}
          </div>
          <svg viewBox={`${view[0]} ${view[1]} ${view[2]} ${view[2]}`} style={planned.length ? { overflow: 'hidden' } : undefined} className="cmap mx-auto max-w-[640px] rounded-[2rem] lg:max-w-none" role="img" aria-label={`Map of Cornwall with ${planned.length} planned stops`}>
            <CoastBase labels={planned.length ? [] : labels} />
            {DAYS.map((d) => {
              const pts = pins.filter((p) => p.d === d);
              if (!pts.length) return null;
              const line = [...(home ? [home] : []), ...pts.map((p) => [p.x, p.y])];
              return <polyline key={d} points={line.map((q) => q.map((n) => n.toFixed(1)).join(',')).join(' ')} fill="none" stroke="#0b7a72" strokeWidth={6 * z} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={`${z} ${13 * z}`} />;
            })}
            {home ? <g><circle cx={home[0]} cy={home[1]} r={17 * z} fill="#f7b32b" stroke="#fff" strokeWidth={5 * z} /></g> : null}
            {DAYS.map((d) => pins.filter((p) => p.d === d).slice(0, 1).map((p) => (
              <g key={d}>
                <circle cx={p.x} cy={p.y} r={29 * z} fill="#0b1d2e" stroke="#fff" strokeWidth={4 * z} />
                <text x={p.x} y={p.y + 11 * z} textAnchor="middle" style={{ fill: '#fff', fontSize: 32 * z, fontFamily: 'var(--font-sans)', fontWeight: 600 }}>{d}</text>
              </g>
            )))}
            {home ? <text x={home[0]} y={home[1] + 66 * z} textAnchor="middle" style={{ fill: '#0b1d2e', fontSize: 38 * z, fontWeight: 600, paintOrder: 'stroke', stroke: '#f3ede2', strokeWidth: 9 * z }}>{base.n}</text> : null}
          </svg>
        </div>
      </section>

      {empty ? null : (
        <section aria-label="Your seven days" className="print-plain bg-sand-100 py-10">
          {!places ? <p className="py-16 text-center text-lg text-atlantic-950/70">{error ? 'Your plan is safe, but the place details didn’t load. Check your connection and refresh.' : 'Opening your week…'}</p> : (
            <div className="mx-auto max-w-[1700px] px-4 sm:px-6">
              <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 min-[85rem]:grid-cols-7 min-[85rem]:gap-3">
                {DAYS.map((d) => {
                  const iso = week.start ? addDays(week.start, d - 1) : null;
                  const list = on(d);
                  const stops = [...(base ? [base] : []), ...list.map((i) => i.p), ...(base ? [base] : [])];
                  const legs = list.length ? stops.slice(1).map((p, i) => drive(stops[i].i, p.i)) : [];
                  const road = legs.length && legs.every((m) => m != null) ? legs.reduce((a, b) => a + b, 0) : 0;
                  const beach = list.find((i) => i.p.k === 'b')?.p;
                  const low = lows(beach, iso);
                  const wx = iso ? forecastFor(weather, (beach || base || { lat: 50.3 }).lat, (beach || base || { lng: -5 }).lng)?.day(iso) : null;
                  const from = list.at(-1)?.p || base;
                  return (
                    <li key={d} {...(shared ? {} : drop(d))} className={`rounded-3xl p-3 transition ${over === d ? 'bg-seaglass-300' : dragging ? 'bg-sand-200' : 'bg-sand-200/60'}`}>
                      <div className="flex items-baseline justify-between px-1 pt-1">
                        <h2 className="text-[1.65rem] min-[85rem]:text-[1.2rem]">{iso ? niceDate(iso, { weekday: 'long' }) : `Day ${d}`}</h2>
                        {iso ? <span className="shrink-0 text-[14px] whitespace-nowrap text-atlantic-950/70">{niceDate(iso, { day: 'numeric', month: 'short' })}</span> : null}
                      </div>
                      <p className="mb-3 min-h-[20px] px-1 text-[13px] text-atlantic-950/70">{[road >= 4 ? `About ${mins(road)} driving` : '', iso ? `sunset ${clock(at(iso, sunTimes(iso).set))}` : ''].filter(Boolean).join(', ')}
                        {low ? <span className="block">{low.length ? `Low tide about ${low.join(' and ')}` : 'No low tide in daylight'}</span> : null}
                        {wx ? <span className="mt-1.5 flex items-center gap-2 text-[14px] text-atlantic-950"><Icon name={`sky_${wx.k}`} className="h-6 w-6" /> {SKY[wx.k]}, {wx.hi}°, wind {wx.mph} mph</span> : null}
                      </p>
                      <ul className="grid gap-3">{list.map((i) => <Card key={i.k + i.s} p={i.p} d={d} iso={iso} week={week} drag={setDragging} fixed={!!shared} />)}</ul>
                      {!list.length ? <p className="rounded-2xl border-2 border-dashed border-atlantic-950/20 px-4 py-8 text-center text-[15px] text-atlantic-950/70">A free day. Leave it open, or drop something here.</p> : null}
                      {!shared && from ? <div className="mt-4 px-1 pb-1"><Suggest d={d} iso={iso} from={from} places={places} week={week} size={size} /></div> : null}
                    </li>
                  );
                })}
              <li {...(shared ? {} : drop(0))} className={`rounded-3xl p-4 min-[85rem]:col-span-full min-[85rem]:p-6 ${over === 0 ? 'bg-seaglass-300' : 'bg-paper'}`}>
                <h2 className="text-3xl">Shortlist</h2>
                <p className="mt-1 text-[16px] text-atlantic-950/70">{on(0).length ? 'Maybes and wet-weather spares. Give each one a day when you’re ready.' : 'Places you add from around the site land here until you give them a day.'}</p>
                <ul className="mt-5 grid gap-3 min-[85rem]:grid-cols-5">{on(0).map((i) => <Card key={i.k + i.s} p={i.p} d={0} iso={null} week={week} drag={setDragging} fixed={!!shared} />)}</ul>
              </li>
              </ol>
              <p className="mt-6 text-[14px] text-atlantic-950/70">Drive times are estimates without traffic, so add a good bit in July and August. {tidal ? 'Tide times are predictions: check local signs before you rely on them. ' : ''}{weather ? <>Weather: <MetCredit className="text-inherit" />, <a href="https://creativecommons.org/licenses/by/4.0/" rel="license noopener" target="_blank" className="text-inherit">CC BY 4.0</a>.</> : null}</p>
            </div>
          )}
        </section>
      )}
    </>
  );
}
