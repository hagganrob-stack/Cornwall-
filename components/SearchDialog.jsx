'use client';
import { ARTICLES } from '../data/articles';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Icon from './Icons';
import SaveButton from './SaveButton';
import { usePlaces, hrefOf } from '../lib/usePlaces';

const norm = (s) => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, '');
const ICON = { b: 'beach', t: 'things', f: 'food', w: 'towns', r: 'towns' };
const PAGES = [
  ...ARTICLES.map(([s, t, , k]) => [t, `/guides/${s}/`, k]),
  ['Dog-friendly beaches', '/beaches/dog-friendly/', 'dogs dog friendly beach'],
  ['Family-friendly beaches', '/beaches/family-friendly/', 'kids children family beach'],
  ['What to do when it rains', '/things-to-do/rainy-day/', 'rainy day rain wet weather indoor activities'],
  ['Family days out', '/things-to-do/with-kids/', 'things to do with kids children family'],
  ['Free things to do', '/things-to-do/free/', 'free cheap'],
  ['Sunday roasts and Sunday lunch', '/food-and-drink/sunday-roast/', 'roast sunday pub lunch'],
  ['Places to eat with sea views', '/food-and-drink/sea-views/', 'sea view restaurant'],
  ['Itineraries: 3, 5 and 7 days', '/weeks/', 'itinerary itineraries 3 day 5 day 7 day plan toddlers teenagers dog budget winter car'],
  ['Coast path walks', '/walks/', 'walk hike walking coast path'],
  ['The best time to visit', '/months/', 'when to go month weather season when january february march april may june july august september october november december'],
  ['Where should we stay?', '/where-to-stay/', 'quiz hotel cottage campsite stay accommodation b&b'],
  ['It’s raining, now what?', '/raining/', 'rain wet indoor today'],
  ['Compare beaches or towns', '/compare/', 'compare versus side by side'],
  ['Events', '/events/', 'festival regatta what’s on'],
  ['Parking', '/guides/parking/', 'car park'],
  ['Without a car', '/guides/without-a-car/', 'train bus rail public transport'],
  ['Beach safety', '/guides/beach-safety/', 'lifeguard flags rip tide'],
  ['Surf lessons', '/guides/surf-lessons/', 'surf school learn'],
  ['Accessible beaches', '/guides/accessible-beaches/', 'wheelchair disabled access sand chair'],
].map(([n, href, c]) => ({ page: true, n, href, c: 'Guide', key: norm(`${n} ${c}`) }));

export default function SearchDialog({ open, onClose }) {
  const box = useRef(null);
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const router = useRouter();
  const { list, error } = usePlaces(open);
  const index = useMemo(() => (list || []).map((p) => ({ ...p, name: norm(p.n), key: norm([p.n, p.a, p.t, p.c].join(' ')) })), [list]);

  useEffect(() => {
    const d = box.current;
    if (open && !d.open) { d.showModal(); setQ(''); setSel(0); }
    if (!open && d.open) d.close();
  }, [open]);

  const hits = useMemo(() => {
    const words = norm(q).trim().split(/\s+/).filter(Boolean);
    if (!words.length) return PAGES;
    const score = (p) => {
      if (!words.every((w) => p.key.includes(w))) return -1;
      const name = p.name || p.key, s = words.join(' ');
      return (name === s ? 100 : name.startsWith(s) ? 60 : name.includes(` ${s}`) ? 40 : name.includes(s) ? 25 : 0) + ({ w: 12, r: 10, b: 8, t: 6 }[p.k] || 0) + (p.page ? 9 : 0) + (p.img ? 1 : 0);
    };
    return [...PAGES, ...index].map((p) => [score(p), p]).filter(([s]) => s >= 0).sort((a, b) => b[0] - a[0] || a[1].n.localeCompare(b[1].n)).slice(0, 30).map(([, p]) => p);
  }, [q, index]);
  const href = (p) => (p.page ? p.href : hrefOf(p));
  const onKey = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const n = Math.max(0, Math.min(hits.length - 1, sel + (e.key === 'ArrowDown' ? 1 : -1)));
      setSel(n);
      document.getElementById(`hit-${n}`)?.scrollIntoView({ block: 'nearest' });
    }
    if (e.key === 'Enter' && hits[sel]) { router.push(href(hits[sel])); onClose(); }
  };

  return (
    <dialog ref={box} onClose={onClose} onClick={(e) => e.target === box.current && onClose()} aria-label="Search" className="m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0 sm:mx-auto sm:mt-[9vh] sm:h-fit sm:max-w-2xl">
      <div className="flex h-full flex-col overflow-hidden bg-paper sm:max-h-[76vh] sm:rounded-3xl">
        <div className="flex items-center gap-3 border-b border-atlantic-950/10 pr-3 pl-5">
          <Icon name="search" className="h-6 w-6 shrink-0 text-seaglass-600" />
          <input id="site-search" autoFocus type="search" role="combobox" aria-expanded="true" aria-controls="search-hits" aria-activedescendant={hits.length ? `hit-${sel}` : undefined} value={q} onChange={(e) => (setQ(e.target.value), setSel(0))} onKeyDown={onKey} placeholder="Try Kynance, aquarium or Padstow pub" aria-label="Search beaches, towns, days out and places to eat" className="h-[72px] min-w-0 flex-1 bg-transparent font-[family-name:var(--font-display)] text-2xl outline-none placeholder:text-atlantic-950/45 [&::-webkit-search-cancel-button]:hidden" />
          <button type="button" onClick={onClose} aria-label="Close search" className="grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-atlantic-950/5"><Icon name="close" /></button>
        </div>
        <ul id="search-hits" className="flex-1 overflow-y-auto p-2" aria-label="Results">
          {!q ? <li className="px-3 pt-2 pb-1 text-[14px] text-atlantic-950/60">Popular ways in</li> : null}
          {hits.map((p, i) => (
            <li key={href(p)} id={`hit-${i}`} aria-selected={i === sel} role="option" onPointerMove={() => setSel(i)} className={`flex items-center rounded-2xl pr-2 ${i === sel ? 'bg-seaglass-100' : ''}`}>
              <Link href={href(p)} onClick={onClose} className="flex min-w-0 flex-1 items-center gap-4 px-3 py-2.5 text-atlantic-950 no-underline hover:text-atlantic-950">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-atlantic-950 text-seaglass-300"><Icon name={p.page ? 'spark' : ICON[p.k]} /></span>
                <span className="min-w-0">
                  <span className="block truncate font-[family-name:var(--font-display)] text-lg leading-tight">{p.n}</span>
                  <span className="block truncate text-[14px] text-atlantic-950/60">{p.c}{p.t ? `, ${p.t}` : ''}{p.rate ? ` · ★ ${p.rate.toFixed(1)}` : ''}</span>
                </span>
              </Link>
              {['b', 't', 'f'].includes(p.k) ? <SaveButton k={p.k} s={p.s} name={p.n} /> : null}
            </li>
          ))}
          {q && list && !hits.length ? <li className="px-4 py-10 text-center text-atlantic-950/70">Nothing matches “{q}”. Try a town, or a type of place such as museum.</li> : null}
          {q && !list && !error ? <li className="px-4 py-6 text-center text-atlantic-950/60">Loading every place…</li> : null}
          {error ? <li className="px-4 py-6 text-center text-coral-700">Search couldn’t load. Check your connection and open it again.</li> : null}
        </ul>
      </div>
    </dialog>
  );
}
