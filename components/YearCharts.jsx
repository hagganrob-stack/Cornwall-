import Link from 'next/link';

// Three small charts, one measure each, twelve bars apiece. Every bar links to its month and says its own value.
const SERIES = [
  { k: 'max', title: 'Average daytime high', unit: '°C', say: (v) => `${v.toFixed(1)}°C`, fill: '#ff8f73' },
  { k: 'sun', title: 'Hours of sunshine', unit: ' hours', say: (v) => `${v} hours`, fill: '#ffd166' },
  { k: 'rain', title: 'Rainfall', unit: ' mm', say: (v) => `${v} mm`, fill: '#8fdcd2' },
];
export default function YearCharts({ months, current }) {
  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
      {SERIES.map((s) => {
        const top = Math.max(...months.map((m) => m[s.k]));
        const pick = current ?? months.findIndex((m) => m[s.k] === top);
        return (
          <figure key={s.k}>
            <figcaption className="text-[17px] font-medium">{s.title}</figcaption>
            <ol className="mt-3 flex h-44 items-end gap-0.5 border-b border-white/30">
              {months.map((m, i) => (
                <li key={m.slug} className="h-full flex-1">
                  <Link href={`/months/${m.slug}/`} aria-label={`${m.name}: ${s.say(m[s.k])}`} className="group relative flex h-full flex-col justify-end text-white no-underline hover:text-white">
                    <span className={`pointer-events-none absolute left-1/2 z-10 -translate-x-1/2 rounded-full bg-atlantic-950 px-2 py-0.5 text-[13px] whitespace-nowrap tabular-nums ${i === pick ? '' : 'opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'}`} style={{ bottom: `calc(${(m[s.k] / top) * 78}% + 6px)` }}>{s.say(m[s.k])}</span>
                    <span className="block rounded-t-[4px] transition-opacity group-hover:opacity-100" style={{ height: `${(m[s.k] / top) * 78}%`, background: s.fill, opacity: current == null || i === current ? 1 : 0.4 }} />
                  </Link>
                </li>
              ))}
            </ol>
            <div className="mt-1.5 flex gap-0.5 text-center text-[13px] text-white/80" aria-hidden="true">{months.map((m) => <span key={m.slug} className="flex-1">{m.name[0]}</span>)}</div>
          </figure>
        );
      })}
    </div>
  );
}
export function YearTable({ months }) {
  return (
    <details className="mt-8 text-[15px]">
      <summary className="cursor-pointer py-2 font-medium">See the figures as a table</summary>
      <div className="overflow-x-auto"><table className="mt-3 w-full min-w-[560px] text-left tabular-nums"><thead><tr>{['Month', 'Daytime high', 'Sunshine', 'Rain', 'Daylight mid-month', 'Beaches with a dog ban'].map((h) => <th key={h} className="py-2 pr-4 font-medium">{h}</th>)}</tr></thead><tbody>{months.map((m) => <tr key={m.slug} className="border-t border-current/20"><th scope="row" className="py-2 pr-4 font-medium">{m.name}</th><td>{m.max.toFixed(1)}°C</td><td>{m.sun} hours</td><td>{m.rain} mm</td><td>{Math.round(m.light)} hours</td><td>{m.bans}</td></tr>)}</tbody></table></div>
    </details>
  );
}
