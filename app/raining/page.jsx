import Link from 'next/link';
import { towns } from '../../lib/data';
import ToolHero from '../../components/ToolHero';
import Byline from '../../components/Byline';
import { Container, Sources } from '../../components/Blocks';
import RainyNow from './RainyNow';

export const metadata = { alternates: { canonical: '/raining/' }, title: 'It’s raining, now what?', description: 'Indoor places near you in Cornwall that are listed as open right now, nearest by road first, plus somewhere warm to eat.' };

export default function Raining() {
  return (
    <>
      <ToolHero crumbs={[['Home', '/'], ['Things to do', '/things-to-do/'], ['It’s raining']]} title="It’s raining. Now what?" standfirst="Say roughly where you are and we’ll show what’s indoors, open and close.">
        <RainyNow towns={towns.map((t) => ({ slug: t.slug, name: t.name })).sort((a, b) => a.name.localeCompare(b.name))} />
      </ToolHero>
      <Container className="mt-6">
        <Byline lastChecked="2026-11-02" />
        <p className="mt-8 max-w-[66ch] text-[17px] leading-relaxed text-atlantic-950/80">Opening hours come from Google Maps listings and change with the season, bank holidays and last-entry times. Ring ahead, or check the website, before you drive anywhere. Planning ahead instead? See <Link href="/things-to-do/rainy-day/">every rainy-day idea in Cornwall</Link>.</p>
        <Sources sources={[{ label: 'Google Maps listings, via SerpApi (hours and categories)', url: 'https://www.google.com/maps' }, { label: 'OpenStreetMap (roads used for drive times)', url: 'https://www.openstreetmap.org/', licence: 'ODbL' }]} lastChecked="2026-11-02" note="Your location is used in your browser to find the nearest town and isn’t sent to us." />
      </Container>
    </>
  );
}
