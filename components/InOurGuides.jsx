import Link from 'next/link';
import { articlesAbout } from '../data/articles';

// Links from a place's page back to the articles that feature it. `about` looks like 'b/fistral-beach'.
export default function InOurGuides({ about }) {
  const list = articlesAbout(about);
  if (!list.length) return null;
  return (
    <section className="mt-14">
      <h2 className="mb-4 text-3xl sm:text-4xl">Read more in our guides</h2>
      <ul className="grid grid-cols-1 gap-x-10 sm:grid-cols-2">
        {list.map(([s, t, d]) => <li key={s} className="border-t border-atlantic-950/12 py-4"><Link href={`/guides/${s}/`} className="font-[family-name:var(--font-display)] text-xl">{t}</Link><span className="mt-1 block text-[15px] text-atlantic-950/70">{d}</span></li>)}
      </ul>
    </section>
  );
}
