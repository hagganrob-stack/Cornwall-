'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { addItem, useWeek } from '../lib/week';
import { addDays, niceDate } from '../lib/sun';

// After adding a place: pick a day straight away, or leave it on the shortlist.
export default function WeekToast() {
  const [t, setT] = useState(null);
  const week = useWeek();
  useEffect(() => {
    const f = (e) => setT({ ...e.detail, id: Date.now() });
    window.addEventListener('week-toast', f);
    return () => window.removeEventListener('week-toast', f);
  }, []);
  useEffect(() => {
    if (!t) return;
    const id = setTimeout(() => setT(null), t.k && !t.removed ? 9000 : 5000);
    return () => clearTimeout(id);
  }, [t]);
  const put = (d) => { addItem(t.k, t.s, d); setT({ text: `${t.name} is on ${week.start ? niceDate(addDays(week.start, d - 1), { weekday: 'long' }) : `day ${d}`}`, link: true, id: Date.now() }); };
  return (
    <div aria-live="polite" className="no-print pointer-events-none fixed inset-x-0 bottom-20 z-50 flex justify-center px-3 lg:bottom-6">
      {t ? (
        <div className="pointer-events-auto w-full max-w-xl rounded-3xl bg-atlantic-950 px-5 py-4 text-white shadow-2xl">
          <div className="flex items-center justify-between gap-4">
            <p className="min-w-0 truncate font-[family-name:var(--font-display)] text-lg">{t.text || (t.removed ? `${t.name} removed` : `${t.name} is on your shortlist`)}</p>
            {t.removed ? <button type="button" className="h-11 shrink-0 font-semibold text-seaglass-300" onClick={() => { addItem(t.k, t.s, t.d); setT(null); }}>Undo</button> : t.undo ? <button type="button" className="h-11 shrink-0 font-semibold text-seaglass-300" onClick={() => { t.undo(); setT(null); }}>Undo</button> : t.k || t.link ? <Link href="/my-week/" className="shrink-0 font-semibold text-seaglass-300 no-underline hover:text-white" onClick={() => setT(null)}>See my week</Link> : null}
          </div>
          {t.k && !t.removed ? (
            <div className="mt-2 flex items-center gap-1.5">
              <span className="mr-1 hidden text-[15px] text-white/75 sm:inline">Or put it on</span>
              {[1, 2, 3, 4, 5, 6, 7].map((d) => (
                <button key={d} type="button" onClick={() => put(d)} aria-label={`Put it on day ${d}`} className="h-11 min-w-0 flex-1 rounded-full bg-white/12 text-[15px] font-semibold hover:bg-seaglass-300 hover:text-atlantic-950">{week.start ? niceDate(addDays(week.start, d - 1), { weekday: 'short' }) : d}</button>
              ))}
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
