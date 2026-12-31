import Link from 'next/link';
import { walks, walkPath, hm, LEVELS } from '../../lib/walks';
import { regionBySlug } from '../../lib/data';
import { project } from '../../lib/projection';
import { mapLabels } from '../../lib/mapRows';
import ToolHero from '../../components/ToolHero';
import Byline from '../../components/Byline';
import { Container, AuthorBio, Sources } from '../../components/Blocks';
import WalkFinder from './WalkFinder';
import { WALK_SOURCES } from './sources';

export const metadata = { alternates: { canonical: '/walks/' }, title: `Coastal walks in Cornwall: ${walks.length} routes compared`, description: `${walks.length} coastal walks in Cornwall on the South West Coast Path, sorted by distance and climb, with maps, the beaches you pass and where to eat.` };

export default function Walks() {
  const rows = walks.map((w) => ({
    slug: w.slug, name: w.name, href: walkPath(w), km: w.km, miles: w.miles, up: w.up, time: hm(w.mins), level: w.level, levelName: LEVELS[w.level], region: regionBySlug(w.region).name, profile: w.profile.filter((_, i) => i % 2 === 0),
    beaches: w.beaches.length, pub: w.pubs[0]?.p.name || null, train: null,
    d: w.line.filter((_, i, a) => i % 5 === 0 || i === a.length - 1).map(([la, ln]) => project(la, ln).map((n) => n.toFixed(1)).join(' ')).join('L'),
  }));
  return (
    <>
      <ToolHero crumbs={[['Home', '/'], ['Walks']]} title="Coastal walks in Cornwall" standfirst={`${walks.length} walks along the South West Coast Path, from an hour’s stroll to a proper day out. Pick one by how far, and how hilly.`}>
        <WalkFinder walks={rows} labels={mapLabels()} />
      </ToolHero>
      <Container className="mt-6">
        <Byline lastChecked="2026-12-31" />
        <div className="prose-copy mt-10">
          <h2>How to choose</h2>
          <p>Look at the climb before the distance. The coast path drops into every valley and climbs out again, so three hilly miles can take as long as five flat ones.</p>
          <ul>
            <li><strong>Easier</strong> walks are up to 5.5 km with no more than 130 m of climbing. Good for a morning, or with children: try <Link href="/walks/swanpool-to-maenporth/">Swanpool to Maenporth</Link>.</li>
            <li><strong>Moderate</strong> walks take half a day or more. <Link href="/walks/st-agnes-to-porthtowan/">St Agnes to Porthtowan</Link> has beaches and engine houses.</li>
            <li><strong>Strenuous</strong> walks are long, steep or both. Go only if you already like hills: <Link href="/walks/crackington-haven-to-boscastle/">Crackington Haven to Boscastle</Link> is one.</li>
          </ul>
          <p>Want us to narrow it down? Read <Link href="/guides/best-walks/">our pick of the best walks</Link>, or head inland for <Link href="/guides/bodmin-moor-walks/">walks on Bodmin Moor</Link>.</p>
          <h2>Before you set off</h2>
          <p>These are one-way walks, because that’s how the coast path works. Either walk there and back, or sort out a bus, train or lift for the return. Paths get moved after cliff falls, so check the <a href="https://www.southwestcoastpath.org.uk/walk-coast-path/south-west-coast-path-national-trail/route-changes/" rel="noopener" target="_blank">current route changes</a> on the day.</p>
          <p>Stay back from the edge, keep dogs on a lead near cliffs and livestock, and carry water. Many stretches have no shelter, no phone signal and nowhere to stop.</p>
        </div>
        <AuthorBio />
        <Sources sources={WALK_SOURCES} lastChecked="2026-12-31" note="Distances follow the mapped path and climbs come from a 50 m height grid, so small dips and steps are smoothed out: expect a little more climbing than we show. We haven’t walked every route ourselves." />
      </Container>
    </>
  );
}
