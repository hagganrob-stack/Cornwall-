'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import CoastBase from './CoastBase';

// Every named place in Cornwall as a speck, with the ones that share a word lit up. Loads its list when it's nearly on screen.
// words: [{ k, label, means, start?, end?, not?, line }] where start/end/not are regex sources; known: { 'name|x|y': { kw, text } } for places we've looked up.
const specks = (l) => l.map((r) => `M${r[1]} ${r[2]}h0`).join('');
const plain = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, '');
export default function NameMap({ words, known = {} }) {
  const box = useRef(null);
  const [all, setAll] = useState(null);
  const [fail, setFail] = useState(false);
  const [k, setK] = useState(words[0].k);
  const [q, setQ] = useState('');
  const [place, setPlace] = useState(null);
  useEffect(() => {
    const io = new IntersectionObserver((e) => { if (!e.some((x) => x.isIntersecting)) return; io.disconnect(); fetch('/names.json').then((r) => (r.ok ? r.json() : Promise.reject())).then(setAll, () => setFail(true)); }, { rootMargin: '600px' });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);
  const test = useMemo(() => Object.fromEntries(words.map((w) => { const a = w.start && new RegExp(`^(${w.start})`, 'i'), b = w.end && new RegExp(`(${w.end})$`, 'i'), c = w.not && new RegExp(w.not, 'i'); return [w.k, (n) => (!a || a.test(n)) && (!b || b.test(n)) && !(c && c.test(n))]; })), [words]);
  const word = words.find((w) => w.k === k);
  const lit = useMemo(() => (all || []).filter((r) => test[k](r[0])), [all, k, test]);
  const found = useMemo(() => { const s = plain(q.trim()); if (s.length < 2 || !all) return []; const m = all.filter((r) => plain(r[0]).includes(s)); return m.sort((a, b) => plain(b[0]).startsWith(s) - plain(a[0]).startsWith(s) || a[0].length - b[0].length).slice(0, 6); }, [q, all]);
  const first = place && words.find((w) => w.start && test[w.k](place[0]));
  const facts = place && known[place.slice(0, 3).join('|')], cornish = place && (facts?.kw || place[3]);
  const choose = (r) => { setPlace(r); setQ(''); const w = words.find((x) => test[x.k](r[0])); if (w) setK(w.k); };
  return (
    <div ref={box} className="grid grid-cols-1 gap-8 rounded-[2rem] bg-atlantic-900 p-5 text-white sm:p-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-12">
      <div className="lg:order-2">
        <div role="group" aria-label="Choose a word" className="flex flex-wrap gap-2">
          {words.map((w) => <button key={w.k} type="button" aria-pressed={k === w.k} onClick={() => { setK(w.k); setPlace(null); }} className="min-h-11 rounded-full bg-atlantic-800 px-4 text-[17px] font-semibold text-white transition aria-pressed:bg-sun-300 aria-pressed:text-atlantic-950">{w.label}</button>)}
        </div>
        <div aria-live="polite" className="mt-7 min-h-[11.5rem]">
          <p className="font-[family-name:var(--font-display)] text-[4.2rem] leading-none text-sun-300 tabular-nums">{all ? lit.length : '…'}</p>
          <p className="mt-2 font-[family-name:var(--font-display)] text-[1.6rem] leading-snug">{word.count} <em className="text-seaglass-300">{word.means}</em></p>
          <p className="mt-3 max-w-[46ch] text-[16px] leading-relaxed text-white/80">{word.line}</p>
        </div>
        <div className="relative mt-6 border-t border-white/15 pt-6">
          <label htmlFor="name-q" className="block text-[16px] font-semibold">Look somewhere up</label>
          <input id="name-q" type="search" autoComplete="off" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && found[0]) { e.preventDefault(); choose(found[0]); } }} placeholder="Your village, farm or campsite" className="mt-2 h-12 w-full rounded-full border border-white/25 bg-atlantic-800 px-5 text-[17px] text-white placeholder:text-white/55" />
          {q.trim().length > 1 && all ? <ul className="mt-2 divide-y divide-white/10 rounded-2xl bg-atlantic-800">{found.length ? found.map((r) => <li key={r.join()}><button type="button" onClick={() => choose(r)} className="flex min-h-11 w-full items-baseline justify-between gap-4 px-5 py-2.5 text-left text-white"><span>{r[0]}</span>{r[3] ? <span lang="kw" className="text-[14px] text-white/65">{r[3]}</span> : null}</button></li>) : <li className="px-5 py-3 text-white/75">Not in our list, which is a long one but not a complete one.</li>}</ul> : null}
          {place && !q ? <div className="mt-4 rounded-2xl bg-atlantic-800 p-5" aria-live="polite"><p className="font-[family-name:var(--font-display)] text-[1.6rem]">{place[0]}</p>{cornish ? <p className="text-[16px] text-white/80">In Cornish, <span lang="kw" className="font-semibold text-white">{cornish}</span></p> : null}<p className="mt-2 text-[16px] leading-relaxed text-white/80">{facts?.text || (first ? `Begins with ${first.label}: which is usually “${first.means}”. The rest needs somebody who knows the old spellings.` : 'We can’t translate this one safely. Old spellings can change everything.')}</p></div> : null}
          {fail ? <p className="mt-3 text-[15px] text-white/75">The list didn’t load. Refresh the page to try again.</p> : null}
        </div>
      </div>
      <div className="self-center overflow-hidden rounded-3xl bg-atlantic-800">
        <svg viewBox="0 0 1200 1120" className="cmap block w-full" style={{ '--land': '#1d4f7c', '--edge': '#8fdcd2', '--devon': '#234663' }} role="img" aria-label={`Map of Cornwall with ${lit.length} places marked for ${word.label}`}>
          <CoastBase />
          {all ? <g fill="none" strokeLinecap="round"><path d={specks(all)} stroke="#fff" strokeOpacity=".2" strokeWidth="5" /><path key={k} d={specks(lit)} stroke="#ffd98a" strokeWidth="13" className="name-lit" /></g> : null}
          {place ? <g><circle cx={place[1]} cy={place[2]} r="24" fill="none" stroke="#ff8f7a" strokeWidth="7" /><circle cx={place[1]} cy={place[2]} r="8" fill="#ff8f7a" /></g> : null}
        </svg>
      </div>
    </div>
  );
}
