import CoastBase from './CoastBase';
import { project } from '../lib/projection';
import { mapLabels } from '../lib/mapRows';

// All of an article's picks as numbered dots on the illustrated map. Each dot jumps to its entry.
export default function ArticleMap({ picks, title, line }) {
  const R = 25;
  const dots = picks.map((p) => ({ ...p, at: project(p.lat, p.lng), dot: project(p.lat, p.lng) }));
  // Push overlapping dots apart; a line then joins each moved dot to its real position.
  for (let k = 0; k < 200; k++)
    for (let i = 0; i < dots.length; i++)
      for (let j = i + 1; j < dots.length; j++) {
        const a = dots[i].dot, b = dots[j].dot;
        let dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy);
        if (d >= R * 2.15) continue;
        if (d < 0.1) { dx = 1; dy = 0.4; d = 1; }
        const m = (R * 2.15 - d) / 2 / d;
        dots[i].dot = [a[0] - dx * m, a[1] - dy * m];
        dots[j].dot = [b[0] + dx * m, b[1] + dy * m];
      }
  return (
    <div className="overflow-hidden rounded-[2rem] bg-atlantic-800">
      <svg viewBox="0 0 1200 1120" className="cmap block w-full" style={{ '--land': '#1d4f7c', '--edge': '#8fdcd2', '--ink': '#fff', '--devon': '#234663' }} role="group" aria-label={`Map: ${title}`}>
        <CoastBase labels={mapLabels()} />
        {line ? <polyline points={line.map(([a, b]) => project(a, b).map((v) => v.toFixed(1)).join(',')).join(' ')} fill="none" stroke="#ffd98a" strokeWidth="6" strokeDasharray="3 14" strokeLinecap="round" strokeLinejoin="round" /> : null}
        {dots.filter((d) => Math.hypot(d.at[0] - d.dot[0], d.at[1] - d.dot[1]) > 6).map((d) => <line key={d.n} x1={d.at[0]} y1={d.at[1]} x2={d.dot[0]} y2={d.dot[1]} stroke="#ffd166" strokeWidth="4" />)}
        {dots.map((d) => (
          <a key={d.n} href={`#pick-${d.n}`} aria-label={`${d.n}. ${d.name}`}>
            <circle cx={d.dot[0]} cy={d.dot[1]} r={R} fill="#ffd166" stroke="#0b1d2e" strokeWidth="4" />
            <text x={d.dot[0]} y={d.dot[1] + 10} textAnchor="middle" style={{ fontSize: 29, fontWeight: 700, fill: '#0b1d2e', stroke: 'none' }}>{d.n}</text>
          </a>
        ))}
      </svg>
    </div>
  );
}
