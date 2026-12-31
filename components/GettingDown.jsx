import ACCESS from '../data/beach-access.json';

const m = (v) => (v < 30 ? 'right beside it' : `about ${v < 100 ? Math.round(v / 10) * 10 : Math.round(v / 50) * 50} m away`);
// What map data says about reaching the sand. Straight-line distances from the beach's edge, so always "about".
export default function GettingDown({ slug, tidal }) {
  const a = ACCESS[slug];
  if (!a) return null;
  const rows = [
    ['Car park', a.park == null || a.park > 1500 ? 'None mapped within 1.5 km. Plan on walking in.' : <>Nearest one mapped is {a.parkName ? `${a.parkName}, ` : ''}{m(a.park)}.</>],
    ['Road', a.road == null ? null : a.road < 60 ? 'A road comes right down to it.' : `The nearest road is ${m(a.road)}.`],
    ['On foot', a.path != null && a.path <= 30 ? (a.steps != null && a.steps <= 40 ? 'A path reaches it, with steps mapped close to the sand.' : 'A path reaches it. No steps are mapped by the sand, though it may still be steep.') : 'No path is mapped right down to the sand. Don’t improvise a way down: ask locally or choose another beach.'],
    ['Length', a.outline && a.length >= 40 ? `Around ${a.length >= 1000 ? `${(a.length / 1000).toFixed(1)} km` : `${Math.round(a.length / 10) * 10} m`} from end to end on the map, less at high tide.` : null],
  ].filter(([, v]) => v);
  return (
    <section className="mt-14">
      <h2 className="text-3xl sm:text-4xl">Getting down to it</h2>
      <dl className="mt-5">{rows.map(([k, v]) => <div key={k} className="grid gap-x-8 gap-y-1 border-t border-atlantic-950/12 py-3.5 sm:grid-cols-[170px_1fr]"><dt className="text-[16px] font-medium">{k}</dt><dd className="text-[17px] leading-relaxed">{v}</dd></div>)}</dl>
      <p className="mt-2 text-[14px] text-atlantic-950/65">From OpenStreetMap, in straight lines. It doesn’t record how steep or slippery a path is.</p>
    </section>
  );
}
