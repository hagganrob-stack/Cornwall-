import Link from 'next/link';
import ToolHero from './ToolHero';
import Byline from './Byline';
import { Container, AuthorBio, Sources } from './Blocks';
import { PRACTICAL } from '../data/practical';

// One practical guide: header, written part, optional full-width tool or list, sources, and the other guides.
export default function GuidePage({ slug, title, standfirst, children, wide, sources, note }) {
  return (
    <article>
      <ToolHero crumbs={[['Home', '/'], ['Guides', '/guides/'], [title]]} title={title} standfirst={standfirst} />
      <Container className="mt-6">
        <Byline lastChecked="2026-12-31" />
        <div className="prose-copy mt-10">{children}</div>
        {wide}
        <section className="mt-20"><h2 className="mb-5 text-3xl sm:text-4xl">More practical guides</h2><ul className="flex flex-wrap gap-3">{PRACTICAL.filter((p) => p[0] !== slug).map(([s, t]) => <li key={s}><Link href={`/guides/${s}/`} className="pill-link">{t}</Link></li>)}</ul></section>
        <AuthorBio />
        <Sources sources={sources} lastChecked="2026-12-31" note={note} />
      </Container>
    </article>
  );
}
