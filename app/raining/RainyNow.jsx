'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Icon from '../../components/Icons';
import SaveButton from '../../components/SaveButton';
import { usePlaces, hrefOf } from '../../lib/usePlaces';
import { useDrive } from '../../lib/drive';
import { useWeather, forecastFor, SKY } from '../../lib/useWeather';
import { MetCredit } from '../../components/Forecast';
import { useWeek } from '../../lib/week';
import { openAt, hm } from '../../lib/hours';
import { mins } from '../../lib/minutes';
import { weekday } from '../../lib/draft';
import { todayISO, addDays } from '../../lib/sun';

const LONDON = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', hour: '2-digit', minute: '2-digit', hour12: false });
const minuteNow = () => { const [h, m] = LONDON.format(Date.now()).split(':'); return (+h % 24) * 60 + +m; };
const WHEN = [['now', 'Right now'], ['pm', 'This afternoon'], ['am2', 'Tomorrow morning'], ['pm2', 'Tomorrow afternoon']];

export default function RainyNow({ towns }) {
  const week = useWeek();
  const { list: places, error } = usePlaces();
  const [pick, setPick] = useState('');
  const [when, setWhen] = useState('now');
  const [clock, setClock] = useState(null);
  const [far, setFar] = useState(30);
  const [kids, setKids] = useState(false);
  const [geo, setGeo] = useState('');
  useEffect(() => { const f = () => setClock({ iso: todayISO(), min: minuteNow() }); f(); const id = setInterval(f, 60000); return () => clearInterval(id); }, []);
  // Town pages link here as /raining/#bude
  useEffect(() => { const h = window.location.hash.slice(1); if (towns.some((x) => x.slug === h)) setPick(h); }, [towns]);
  const base = pick || week.base || 'truro';
  const home = places?.find((p) => p.k === 'w' && p.s === base);
  const size = useMemo(() => (places || []).filter((p) => p.i != null).length, [places]);
  const drive = useDrive([home?.i], size);
  const wx = forecastFor(useWeather(), home?.lat ?? 50.3, home?.lng ?? -5);
  const t = !clock ? null : when === 'now' ? clock : { iso: when.endsWith('2') ? addDays(clock.iso, 1) : clock.iso, min: when.startsWith('am') ? 630 : 870 };

  const locate = () => {
    setGeo('busy');
    navigator.geolocation?.getCurrentPosition(({ coords: c }) => {
      const n = (places || []).filter((p) => p.k === 'w').map((p) => [Math.hypot(p.lat - c.latitude, (p.lng - c.longitude) * 0.64), p]).sort((a, b) => a[0] - b[0])[0];
      if (!n || n[0] > 0.3) { setGeo('far'); return; }
      setPick(n[1].s); setGeo('');
    }, () => setGeo('no'), { timeout: 8000 });
    if (!navigator.geolocation) setGeo('no');
  };
  const rank = (test) => (!home || !t ? [] : places.filter((p) => test(p)).map((p) => ({ p, m: drive(home.i, p.i), o: openAt(p.h, weekday(t.iso), t.min) })).filter((x) => x.m != null && x.m <= far).sort((a, b) => a.m - b.m));
  const dry = rank((p) => p.k === 't' && p.rain && (!kids || p.kid));
  const open = dry.filter((x) => x.o?.open && x.o.until - t.min >= 30);
  const later = dry.filter((x) => x.o && !x.o.open && x.o.next);
  const unknown = dry.filter((x) => !x.o);
  const cafes = rank((p) => p.k === 'f' && p.rate >= 4.4 && p.revs >= 60 && p.c !== 'Bar').filter((x) => x.o?.open && x.o.until - t.min >= 30).slice(0, 6);
  const ready = home && t && drive(home.i, home.i) != null;

  const Row = ({ x, late }) => (
    <li className="relative overflow-hidden rounded-3xl bg-white">
      <Link href={hrefOf(x.p)} className="group flex h-full gap-4 p-3 text-atlantic-950 no-underline hover:text-atlantic-950">
        <span className="relative grid h-28 w-28 shrink-0 place-items-center overflow-hidden rounded-2xl bg-atlantic-800 text-seaglass-300">{x.p.img ? <Image src={x.p.img} alt="" fill sizes="120px" className="object-cover" /> : <Icon name={x.p.k === 'f' ? 'food' : 'umbrella'} className="h-8 w-8" />}</span>
        <span className="min-w-0 flex-1 py-1 pr-10">
          <span className="block font-[family-name:var(--font-display)] text-xl leading-tight group-hover:text-seaglass-600">{x.p.n}</span>
          <span className="mt-1 block text-[15px] text-atlantic-950/70">{x.p.c}, {mins(x.m)} by car</span>
          <span className={`mt-1 block text-[15px] font-medium ${late ? 'text-atlantic-950/75' : 'text-seaglass-600'}`}>{x.o?.open ? (x.o.until - (x.o.until > 1440 ? 1440 : 0) === 1440 || x.o.until >= 1440 + 360 ? 'Listed as open all hours, so check first' : `Open until ${hm(x.o.until)}`) : x.o?.next ? `Opens at ${hm(x.o.next)}` : 'Hours not listed'}</span>
          {x.p.img ? <span className="mt-1 block truncate text-[11px] text-atlantic-950/60">Photo: {x.p.by}</span> : null}
        </span>
      </Link>
      <SaveButton k={x.p.k} s={x.p.s} name={x.p.n} className="absolute top-3 right-3 !bg-sand-100 aria-pressed:!bg-seaglass-300" />
    </li>
  );
  return (
    <>
      <div className="grid gap-5 rounded-[2rem] bg-paper p-5 text-atlantic-950 sm:p-8">
        <div className="flex flex-wrap items-end gap-3">
          <label htmlFor="rain-town" className="text-[15px] font-medium">We’re near
            <select id="rain-town" value={base} onChange={(e) => (setPick(e.target.value), setGeo(''))} className="field mt-1.5 block">{towns.map((x) => <option key={x.slug} value={x.slug}>{x.name}</option>)}</select>
          </label>
          <button type="button" onClick={locate} disabled={!places} className="toggle !h-12"><Icon name="pin" /> {geo === 'busy' ? 'Finding you…' : 'Use my location'}</button>
          <label htmlFor="rain-far" className="text-[15px] font-medium">Happy to drive
            <select id="rain-far" value={far} onChange={(e) => setFar(+e.target.value)} className="field mt-1.5 block">{[10, 20, 30, 45, 60].map((n) => <option key={n} value={n}>up to {n} min</option>)}</select>
          </label>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="When">
          {WHEN.map(([k, l]) => <button key={k} type="button" aria-pressed={when === k} onClick={() => setWhen(k)} className="toggle">{l}</button>)}
          <button type="button" aria-pressed={kids} onClick={() => setKids(!kids)} className="toggle"><Icon name={kids ? 'check' : 'spark'} /> Family places only</button>
        </div>
        {geo === 'no' ? <p className="text-[15px] text-coral-700">We couldn’t get your location. Pick the nearest town instead.</p> : geo === 'far' ? <p className="text-[15px] text-coral-700">You don’t seem to be in Cornwall yet. Pick the town you’re staying near.</p> : null}
        {wx?.now ? <p className="flex flex-wrap items-center gap-2 text-[15px] text-atlantic-950/75"><Icon name={`sky_${wx.now.k}`} className="h-6 w-6" /> {SKY[wx.now.k]} and {wx.now.temp}° near {wx.place} this hour. <MetCredit className="text-inherit" /></p> : null}
      </div>
      <div className="mt-8" aria-live="polite">
        {error ? <p className="text-lg">The list didn’t load. Check your connection and refresh.</p> : !ready ? <p className="text-lg text-white/85">Checking what’s open…</p> : (
          <>
            <h2 className="text-4xl !text-white sm:text-5xl">{open.length ? `${open.length} ${open.length === 1 ? 'place' : 'places'} to dry off` : 'Nothing listed as open just then'}</h2>
            {!open.length ? <p className="mt-3 max-w-[52ch] text-lg text-white/85">{dry.length ? 'Look at what opens later below, or try another time.' : 'Try driving a little further, or turn off the family filter.'}</p> : null}
            <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{open.slice(0, 12).map((x) => <Row key={x.p.s} x={x} />)}</ul>
            {later.length ? <><h3 className="mt-10 mb-4 text-2xl !text-white">Opens later that day</h3><ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{later.slice(0, 6).map((x) => <Row key={x.p.s} x={x} late />)}</ul></> : null}
            {cafes.length ? <><h3 className="mt-12 mb-4 text-3xl !text-white">Or sit it out somewhere warm</h3><ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{cafes.map((x) => <Row key={x.p.s} x={x} />)}</ul></> : null}
            {unknown.length ? <p className="mt-8 text-white/85">Hours not listed, so ring or check first: {unknown.slice(0, 6).map((x, i) => <span key={x.p.s}>{i ? ', ' : ''}<Link href={hrefOf(x.p)} className="text-white hover:text-seaglass-300">{x.p.n}</Link></span>)}.</p> : null}
          </>
        )}
      </div>
    </>
  );
}
