import { allTownStats } from '../../lib/townStats';
import ToolHero from '../../components/ToolHero';
import Byline from '../../components/Byline';
import { Container, Sources } from '../../components/Blocks';
import Compare from './Compare';

export const metadata = { alternates: { canonical: '/compare/' }, title: 'Compare Cornish towns and beaches', description: 'Put two or three Cornish towns or beaches side by side: beaches nearby, places to eat, dog rules, lifeguards, parking, stations and drive times.' };

export default function ComparePage() {
  return (
    <>
      <ToolHero crumbs={[['Home', '/'], ['Compare']]} title="This one or that one?" standfirst="Put up to three towns or beaches side by side and see what’s different.">
        <Compare towns={allTownStats().sort((a, b) => a.n.localeCompare(b.n))} />
      </ToolHero>
      <Container className="mt-6">
        <Byline lastChecked="2026-12-31" />
        <Sources sources={[{ label: 'OpenStreetMap (beaches, shops, stations, roads)', url: 'https://www.openstreetmap.org/', licence: 'ODbL' }, { label: 'Cornwall Council (dog rules)', url: 'https://www.cornwall.gov.uk/environment/animal-welfare-and-enforcement/dogs-on-beaches/' }, { label: 'RNLI open data (lifeguards)', url: 'https://rnli.org/find-my-nearest/lifeguarded-beaches' }, { label: 'Google Maps listings, via SerpApi (places to eat, things to do)', url: 'https://www.google.com/maps' }]} lastChecked="2026-12-31" note="“Not mapped” means the map data doesn’t show one, not that there definitely isn’t one." />
      </Container>
    </>
  );
}
