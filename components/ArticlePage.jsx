import Link from 'next/link';
import Hero from './Hero';
import Photo from './Photo';
import JsonLd from './JsonLd';
import ArticleMap from './ArticleMap';
import { Container, AuthorBio, Sources } from './Blocks';
import { ARTICLES, ARTICLE_DATE } from '../data/articles';
import { articleLd } from '../lib/seo';

// A longer article: photo header, a direct answer, how the picks were chosen, a numbered map,
// then the picks in groups. `groups` is [{ title, intro, picks: [{ name, href, img, lat, lng, facts, text, more }] }].
export default function ArticlePage({ slug, title, standfirst, image, answer, criteria, groups, before, children, sources, note }) {
  let n = 0;
  const numbered = groups.map((g) => ({ ...g, picks: g.picks.map((p) => ({ ...p, n: ++n })) }));
  const all = numbered.flatMap((g) => g.picks);
  const path = `/guides/${slug}/`;
  return (
    <article>
      <JsonLd data={articleLd({ title, description: standfirst, path, image, date: ARTICLE_DATE, picks: all })} />
      <Hero crumbs={[['Home', '/'], ['Guides', '/guides/'], [ARTICLES.find((a) => a[0] === slug)[1]]]} lastChecked={ARTICLE_DATE} image={image} title={title} standfirst={standfirst} lat={50.4} lng={-4.9} />
      <Container className="mt-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)]">
          <div>
            <div className="max-w-[58ch] space-y-5 font-[family-name:var(--font-display)] text-[1.5rem] leading-[1.45] text-atlantic-950 sm:text-[1.6rem]">{answer}</div>
            <div className="mt-8 max-w-[66ch] rounded-3xl bg-seaglass-100 p-6 sm:p-7">
              <h2 className="text-2xl">How we chose</h2>
              <div className="mt-2 space-y-3 text-[16px] leading-relaxed text-atlantic-950/85">{criteria}</div>
            </div>
          </div>
          <div>
            <ArticleMap picks={all} title={title} />
            <ol className="mt-5 grid grid-cols-1 gap-x-6 text-[15px] sm:grid-cols-2">
              {all.map((p) => <li key={p.n}><a href={`#pick-${p.n}`} className="flex gap-2.5 py-1.5 text-atlantic-950 no-underline hover:text-seaglass-600"><span className="w-5 shrink-0 text-right font-semibold tabular-nums">{p.n}</span>{p.name}</a></li>)}
            </ol>
          </div>
        </div>
        {before ? <div className="prose-copy mt-14">{before}</div> : null}
        {numbered.map((g) => (
          <section key={g.title} className="mt-20">
            <h2 className="text-4xl sm:text-5xl">{g.title}</h2>
            {g.intro ? <p className="mt-3 max-w-[62ch] text-[17px] leading-relaxed text-atlantic-950/80">{g.intro}</p> : null}
            <ol className="mt-10 space-y-14">
              {g.picks.map((p) => (
                <li key={p.n} id={`pick-${p.n}`} className={`scroll-mt-24 ${p.img ? 'grid grid-cols-1 items-start gap-6 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-10' : ''}`}>
                  {p.img ? <Photo image={p.img} alt={p.alt || p.name} rounded="rounded-3xl" sizes="(min-width: 768px) 45vw, 100vw" /> : null}
                  <div className={p.img ? '' : 'border-t border-atlantic-950/12 pt-8'}>
                    <h3 className="flex gap-3 text-3xl sm:text-[2.2rem]"><span className="text-seaglass-600 tabular-nums">{p.n}.</span><span>{p.href ? <Link href={p.href} className="text-atlantic-950 no-underline hover:text-seaglass-600">{p.name}</Link> : p.name}</span></h3>
                    {p.facts?.length ? <ul className="mt-3 flex flex-wrap gap-2">{p.facts.filter(Boolean).map((f) => <li key={f} className="chip !text-[14px]">{f}</li>)}</ul> : null}
                    <div className="mt-4 max-w-[62ch] space-y-3 text-[17px] leading-relaxed text-atlantic-950/85">{p.text}</div>
                    {p.more || p.href ? <p className="mt-4"><Link href={p.href || p.more[0]} className="link-arrow !text-base">{p.more?.[1] || `More about ${p.name}`} →</Link></p> : null}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        ))}
        {children ? <div className="prose-copy mt-20">{children}</div> : null}
        <section className="mt-20"><h2 className="mb-5 text-3xl sm:text-4xl">Read next</h2><ul className="flex flex-wrap gap-3">{ARTICLES.filter((a) => a[0] !== slug).map(([s, t]) => <li key={s}><Link href={`/guides/${s}/`} className="pill-link">{t}</Link></li>)}</ul></section>
        <AuthorBio />
        <Sources sources={sources} lastChecked={ARTICLE_DATE} note={note} />
      </Container>
    </article>
  );
}

// A table that scrolls inside its own box on small screens. rows: arrays of cells, first cell is the row heading.
export function ArticleTable({ caption, head, rows }) {
  return (
    <div className="not-prose my-8 overflow-x-auto rounded-3xl ring-1 ring-atlantic-950/12" tabIndex={0} role="region" aria-label={caption}>
      <table className={`w-full text-left text-[15px] ${head.length > 2 ? 'min-w-[640px]' : ''}`}>
        <caption className="px-5 pt-4 pb-2 text-left text-[15px] text-atlantic-950/70">{caption}</caption>
        <thead><tr className="border-b border-atlantic-950/15">{head.map((h) => <th key={h} scope="col" className="px-5 py-3 font-semibold">{h}</th>)}</tr></thead>
        <tbody className="divide-y divide-atlantic-950/10">{rows.map((r, i) => <tr key={i}>{r.map((c, j) => (j ? <td key={j} className="px-5 py-3 align-top">{c}</td> : <th key={j} scope="row" className="px-5 py-3 align-top font-medium">{c}</th>))}</tr>)}</tbody>
      </table>
    </div>
  );
}
