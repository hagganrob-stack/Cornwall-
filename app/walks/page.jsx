import { walks, walkPath, hm, LEVELS } from '../../lib/walks';
import { regionBySlug } from '../../lib/data';
import { project } from '../../lib/projection';
import { mapLabels } from '../../lib/mapRows';
import ToolHero from '../../components/ToolHero';
import Byline from '../../components/Byline';
import { Container, AuthorBio, Sources } from '../../components/Blocks';
import WalkFinder from './WalkFinder';
import { WALK_SOURCES } from './sources';

export const metadata = { alternates: { canonical: '/walks/' }, title: 'Coast path walks in Cornwall', description: `${walks.length} walks on Cornwall’s stretch of the South West Coast Path, with the distance, the climb, the beaches you pass and where to eat.` };

export default function Walks() {
  const rows = walks.map((w) => ({
    slug: w.slug, name: w.name, href: walkPath(w), km: w.km, miles: w.miles, up: w.up, time: hm(w.mins), level: w.level, levelName: LEVELS[w.level], region: regionBySlug(w.region).name, profile: w.profile.filter((_, i) => i % 2 === 0),
    beaches: w.beaches.length, pub: w.pubs[0]?.p.name || null, train: null,
    d: w.line.filter((_, i, a) => i % 5 === 0 || i === a.length - 1).map(([la, ln]) => project(la, ln).map((n) => n.toFixed(1)).join(' ')).join('L'),
  }));
  return (
    <>
      <ToolHero crumbs={[['Home', '/'], ['Walks']]} title="Follow the coast" standfirst={`${walks.length} walks along the South West Coast Path, from an hour’s stroll to a proper day out. Pick one by how far, and how hilly.`}>
        <WalkFinder walks={rows} labels={mapLabels()} />
      </ToolHero>
      <Container className="mt-6">
        <Byline lastChecked="2026-12-31" />
        <div className="prose-copy mt-10">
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
