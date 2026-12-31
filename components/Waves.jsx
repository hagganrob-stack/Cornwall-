// Two rolling wave edges that hand one full-width section over to the next. `fill` is the colour below.
const wave = (h, y) => `M0 ${y}` + Array.from({ length: 8 }, (_, i) => `q90 ${i % 2 ? h : -h} 180 0`).join('') + `t0 0V90H0Z`;
export default function Waves({ fill, className = '' }) {
  return (
    <div className={`pointer-events-none absolute inset-x-0 -bottom-px z-10 h-[46px] overflow-hidden sm:h-[70px] ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="wave-a absolute bottom-0 left-0 h-full w-[200%]" fill={fill} fillOpacity=".45"><path d={wave(34, 40)} /></svg>
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="wave-b absolute bottom-0 left-0 h-[82%] w-[200%]" fill={fill}><path d={wave(26, 48)} /></svg>
    </div>
  );
}
