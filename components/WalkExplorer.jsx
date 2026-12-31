'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import 'leaflet/dist/leaflet.css';

const TILES = process.env.NEXT_PUBLIC_MAP_TILES_URL || 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const ATTRIBUTION = process.env.NEXT_PUBLIC_MAP_ATTRIBUTION || '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
const W = 1000, H = 230;

// Map and height profile tied together: slide along the hills and the marker moves along the path.
export default function WalkExplorer({ name, line, profile, km, stops }) {
  const box = useRef(null), map = useRef(null), dot = useRef(null);
  const [near, setNear] = useState(false);
  const [at, setAt] = useState(0); // 0..1 along the walk
  const cum = useMemo(() => { const c = [0]; for (let i = 1; i < line.length; i++) c.push(c[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], (line[i][1] - line[i - 1][1]) * 0.64)); return c; }, [line]);
  const pos = (f) => { const d = f * cum.at(-1); let i = cum.findIndex((c) => c >= d); if (i < 1) return line[0]; const k = (d - cum[i - 1]) / (cum[i] - cum[i - 1] || 1); return [line[i - 1][0] + (line[i][0] - line[i - 1][0]) * k, line[i - 1][1] + (line[i][1] - line[i - 1][1]) * k]; };
  useEffect(() => {
    const io = new IntersectionObserver((e) => e.some((x) => x.isIntersecting) && setNear(true), { rootMargin: '400px' });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!near) return;
    let off = false;
    import('leaflet').then(({ default: L }) => {
      if (off || !box.current || map.current) return;
      const m = (map.current = L.map(box.current, { scrollWheelZoom: false, zoomSnap: 0.25 }));
      L.tileLayer(TILES, { attribution: ATTRIBUTION, maxZoom: 19 }).addTo(m);
      const path = L.polyline(line, { color: '#fff', weight: 9, opacity: 0.9 }).addTo(m);
      L.polyline(line, { color: '#c2412d', weight: 4 }).addTo(m);
      m.fitBounds(path.getBounds(), { padding: [34, 34] });
      const pin = (p, cls) => L.marker(p, { keyboard: false, interactive: false, icon: L.divIcon({ className: 'walk-end', html: `<span>${cls}</span>`, iconSize: [64, 26], iconAnchor: [32, 34] }) }).addTo(m);
      pin(line[0], 'Start'); pin(line.at(-1), 'Finish');
      dot.current = L.circleMarker(line[0], { radius: 9, color: '#0b1d2e', weight: 4, fillColor: '#ffd166', fillOpacity: 1 }).addTo(m);
      m.on('click', () => m.scrollWheelZoom.enable()); m.on('mouseout', () => m.scrollWheelZoom.disable());
    });
    return () => { off = true; };
  }, [near, line]);
  useEffect(() => () => { map.current?.remove(); map.current = null; }, []);
  useEffect(() => { dot.current?.setLatLng(pos(at)); });
  const top = Math.max(60, ...profile);
  const y = (h) => H - 30 - (h / top) * (H - 60);
  const n = at * (profile.length - 1), i = Math.floor(n), h = profile[i] + ((profile[i + 1] ?? profile[i]) - profile[i]) * (n - i);
  const passed = at > 0 && [...stops].reverse().find((s) => s.at <= at * km + 0.05);
  return (
    <div>
      <div ref={box} role="region" aria-label={`Map of ${name}`} className="relative z-0 h-[380px] overflow-hidden rounded-t-[2rem] bg-sand-100 sm:h-[520px]"><p className="absolute inset-0 grid place-items-center text-atlantic-950/60">Loading map…</p></div>
      <div className="rounded-b-[2rem] bg-atlantic-800 px-5 pt-5 pb-6 text-white sm:px-8">
        <p className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1" aria-live="off"><span className="font-[family-name:var(--font-display)] text-2xl tabular-nums sm:text-3xl">{(at * km).toFixed(1)} km in, {Math.round(h)} m up</span><span className="text-[15px] text-white/80">{passed ? `Last passed: ${passed.name}` : 'Slide along the hills to follow the path'}</span></p>
        <div className="relative mt-3">
          <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="block h-[130px] w-full sm:h-[170px]" aria-hidden="true">
            <path d={`M0 ${H}L${profile.map((v, j) => `${((j / (profile.length - 1)) * W).toFixed(1)} ${y(v).toFixed(1)}`).join('L')}L${W} ${H}Z`} fill="#12a196" />
            <rect x="0" y="0" width={at * W} height={H} fill="#0b1d2e" fillOpacity=".28" />
            <line x1={at * W} x2={at * W} y1="0" y2={H} stroke="#ffd166" strokeWidth="3" vectorEffect="non-scaling-stroke" />
          </svg>
          <input id="walk-at" type="range" min="0" max="1000" value={Math.round(at * 1000)} onChange={(e) => setAt(+e.target.value / 1000)} aria-label="How far along the walk" aria-valuetext={`${(at * km).toFixed(1)} kilometres in, ${Math.round(h)} metres above the sea`} className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0 focus-visible:opacity-30" />
        </div>
        <p className="mt-2 flex justify-between text-[14px] text-white/75"><span>Start</span><span>{km} km</span></p>
      </div>
    </div>
  );
}
