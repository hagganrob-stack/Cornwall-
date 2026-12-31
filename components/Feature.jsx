import Link from 'next/link';
import Image from 'next/image';
import Hero from './Hero';
import JsonLd from './JsonLd';
import ArticleMap from './ArticleMap';
import FeatureCards from './FeatureCards';
import { Credit } from './Photo';
import { Container, AuthorBio, Sources } from './Blocks';
import { ARTICLES, ARTICLE_DATE } from '../data/articles';
import { articleLd } from '../lib/seo';
import { imgSrc } from '../lib/data';

// The magazine layout for our longer features.
//   picks     the places, in reading order: [{ name, href, lat, lng }]. They are numbered for the map.
//   lede      opening paragraphs; the first one gets a drop cap
//   quick     the short answer, for people in a hurry
//   children  <Stop>, <Prose>, <Quote>, <Note>, <Spread>… in whatever order the story needs
export default function Feature({ slug, title, deck, image, lede, quick, picks, mapTitle = 'Where we’re going', line, map, children, sources, note }) {
  const all = picks.map((p, i) => ({ ...p, n: i + 1 }));
  const path = `/guides/${slug}/`;
  const [, short, , , minutes] = ARTICLES.find((a) => a[0] === slug);
  return (
    <article className="feature">
      <JsonLd data={articleLd({ title, description: deck, path, image, date: ARTICLE_DATE, picks: all })} />
      <Hero crumbs={[['Home', '/'], ['Guides', '/guides/'], [short]]} lastChecked={ARTICLE_DATE} image={image} title={title} standfirst={deck} lat={50.4} lng={-4.9}>
        {minutes ? <p className="text-[15px] text-white/80">{minutes} minute read</p> : null}
      </Hero>
      <Container className="mt-14 sm:mt-20">
        <div className="lede mx-auto max-w-[43rem]">{lede}</div>
      </Container>
      <section id="map" className="mt-16 scroll-mt-16 bg-atlantic-900 py-14 text-white sm:py-20">
        <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
          {map || <ArticleMap picks={all} title={title} line={line} />}
          <div>
            <h2 className="text-3xl text-white sm:text-4xl">In a hurry?</h2>
            <div className="mt-4 max-w-[52ch] space-y-3 text-[17px] leading-relaxed text-white/85 [&_a]:text-white">{quick}</div>
            <h3 className="mt-9 text-xl text-white">{mapTitle}</h3>
            <ol className={`mt-3 grid grid-cols-1 gap-x-8 text-[16px] ${all.length > 7 ? 'sm:grid-cols-2' : ''}`}>
              {all.map((p) => <li key={p.n} className="border-t border-white/15"><a href={`#pick-${p.n}`} className="flex gap-3 py-2.5 text-white no-underline hover:text-seaglass-300"><span className="w-5 shrink-0 text-right font-semibold text-sun-300 tabular-nums">{p.n}</span>{p.name}</a></li>)}
            </ol>
          </div>
        </Container>
      </section>
      <Container>
        {children}
        <section className="mt-24">
          <h2 className="mb-8 text-3xl sm:text-4xl">Read next</h2>
          <FeatureCards slugs={nextUp(slug)} />
        </section>
        <AuthorBio />
        <Sources sources={sources} lastChecked={ARTICLE_DATE} note={note} />
      </Container>
    </article>
  );
}
const nextUp = (slug) => { const s = ARTICLES.map((a) => a[0]), i = s.indexOf(slug); return [1, 2, 3].map((k) => s[(i + k * 3) % s.length]).filter((x, k, a) => x !== slug && a.indexOf(x) === k); };

const Pic = ({ image, alt, caption, aspect, sizes, className = '' }) => (
  <figure className={className}>
    <div className={`relative overflow-hidden rounded-3xl bg-sand-100 ${aspect}`}><Image src={imgSrc(image)} alt={alt || image.title || ''} fill sizes={sizes} className="object-cover" /></div>
    <figcaption className="mt-2.5 flex flex-wrap items-baseline gap-x-3 text-[14px] leading-snug text-atlantic-950/70">{caption ? <span>{caption}</span> : null}<Credit image={image} className="text-[12px]" /></figcaption>
  </figure>
);

// The practical bits, in a quiet list beside the story. rows: [label, value]; empty values are skipped.
export function Know({ rows, children }) {
  return (
    <div className="text-[15px]">
      {children}
      <dl>{rows.filter((r) => r && r[1]).map(([k, v]) => <div key={k} className="grid grid-cols-[6.2rem_minmax(0,1fr)] gap-3 border-t border-atlantic-950/12 py-2.5"><dt className="text-atlantic-950/60">{k}</dt><dd className="leading-snug">{v}</dd></div>)}</dl>
    </div>
  );
}

// One place in the story. layout: 'side' (photo and facts stay in view beside the text), 'flip' (same, other side),
// 'wide' (photo across the page, or beside the facts when the file is too small to stretch), 'plain' (no photo). `p` is a numbered pick.
export function Stop({ p, n, title, deck, know, extra, layout = 'side', caption, alt, img = p.img, more, children, aspect }) {
  const head = (
    <header>
      <h2 className="text-[2.5rem] sm:text-[3.4rem]">{title || p.name}</h2>
      {deck ? <p className="mt-3 max-w-[34ch] font-[family-name:var(--font-display)] text-[1.45rem] leading-snug text-seaglass-600 italic sm:text-[1.65rem]">{deck}</p> : null}
    </header>
  );
  const link = more || (p.href ? [p.href, `More about ${p.name}`] : null);
  const rail = <div>{know ? <Know rows={know}>{extra}</Know> : extra}{link ? <p className="mt-4"><Link href={link[0]} className="link-arrow !text-[15px]">{link[1]} →</Link></p> : null}</div>;
  const dot = <a href="#map" aria-label={p.lat == null ? `Round ${n}, back to the list` : `Number ${n} on the map`} className="mb-4 inline-grid h-9 w-9 place-items-center rounded-full bg-sun-300 text-[16px] font-bold text-atlantic-950 no-underline tabular-nums hover:bg-sun-500 hover:text-atlantic-950">{n}</a>;
  const body = <div className="feature-copy mt-7">{children}</div>;
  if (layout === 'wide' && !(img?.width >= 1200))
    return (
      <section id={`pick-${n}`} className="mt-24 grid scroll-mt-20 grid-cols-1 gap-10 sm:mt-32 lg:grid-cols-[minmax(0,1fr)_18.5rem] lg:gap-20">
        <div className="min-w-0 max-w-[48rem]"><Pic image={img} alt={alt || p.name} caption={caption} aspect="aspect-[4/3] sm:aspect-[3/2]" sizes="(min-width: 1024px) 768px, 100vw" /><div className="mt-10 max-w-[43rem]">{dot}{head}{body}</div></div>
        <div className="lg:sticky lg:top-24 lg:self-start">{rail}</div>
      </section>
    );
  if (layout === 'wide')
    return (
      <section id={`pick-${n}`} className="mt-24 scroll-mt-20 sm:mt-32">
        <Pic image={img} alt={alt || p.name} caption={caption} aspect={aspect || 'aspect-[4/3] sm:aspect-[21/9]'} sizes="(min-width: 1280px) 1216px, 100vw" />
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_18.5rem] lg:gap-20">
          <div className="max-w-[43rem]">{dot}{head}{body}</div>
          <div className="lg:pt-14">{rail}</div>
        </div>
      </section>
    );
  if (layout === 'plain' || !img)
    return (
      <section id={`pick-${n}`} className="mt-24 grid scroll-mt-20 grid-cols-1 gap-10 border-t border-atlantic-950/12 pt-12 sm:mt-28 lg:grid-cols-[minmax(0,1fr)_18.5rem] lg:gap-20">
        <div className="max-w-[43rem]">{dot}{head}{body}</div>
        <div className="lg:pt-14">{rail}</div>
      </section>
    );
  const flip = layout === 'flip';
  return (
    <section id={`pick-${n}`} className={`mt-24 grid scroll-mt-20 grid-cols-1 gap-10 sm:mt-32 lg:gap-16 ${flip ? 'lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]' : 'lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]'}`}>
      <div className={`lg:sticky lg:top-24 lg:self-start ${flip ? 'lg:order-2' : ''}`}>
        <Pic image={img} alt={alt || p.name} caption={caption} aspect={aspect || 'aspect-[4/3]'} sizes="(min-width: 1024px) 540px, 100vw" />
        <div className="mt-6 hidden lg:block">{rail}</div>
      </div>
      <div className="max-w-[43rem]">{dot}{head}{body}<div className="mt-8 lg:hidden">{rail}</div></div>
    </section>
  );
}

// Running text between places.
export const Prose = ({ title, children, className = '' }) => (
  <section className={`mx-auto mt-24 max-w-[43rem] sm:mt-28 ${className}`}>{title ? <h2 className="mb-5 text-[2.2rem] sm:text-[2.8rem]">{title}</h2> : null}<div className="feature-copy">{children}</div></section>
);

// Somebody else's words, exactly as written, with where they come from.
export const Quote = ({ children, by }) => (
  <figure className="mx-auto mt-24 max-w-4xl sm:mt-28">
    <blockquote className="font-[family-name:var(--font-display)] text-[1.9rem] leading-[1.25] text-atlantic-950 italic sm:text-[2.7rem]">{children}</blockquote>
    <figcaption className="mt-5 text-[16px] text-atlantic-950/70">{by}</figcaption>
  </figure>
);

// A small story to one side of the main one: a legend, a word of Cornish, a bit of history.
export const Note = ({ title, children }) => (
  <aside className="my-9 rounded-3xl bg-sand-100 p-6 sm:p-7"><h3 className="text-[1.45rem]">{title}</h3><div className="mt-2 space-y-3 text-[17px] leading-relaxed text-atlantic-950/85">{children}</div></aside>
);

// A big photo with nothing else going on.
export const Spread = ({ image, alt, caption }) => <Pic image={image} alt={alt} caption={caption} aspect="aspect-[4/3] sm:aspect-[21/9]" sizes="(min-width: 1280px) 1216px, 100vw" className="mt-24 sm:mt-32" />;

// Three small photos in a row, for a change of pace. shots: [{ image, alt, caption }]
export const Strip = ({ shots }) => <div className="mt-20 grid grid-cols-1 gap-6 sm:mt-28 sm:grid-cols-3">{shots.map((x) => <Pic key={x.caption} {...x} aspect="aspect-[4/3]" sizes="(min-width: 1280px) 390px, (min-width: 640px) 33vw, 100vw" />)}</div>;

// The notebook at the back: tables, checklists and how we chose.
export const Notebook = ({ title = 'The notebook', children }) => (
  <section className="mt-28 rounded-[2rem] bg-white p-6 ring-1 ring-atlantic-950/10 sm:mt-36 sm:p-12"><h2 className="text-[2.4rem] sm:text-[3.2rem]">{title}</h2><div className="feature-copy notebook mt-6">{children}</div></section>
);
