import Link from 'next/link';

// Short themed lists above a long roundup, so nobody has to scroll through every card.
export default function PlaceLists({ title, intro, lists }) {
  return (
    <section className="mt-12">
      <h2 className="text-3xl sm:text-4xl">{title}</h2>
      {intro ? <div className="mt-3 max-w-[66ch] space-y-3 text-[17px] leading-relaxed text-atlantic-950/80">{intro}</div> : null}
      <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2">
        {lists.map(([h, text, items]) => (
          <div key={h} className="border-t-2 border-seaglass-500 pt-4">
            <h3 className="text-2xl">{h}</h3>
            <p className="mt-1.5 text-[16px] leading-relaxed text-atlantic-950/75">{text}</p>
            <ul className="mt-3 flex flex-wrap gap-2">{items.map(([n, href]) => <li key={href}><Link href={href} className="pill-link">{n}</Link></li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export function PillRow({ title, items }) {
  return (
    <section className="mt-14">
      <h2 className="text-3xl sm:text-4xl">{title}</h2>
      <ul className="mt-5 flex flex-wrap gap-2.5">{items.map(([n, href]) => <li key={href}><Link href={href} className="pill-link">{n}</Link></li>)}</ul>
    </section>
  );
}
