'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Icon from '../../components/Icons';
import { usePlaces, hrefOf } from '../../lib/usePlaces';
import { useWeek } from '../../lib/week';
import { useDrive } from '../../lib/drive';
import { mins } from '../../lib/minutes';
import { compassName, sheltered, COMPASS, niceDate } from '../../lib/sun';
import { hours } from '../../lib/dogs';

const yes = (v) => (v ? 'Yes' : 'Not mapped');
const day = (d) => niceDate(`2027-${d}`, { day: 'numeric', month: 'short' });
const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : 'Not stated');
const T = [
  ['Beaches within 5 km', (t) => t.beaches, 1],
  ['Sandy beach on foot', (t) => t.foot.join(', ') || 'None within about 20 minutes'],
  ['Lifeguarded nearby (in season)', (t) => t.guard, 1],
  ['Surfing beaches nearby', (t) => t.surf, 1],
  ['Beaches with no Council dog rule', (t) => t.dogs, 1],
  ['Places to eat on foot', (t) => t.eats, 1],
  ['Things to do within 10 km', (t) => t.outs, 1],
  ['With somewhere dry', (t) => t.rain, 1],
  ['Supermarkets in town', (t) => t.food, 1],
  ['Railway station', (t) => (t.train ? cap(t.train) : t.trainKm ? `None. Nearest about ${Math.round(t.trainKm)} km away` : 'None')],
  ['Drive to St Ives', (t) => (t.s === 'st-ives' ? 'You’re there' : t.to['St Ives'] == null ? 'No route' : mins(t.to['St Ives']))],
  ['Drive to Padstow', (t) => (t.s === 'padstow' ? 'You’re there' : t.to.Padstow == null ? 'No route' : mins(t.to.Padstow))],
  ['Drive to the Eden Project', (t) => (t.eden == null ? 'No route' : mins(t.eden))],
  ['Hotels, B&Bs and campsites listed', (t) => t.stays, 1],
];
const B = [
  ['Surface', (b) => cap(b.sand)],
  ['Size', (b) => cap(b.size)],
  ['Faces', (b) => (b.f == null ? 'Not stated' : cap(compassName(b.f)))],
  ['Sheltered from winds from the', (b) => (b.f == null ? 'Not stated' : COMPASS.filter((_, i) => sheltered(b.f, i * 45)).join(', '))],
  ['Dogs', (b) => (b.dog ? `${b.dog.type === 'leads' ? 'On leads' : 'Not allowed'} ${day(b.dog.from)} to ${day(b.dog.to)}${hours(b.dog)}` : 'No Council restriction')],
  ['RNLI lifeguards in season', (b) => (b.life ? 'Yes' : 'None listed')],
  ['Parking', (b) => yes(b.park)], ['Toilets', (b) => yes(b.wc)], ['Café or kiosk', (b) => yes(b.cafe)], ['Known for surfing', (b) => yes(b.surf)],
  ['Nearest town or village', (b) => b.t],
];
const START = { w: ['st-ives', 'padstow'], b: ['fistral-beach', 'porthminster-beach'] };

export default function Compare({ towns }) {
  const [kind, setKind] = useState('w');
  const [picks, setPicks] = useState(START);
  const { list, error } = usePlaces();
  const week = useWeek();
  useEffect(() => {
    const read = () => { const m = window.location.hash.match(/^#([wb])=([a-z0-9,-]+)$/); if (m) { setKind(m[1]); setPicks((p) => ({ ...p, [m[1]]: m[2].split(',').slice(0, 3) })); } };
    read(); window.addEventListener('hashchange', read); return () => window.removeEventListener('hashchange', read);
  }, []);
  const beaches = useMemo(() => (list || []).filter((p) => p.k === 'b').sort((a, b) => a.n.localeCompare(b.n)), [list]);
  const options = kind === 'w' ? towns : beaches.filter((b) => !b.no);
  const chosen = picks[kind].map((s) => options.find((o) => o.s === s)).filter(Boolean);
  const set = (next, k = kind) => { setPicks((p) => ({ ...p, [k]: next })); window.history.replaceState(null, '', `#${k}=${next.join(',')}`); };
  const base = list?.find((p) => p.k === 'w' && p.s === week.base);
  const size = useMemo(() => (list || []).filter((p) => p.i != null).length, [list]);
  const drive = useDrive(kind === 'b' ? [base?.i] : [], size);
  const rows = kind === 'w' ? T : [...(base ? [[`Drive from ${base.n}`, (b) => { const m = drive(base.i, b.i); return m == null ? '…' : mins(m); }]] : []), ...B];
  return (
    <div className="rounded-[2rem] bg-paper p-4 text-atlantic-950 sm:p-8">
      <div role="group" aria-label="What to compare" className="flex gap-2">
        {[['w', 'Towns', 'towns'], ['b', 'Beaches', 'beach']].map(([k, l, i]) => <button key={k} type="button" aria-pressed={kind === k} onClick={() => { setKind(k); window.history.replaceState(null, '', `#${k}=${picks[k].join(',')}`); }} className="toggle !h-12"><Icon name={i} /> {l}</button>)}
      </div>
      {error ? <p className="mt-6">The beach list didn’t load. Check your connection and refresh.</p> : null}
      <div className="-mx-4 mt-6 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        <table className={`w-full table-fixed ${chosen.length > 2 ? 'min-w-[560px]' : ''} border-collapse text-left text-[16px]`}>
          <thead>
            <tr className="align-top">
              <td className="hidden w-[190px] sm:table-cell" />
              {chosen.map((o, i) => (
                <th key={o.s} scope="col" className="px-2 pb-5 font-normal">
                  <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl bg-atlantic-800">{o.img ? <Image src={o.img} alt="" fill sizes="320px" className="object-cover" /> : null}</span>
                  {o.img ? <span className="mt-1 block truncate text-[11px] text-atlantic-950/60">Photo: {o.by}</span> : null}
                  <Link href={kind === 'w' ? `/towns/${o.s}/` : hrefOf({ k: 'b', s: o.s })} className="mt-1 block font-[family-name:var(--font-display)] text-2xl leading-tight text-atlantic-950">{o.n}</Link>
                  <span className="mt-3 flex gap-1.5">
                    <select id={`cmp-${i}`} aria-label={`Swap ${o.n} for`} value={o.s} onChange={(e) => set(picks[kind].map((s) => (s === o.s ? e.target.value : s)))} className="h-11 min-w-0 flex-1 rounded-full border border-atlantic-950/20 bg-white px-3 text-[15px]">{options.filter((x) => x.s === o.s || !picks[kind].includes(x.s)).map((x) => <option key={x.s} value={x.s}>{x.n}{kind === 'b' ? ` (${x.t})` : ''}</option>)}</select>
                    {chosen.length > 1 ? <button type="button" onClick={() => set(picks[kind].filter((s) => s !== o.s))} aria-label={`Remove ${o.n}`} className="grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-coral-100"><Icon name="close" className="h-4 w-4" /></button> : null}
                  </span>
                </th>
              ))}
              {chosen.length < 3 && options.length ? (
                <td className="hidden px-2 pb-5 sm:table-cell"><label htmlFor="cmp-add" className="grid aspect-[4/3] place-items-center rounded-2xl border-2 border-dashed border-atlantic-950/25 p-3 text-center text-[15px]"><span>Add another<select id="cmp-add" value="" onChange={(e) => e.target.value && set([...chosen.map((c) => c.s), e.target.value])} className="mt-2 block h-11 w-full rounded-full border border-atlantic-950/20 bg-white px-3 text-[15px]"><option value="">Choose…</option>{options.filter((x) => !picks[kind].includes(x.s)).map((x) => <option key={x.s} value={x.s}>{x.n}{kind === 'b' ? ` (${x.t})` : ''}</option>)}</select></span></label></td>
              ) : null}
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, f, num]) => {
              const vals = chosen.map(f);
              const most = num && chosen.length > 1 && new Set(vals).size > 1 ? Math.max(...vals) : null;
              return (
                <tr key={label} className="border-t border-atlantic-950/12 align-top">
                  <th scope="row" className="hidden py-3 pr-3 text-[15px] font-medium text-atlantic-950/70 sm:table-cell">{label}</th>
                  {vals.map((v, i) => <td key={chosen[i].s} className="px-2 py-3 leading-snug"><span className="block text-[13px] text-atlantic-950/65 sm:hidden">{label}</span><span className={num ? `inline-block rounded-full font-[family-name:var(--font-display)] text-2xl ${v === most ? 'bg-seaglass-300 px-3' : ''}` : ''}>{v}</span>{v === most ? <span className="sr-only"> (the most)</span> : null}</td>)}
                  {chosen.length < 3 ? <td className="hidden sm:table-cell" /> : null}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {chosen.length < 3 && options.length ? (
        <label htmlFor="cmp-add-m" className="mt-5 block text-[15px] font-medium sm:hidden">Add another
          <select id="cmp-add-m" value="" onChange={(e) => e.target.value && set([...chosen.map((c) => c.s), e.target.value])} className="field mt-1.5 block w-full"><option value="">Choose…</option>{options.filter((x) => !picks[kind].includes(x.s)).map((x) => <option key={x.s} value={x.s}>{x.n}{kind === 'b' ? ` (${x.t})` : ''}</option>)}</select>
        </label>
      ) : null}
      <p className="mt-5 text-[14px] text-atlantic-950/70">Green marks the highest number, which isn’t always what you want. This page’s address remembers your choices, so you can send it to someone.</p>
    </div>
  );
}
