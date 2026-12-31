// What grey seals are doing, month by month. Bars run from a start month to an end month (0 = January).
const M = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
export default function SealYear({ rows }) {
  return (
    <figure className="my-10 rounded-3xl bg-atlantic-900 p-6 text-white sm:p-8">
      <figcaption className="text-[1.5rem] leading-snug font-[family-name:var(--font-display)]">A grey seal’s year</figcaption>
      <div className="mt-5 grid grid-cols-12 text-center text-[13px] text-white/60" aria-hidden="true">{M.map((m, i) => <span key={i}>{m}</span>)}</div>
      <ul className="mt-2 space-y-4">
        {rows.map((r) => (
          <li key={r.name}>
            <div className="relative grid h-4 grid-cols-12 overflow-hidden rounded-full bg-white/10" aria-hidden="true">{r.spans.map(([a, b]) => <span key={a} className="h-4 rounded-full" style={{ gridColumn: `${a + 1} / ${b + 2}`, gridRow: 1, background: r.color }} />)}</div>
            <p className="mt-1.5 text-[16px]"><strong className="font-semibold">{r.name}</strong> <span className="text-white/75">{r.when}. {r.text}</span></p>
          </li>
        ))}
      </ul>
    </figure>
  );
}
