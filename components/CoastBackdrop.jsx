import { MAP } from '../lib/projection';

// Cornwall's coastline, cropped large and quiet, behind the footer.
export default function CoastBackdrop() {
  return (
    <svg viewBox={`60 380 1100 560`} preserveAspectRatio="xMaxYMid slice" className="absolute inset-0 -z-10 h-full w-full" aria-hidden="true">
      {[70, 48, 28, 12].map((w, i) => <use key={w} href="/map/coast.svg#cornwall" fill="none" stroke="#12a196" strokeWidth={w} strokeOpacity={0.05 + i * 0.02} />)}
      <use href="/map/coast.svg#cornwall" fill="#0f2a41" />
      <rect x="0" y="0" width={MAP.w} height={MAP.h} fill="#0b1d2e" fillOpacity=".35" />
    </svg>
  );
}
