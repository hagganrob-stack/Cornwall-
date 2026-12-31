import { project } from '../lib/projection';

// Illustrated "where is it" map: the real coastline, zoomed to the place, with a pin.
// span = how much of the map to show (100 is about 11 km). shift puts the pin right of centre, clear of a title.
export default function LocatorMap({ lat, lng, span = 260, shift = false, pin = true, className = '' }) {
  if (lat == null) return null;
  const [x, y] = project(lat, lng);
  const w = span * 1.6, k = span / 260;
  return (
    <svg viewBox={`${(x - w * (shift ? 0.76 : 0.5)).toFixed(1)} ${(y - span * 0.5).toFixed(1)} ${w} ${span}`} preserveAspectRatio={shift ? 'xMaxYMid slice' : 'xMidYMid slice'} className={className} aria-hidden="true">
      <rect x="-1000" y="-1000" width="4000" height="4000" fill="#15385a" />
      {[70, 48, 30, 16, 7].map((s, i) => <use key={s} href="/map/coast.svg#cornwall" fill="none" stroke="#12a196" strokeWidth={s} strokeOpacity={0.09 + i * 0.035} />)}
      <use href="/map/coast.svg#devon" fill="#234663" />
      <use href="/map/coast.svg#cornwall" fill="#1d4f7c" stroke="#8fdcd2" strokeWidth={0.9 * k} />
      {pin ? <><circle cx={x} cy={y} r={13 * k} fill="#fff" fillOpacity=".22" />
      <circle cx={x} cy={y} r={6 * k} fill="#fff" />
      <circle cx={x} cy={y} r={3.4 * k} fill="#0b7a72" /></> : null}
    </svg>
  );
}
