'use client';
import { useSyncExternalStore } from 'react';

// "My week": saved in this browser only (localStorage). Nothing is sent anywhere; sharing puts the plan in the link itself.
const KEY = 'owic-week-v1';
export const EMPTY = { start: '', base: '', dog: false, kids: false, items: [] };
const KINDS = ['b', 't', 'f'];
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const SLUG = /^[a-z0-9-]{1,120}$/;
let state = EMPTY;
let loaded = false;
const subs = new Set();

// Anything read from storage or a link is checked before use.
function clean(w) {
  const seen = new Set();
  return {
    start: DATE.test(w?.start) && !Number.isNaN(Date.parse(w.start)) ? w.start : '',
    base: SLUG.test(w?.base) ? w.base : '',
    dog: !!w?.dog,
    kids: !!w?.kids,
    items: (Array.isArray(w?.items) ? w.items : [])
      .filter((i) => KINDS.includes(i?.k) && SLUG.test(i?.s) && !seen.has(i.k + i.s) && seen.add(i.k + i.s))
      .slice(0, 80)
      .map((i) => ({ k: i.k, s: i.s, d: Number.isInteger(i.d) && i.d >= 0 && i.d <= 7 ? i.d : 0 })),
  };
}
function load() {
  if (loaded) return;
  loaded = true;
  try { state = clean(JSON.parse(localStorage.getItem(KEY)) || EMPTY); } catch { state = EMPTY; }
}
const emit = () => subs.forEach((f) => f());
function subscribe(f) {
  subs.add(f);
  const other = (e) => { if (e.key === KEY) { loaded = false; load(); emit(); } };
  window.addEventListener('storage', other);
  return () => { subs.delete(f); window.removeEventListener('storage', other); };
}
export const getWeek = () => (load(), state);
export const useWeek = () => useSyncExternalStore(subscribe, getWeek, () => EMPTY);
export function setWeek(next) {
  load();
  state = clean(typeof next === 'function' ? next(state) : next);
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* private window: the plan lasts for this visit */ }
  emit();
}

const same = (i, k, s) => i.k === k && i.s === s;
export const addItem = (k, s, d = 0) => setWeek((w) => ({ ...w, items: [...w.items.filter((i) => !same(i, k, s)), { k, s, d }] }));
export const removeItem = (k, s) => setWeek((w) => ({ ...w, items: w.items.filter((i) => !same(i, k, s)) }));
export const moveItem = addItem;

// Little message bar at the bottom of the screen.
export const toast = (detail) => window.dispatchEvent(new CustomEvent('week-toast', { detail }));

// The whole plan as a link: #plan=2027-06-05~st-ives~dk~b.kynance-cove.1_t.eden-project.2
export const encodeWeek = (w) => `#plan=${[w.start, w.base, (w.dog ? 'd' : '') + (w.kids ? 'k' : ''), w.items.map((i) => `${i.k}.${i.s}.${i.d}`).join('_')].join('~')}`;
export function decodeWeek(hash) {
  if (!hash.startsWith('#plan=')) return null;
  const [start, base, flags = '', items = ''] = decodeURIComponent(hash.slice(6)).split('~');
  return clean({ start, base, dog: flags.includes('d'), kids: flags.includes('k'), items: items.split('_').map((x) => { const [k, s, d] = x.split('.'); return { k, s, d: +d }; }) });
}
