import Link from 'next/link';
import { drive } from '../lib/driveServer';
import { mins } from '../lib/minutes';

const KEY = { '/beaches/': 'b', '/food-and-drink/': 'f', '/things-to-do/': 't', '/towns/': 'w' };

// "Nearby" list. Under a kilometre we show the distance (you'd walk it); otherwise the drive, nearest by road first.
export default function Nearby({ title, items, base, from }) {
  if (!items?.length) return null;
  const list = items.map((n) => {
    const m = from ? drive(from, `${KEY[base]}/${n.slug}`) : null;
    const walk = n.km < 1;
    return { ...n, by: walk ? n.km : 1 + (m ?? n.km * 1.8), text: walk ? (n.km < 0.1 ? 'next door' : `${Math.round(n.km * 1000 / 50) * 50} m`) : m == null ? `${n.km} km` : `${mins(m)} drive` };
  }).sort((a, b) => a.by - b.by);
  return (
    <div>
      <h3 className="mb-2 font-sans text-[14px] font-medium text-atlantic-950/60">{title}</h3>
      <ul className="divide-y divide-atlantic-950/8 border-t border-atlantic-950/10 text-[15px]">
        {list.map((n) => (
          <li key={n.slug}>
            <Link href={`${base}${n.slug}/`} className="group flex justify-between gap-3 py-2.5 text-atlantic-950 no-underline">
              <span className="font-medium group-hover:text-seaglass-600">{n.name}</span>
              <span className="shrink-0 text-sm tabular-nums text-atlantic-950/60">{n.text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
