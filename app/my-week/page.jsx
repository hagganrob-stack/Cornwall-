import { towns, latestChecked, beaches } from '../../lib/data';
import { mapLabels } from '../../lib/mapRows';
import Byline from '../../components/Byline';
import { Container } from '../../components/Blocks';
import WeekPlanner from './WeekPlanner';

export const metadata = { alternates: { canonical: '/my-week/' }, title: 'Plan my week in Cornwall', description: 'Build your own seven days in Cornwall: draft a week around your base, move beaches, days out and places to eat between days, and check dog rules and closing days for your dates.' };

export default function MyWeek() {
  return (
    <>
      <WeekPlanner towns={towns.map((t) => ({ slug: t.slug, name: t.name })).sort((a, b) => a.name.localeCompare(b.name))} labels={mapLabels()} />
      <Container className="mt-16">
        <section id="sources" className="border-t border-atlantic-950/10 pt-8">
          <h2 className="text-2xl">How the planner works</h2>
          <div className="mt-4 grid gap-x-12 gap-y-4 text-[16px] leading-relaxed text-atlantic-950/75 md:grid-cols-2">
            <p>A draft picks from the places nearest your base, going a few minutes further by road each day. It chooses medium and large beaches with a photo and a mapped car park. If you’re bringing children it sticks to beaches with RNLI lifeguards in season and toilets nearby. Places to eat have a Google rating of 4.4 or more from at least 100 reviews. It skips anywhere listed as closed that weekday.</p>
            <p>Dog warnings come from Cornwall Council’s dates and hours. With a dog, it only suggests places to eat whose own website welcomes them. Drive times follow the mapped roads at typical speeds, without traffic, and include the Torpoint, King Harry and Bodinnick ferries. Tide times are predictions for the first beach of the day. Closing days come from Google Maps listings and change by season, so check before you set off. Your plan is saved in this browser only.</p>
          </div>
          <Byline lastChecked={latestChecked(beaches)} sourcesHref="/editorial-policy/" className="mt-6" />
        </section>
      </Container>
    </>
  );
}
