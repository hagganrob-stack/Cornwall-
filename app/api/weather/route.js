// Forecast for a spread of points in Cornwall from MET Norway (api.met.no), licensed CC BY 4.0.
// Their terms ask every service to say who it is, so this stays switched off until WEATHER_USER_AGENT is set
// to something like "example.co.uk hello@example.co.uk". Pages simply leave the forecast out until then.
// Visitors never call MET Norway: answers are cached here for an hour, longer than the forecast's own expiry time.
import { WEATHER_POINTS } from '../../../lib/weatherPoints';

export const dynamic = 'force-dynamic';
const MPH = 2.23694;
const ISO = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit' });
const HOUR = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', hour: '2-digit', hour12: false });
const kind = (code = '') => (/thunder/.test(code) ? 'thunder' : /snow|sleet/.test(code) ? 'snow' : /showers/.test(code) ? 'showers' : /rain/.test(code) ? 'rain' : /fog/.test(code) ? 'fog' : /clearsky/.test(code) ? 'clear' : /fair|partly/.test(code) ? 'fair' : 'cloud');

function compact(json) {
  const days = new Map(), hours = [];
  for (const { time, data } of json.properties.timeseries) {
    const ms = Date.parse(time), v = data.instant.details, h = +HOUR.format(ms) % 24, d = ISO.format(ms);
    const wind = { from: Math.round(v.wind_from_direction), mph: Math.round(v.wind_speed * MPH) };
    if (!days.has(d)) days.set(d, { d, temps: [], rain: 0, mid: null, gap: 99 });
    const day = days.get(d);
    if (h >= 8 && h <= 20) day.temps.push(v.air_temperature);
    const next = data.next_1_hours || data.next_6_hours;
    if (h >= 8 && h <= 19 && next) day.rain += next.details?.precipitation_amount || 0;
    // The middle of the day stands for the day: nearest time to 1pm.
    if (Math.abs(h - 13) < day.gap) { day.gap = Math.abs(h - 13); day.mid = { ...wind, k: kind((data.next_6_hours || next)?.summary?.symbol_code) }; }
    if (data.next_1_hours && hours.length < 48) hours.push([Math.round(ms / 3600e3), Math.round(v.air_temperature), wind.from, wind.mph, kind(data.next_1_hours.summary.symbol_code)]);
  }
  return { days: [...days.values()].filter((x) => x.temps.length && x.gap <= 4).map((x) => ({ d: x.d, hi: Math.round(Math.max(...x.temps)), k: x.mid.k, from: x.mid.from, mph: x.mid.mph, rain: +x.rain.toFixed(1) })), hours };
}

export async function GET() {
  const agent = process.env.WEATHER_USER_AGENT;
  if (!agent) return Response.json({ on: false }, { headers: { 'Cache-Control': 'public, s-maxage=600' } });
  const points = await Promise.all(WEATHER_POINTS.map(async (p) => {
    try {
      const r = await fetch(`https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=${p.lat}&lon=${p.lng}`, { headers: { 'User-Agent': agent }, next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) });
      return r.ok ? compact(await r.json()) : null;
    } catch { return null; }
  }));
  if (!points.some(Boolean)) return Response.json({ on: false }, { headers: { 'Cache-Control': 'no-store' } });
  return Response.json({ on: true, at: Date.now(), points }, { headers: { 'Cache-Control': 'public, s-maxage=1800, stale-while-revalidate=3600' } });
}
