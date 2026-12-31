'use client';
import { useEffect, useRef, useState } from 'react';
import 'leaflet/dist/leaflet.css';

const TILES = process.env.NEXT_PUBLIC_MAP_TILES_URL || 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const ATTRIBUTION = process.env.NEXT_PUBLIC_MAP_ATTRIBUTION || '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

// A street map with the story's numbered places on it. Loads when it is nearly on screen.
export default function SpotMap({ picks, title, className = 'h-[420px] sm:h-[560px]' }) {
  const box = useRef(null), map = useRef(null);
  const [near, setNear] = useState(false);
  useEffect(() => { const io = new IntersectionObserver((e) => e.some((x) => x.isIntersecting) && setNear(true), { rootMargin: '400px' }); io.observe(box.current); return () => io.disconnect(); }, []);
  useEffect(() => {
    if (!near) return;
    let off = false;
    import('leaflet').then(({ default: L }) => {
      if (off || !box.current || map.current) return;
      const m = (map.current = L.map(box.current, { scrollWheelZoom: false, zoomSnap: 0.25 }));
      L.tileLayer(TILES, { attribution: ATTRIBUTION, maxZoom: 19 }).addTo(m);
      picks.forEach((p) => L.marker([p.lat, p.lng], { title: p.name, alt: `${p.n}. ${p.name}`, icon: L.divIcon({ className: 'spot-pin', html: `<span>${p.n}</span>`, iconSize: [34, 34], iconAnchor: [17, 17] }) }).addTo(m).on('click', () => { document.getElementById(`pick-${p.n}`)?.scrollIntoView(); }));
      m.fitBounds(picks.map((p) => [p.lat, p.lng]), { padding: [44, 44], maxZoom: 17 });
    });
    return () => { off = true; };
  }, [near, picks]);
  useEffect(() => () => { map.current?.remove(); map.current = null; }, []);
  return <div ref={box} role="region" aria-label={`Map: ${title}`} className={`isolate w-full overflow-hidden rounded-[2rem] bg-atlantic-800 ${className}`} />;
}
