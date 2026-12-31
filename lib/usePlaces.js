'use client';
import { useEffect, useState } from 'react';

// Loads /places.json once per visit, only when something needs it (search opened, planner page).
let cache = null;
export const loadPlaces = () => (cache ||= fetch('/places.json').then((r) => { if (!r.ok) throw new Error(`places.json ${r.status}`); return r.json(); }).catch((e) => { cache = null; throw e; }));
export const PATH = { b: '/beaches/', t: '/things-to-do/', f: '/food-and-drink/', w: '/towns/', r: '/regions/' };
export const hrefOf = (p) => `${PATH[p.k]}${p.s}/`;
export function usePlaces(on = true) {
  const [s, set] = useState({ list: null, error: false });
  useEffect(() => {
    if (!on || s.list) return;
    let live = true;
    loadPlaces().then((list) => live && set({ list, error: false }), () => live && set({ list: null, error: true }));
    return () => { live = false; };
  }, [on, s.list]);
  return s;
}
