// Tide times, worked out from published harmonic constants (no API). Runs in the browser and on the server.
// Constants: TICON-4 (CC BY 4.0) for the gauges at Newlyn, Port Isaac, Ilfracombe and Devonport.
// Each beach is placed between its two nearest gauges along the coast and the two predictions are blended.
// These are predictions: wind and air pressure move the real sea by ten minutes or more and up to a metre at the extremes.
import { createTidePredictor } from '@neaps/tide-predictor';
import STATIONS from '../data/tide-stations.json';
import { haversine } from './geo';

export const TIDE_SOURCES = [
  { label: 'TICON-4 tidal constants (SEANOE)', url: 'https://www.seanoe.org/data/00980/109129/', licence: 'CC BY 4.0' },
  { label: 'EasyTide, UK Hydrographic Office', url: 'https://easytide.admiralty.co.uk/' },
];

// Walk the coast clockwise from Plymouth round Land's End to the Devon border.
const COAST = [
  ['devonport', 50.33, -4.16], [null, 50.33, -4.45], [null, 50.32, -4.64], [null, 50.22, -4.79], [null, 50.15, -5.0], [null, 50.05, -5.06],
  [null, 49.96, -5.2], [null, 50.08, -5.32], ['newlyn', 50.1, -5.53], [null, 50.03, -5.68], [null, 50.12, -5.72], [null, 50.22, -5.48],
  [null, 50.27, -5.3], [null, 50.42, -5.1], [null, 50.55, -5.02], ['port-isaac', 50.6, -4.83], [null, 50.7, -4.77], [null, 50.83, -4.56], [null, 51.02, -4.53], ['ilfracombe', 51.21, -4.11],
].map(([id, lat, lng]) => ({ id, lat, lng }));
let run = 0;
COAST.forEach((p, i) => { p.at = i ? (run += haversine(COAST[i - 1], p)) : 0; });
const GAUGES = COAST.filter((p) => p.id);

// Which two gauges a place sits between, and how far along (0 = first, 1 = second).
export function tideSpot(lat, lng) {
  let best = { d: Infinity, at: 0 };
  const kx = Math.cos((lat * Math.PI) / 180);
  for (let i = 1; i < COAST.length; i++) {
    const a = COAST[i - 1], b = COAST[i];
    const vx = (b.lng - a.lng) * kx, vy = b.lat - a.lat;
    const t = Math.max(0, Math.min(1, ((lng - a.lng) * kx * vx + (lat - a.lat) * vy) / (vx * vx + vy * vy)));
    const d = Math.hypot((a.lng - lng) * kx + vx * t, a.lat - lat + vy * t);
    if (d < best.d) best = { d, at: a.at + (b.at - a.at) * t };
  }
  const j = Math.max(1, GAUGES.findIndex((g) => g.at >= best.at));
  const a = GAUGES[j - 1], b = GAUGES[j];
  return { a: a.id, b: b.id, t: +((best.at - a.at) / (b.at - a.at)).toFixed(3) };
}

const predictors = {};
const predict = (id, start, end) => (predictors[id] ||= createTidePredictor(STATIONS[id].constituents.map(([name, amplitude, phase]) => ({ name, amplitude, phase })))).getExtremesPrediction({ start: new Date(start), end: new Date(end) }).map((e) => ({ ms: +e.time, m: e.level + STATIONS[id].msl, high: !!e.high }));

// High and low tides between two moments: [{ ms, m (metres above lowest tide), high }].
export function tides(spot, start, end) {
  const pad = 3 * 3600e3;
  const A = predict(spot.a, start - pad, end + pad);
  if (spot.t <= 0.02) return A.filter((e) => e.ms >= start && e.ms < end);
  const B = predict(spot.b, start - pad, end + pad);
  return A.map((e) => {
    const f = B.filter((x) => x.high === e.high).sort((x, y) => Math.abs(x.ms - e.ms) - Math.abs(y.ms - e.ms))[0];
    if (!f || Math.abs(f.ms - e.ms) > pad) return null;
    return { ms: e.ms + (f.ms - e.ms) * spot.t, m: e.m + (f.m - e.m) * spot.t, high: e.high };
  }).filter((e) => e && e.ms >= start && e.ms < end);
}

// Height at a moment, from the highs and lows either side (cosine curve, as in printed tide tables).
export function heightAt(list, ms) {
  const i = list.findIndex((e) => e.ms > ms);
  if (i < 1) return null;
  const a = list[i - 1], b = list[i];
  return (a.m + b.m) / 2 + ((a.m - b.m) / 2) * Math.cos((Math.PI * (ms - a.ms)) / (b.ms - a.ms));
}

// Spring or neap: how big today's range is next to the usual range at this spot.
export function tideSize(spot, list) {
  const hi = list.filter((e) => e.high).map((e) => e.m), lo = list.filter((e) => !e.high).map((e) => e.m);
  if (!hi.length || !lo.length) return null;
  const range = Math.max(...hi) - Math.min(...lo);
  const usual = (id) => STATIONS[id].range;
  const r = range / (usual(spot.a) + (usual(spot.b) - usual(spot.a)) * spot.t);
  return r > 1.2 ? 'big' : r < 0.8 ? 'small' : 'middling';
}

// Printed to the nearest five minutes: more would claim an accuracy we don't have.
export const round5 = (ms) => Math.round(ms / 300000) * 300000;
