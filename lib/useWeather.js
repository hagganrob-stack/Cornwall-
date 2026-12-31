'use client';
import { useEffect, useState } from 'react';
import { WEATHER_POINTS, nearestPoint } from './weatherPoints';

let cache = null;
const load = () => (cache ||= fetch('/api/weather/').then((r) => (r.ok ? r.json() : { on: false })).catch(() => { cache = null; return { on: false }; }));
// The whole forecast, or null while loading or when the service is off.
export function useWeather() {
  const [w, set] = useState(null);
  useEffect(() => { let live = true; load().then((x) => live && x.on && set(x)); return () => { live = false; }; }, []);
  return w;
}
export function forecastFor(w, lat, lng) {
  if (!w) return null;
  const i = nearestPoint(lat, lng), p = w.points[i];
  if (!p) return null;
  const h = Math.floor(Date.now() / 3600e3), now = p.hours.find((x) => x[0] === h) || p.hours[0];
  return { place: WEATHER_POINTS[i].n, days: p.days, day: (iso) => p.days.find((d) => d.d === iso) || null, now: now ? { temp: now[1], from: now[2], mph: now[3], k: now[4] } : null };
}
export const SKY = { clear: 'Clear', fair: 'Sunny spells', cloud: 'Cloudy', showers: 'Showers', rain: 'Rain', thunder: 'Thunder', snow: 'Sleet or snow', fog: 'Fog' };
