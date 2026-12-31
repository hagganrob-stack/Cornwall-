'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { loadPlaces } from '../lib/usePlaces';
import { draftWeek } from '../lib/draft';
import { getWeek, setWeek, toast, useWeek } from '../lib/week';
import Icon from './Icons';

export const fieldCls = 'h-12 w-full rounded-full border border-atlantic-950/20 bg-white px-5 text-[16px] text-atlantic-950';

export function Toggle({ id, on, set, icon, children }) {
  return (
    <button id={id} type="button" aria-pressed={on} onClick={() => set(!on)} className={`inline-flex h-12 items-center gap-2 rounded-full border px-5 text-[16px] font-medium transition ${on ? 'border-atlantic-950 bg-atlantic-950 text-white' : 'border-atlantic-950/20 bg-white text-atlantic-950 hover:border-atlantic-950/50'}`}>
      <Icon name={on ? 'check' : icon} /> {children}
    </button>
  );
}

// Where, when and who: drafts seven days, saves them and opens the planner.
export default function WeekStarter({ towns, onDone }) {
  const router = useRouter();
  const week = useWeek();
  const [f, setF] = useState({});
  const [state, setState] = useState('');
  const v = { base: week.base || 'st-ives', start: week.start, dog: week.dog, kids: week.kids, ...f };
  const put = (x) => setF((o) => ({ ...o, ...x }));
  const go = async (e) => {
    e.preventDefault();
    setState('busy');
    try {
      const places = await loadPlaces();
      const items = await draftWeek(places, v);
      const before = getWeek();
      setWeek({ ...v, items });
      if (before.items.length) toast({ text: 'New draft made', undo: () => setWeek(before) });
      setState('');
      if (onDone) onDone(); else router.push('/my-week/');
    } catch { setState('error'); }
  };
  return (
    <form onSubmit={go} className="grid gap-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <label htmlFor="start-base" className="block text-[15px] font-medium">Staying in or near
          <select id="start-base" value={v.base} onChange={(e) => put({ base: e.target.value })} className={`${fieldCls} mt-1.5`}>{towns.map((t) => <option key={t.slug} value={t.slug}>{t.name}</option>)}</select>
        </label>
        <label htmlFor="start-date" className="block text-[15px] font-medium">First day
          <input id="start-date" type="date" value={v.start} onChange={(e) => put({ start: e.target.value })} className={`${fieldCls} mt-1.5`} />
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Toggle id="start-dog" on={v.dog} set={(dog) => put({ dog })} icon="dog">Bringing a dog</Toggle>
        <Toggle id="start-kids" on={v.kids} set={(kids) => put({ kids })} icon="beach">Bringing children</Toggle>
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <button type="submit" disabled={state === 'busy'} className="inline-flex h-14 items-center gap-2.5 rounded-full bg-atlantic-950 px-8 text-lg font-semibold text-white hover:bg-seaglass-600"><Icon name="spark" /> {state === 'busy' ? 'Drafting…' : 'Draft my week'}</button>
        <p className="max-w-[34ch] text-[14px] leading-snug text-atlantic-950/70">{state === 'error' ? 'That didn’t load. Check your connection and try again.' : 'A starting point to pull apart. Swap, move or remove anything.'}</p>
      </div>
    </form>
  );
}
