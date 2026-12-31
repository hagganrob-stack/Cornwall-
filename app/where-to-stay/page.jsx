import Link from 'next/link';
import { towns } from '../../lib/data';
import { allTownStats } from '../../lib/townStats';
import STAYS from '../../data/stays.json';
import ToolHero from '../../components/ToolHero';
import Byline from '../../components/Byline';
import { Container, SectionHeading, AuthorBio, Sources } from '../../components/Blocks';
import StayQuiz from './StayQuiz';
import StayFinder from './StayFinder';

export const metadata = { alternates: { canonical: '/where-to-stay/' }, title: 'Where should we stay in Cornwall?', description: `Answer five questions and get three Cornish towns that fit, with the reasons. Plus ${STAYS.length} hotels, B&Bs, campsites and holiday parks to look through.` };

export default function WhereToStay() {
  return (
    <>
      <ToolHero crumbs={[['Home', '/'], ['Where to stay']]} title="Where should we stay?" standfirst="Five quick questions, three places to look at, and the reasons why each one fits.">
        <StayQuiz towns={allTownStats()} />
      </ToolHero>
      <Container className="mt-6">
        <Byline lastChecked="2026-12-31" />
        <section className="mt-16">
          <SectionHeading action={<Link href="/towns/" className="link-arrow !text-base">All {towns.length} town guides →</Link>}>Find a bed</SectionHeading>
          <p className="mb-8 max-w-[66ch] text-[17px] leading-relaxed text-atlantic-950/80">Every hotel, B&amp;B, campsite, holiday park and hostel mapped near our {towns.length} towns. It’s a list, not a recommendation: we haven’t stayed in them, and nobody has paid to be here. Check prices, dates and dog rules on their own sites.</p>
          <div id="places" className="scroll-mt-24" /><StayFinder towns={towns.map((t) => ({ slug: t.slug, name: t.name })).sort((a, b) => a.name.localeCompare(b.name))} />
        </section>
        <AuthorBio />
        <Sources sources={[{ label: 'OpenStreetMap (places to stay, shops, stations, food)', url: 'https://www.openstreetmap.org/', licence: 'ODbL' }, { label: 'RNLI open data (lifeguards)', url: 'https://rnli.org/find-my-nearest/lifeguarded-beaches' }, { label: 'Cornwall Council (dog rules)', url: 'https://www.cornwall.gov.uk/environment/animal-welfare-and-enforcement/dogs-on-beaches/' }, { label: 'Google Maps listings, via SerpApi (places to eat, things to do)', url: 'https://www.google.com/maps' }]} lastChecked="2026-12-31" note="The quiz adds up countable facts, such as beaches within 5 km and places to eat within about 1.2 km. It has no favourites, and it can’t judge atmosphere, hills or views." />
      </Container>
    </>
  );
}
