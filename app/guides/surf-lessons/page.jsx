import Link from 'next/link';
import GuidePage from '../../../components/GuidePage';
import SURF from '../../../data/surf-beaches.json';
import { beachBySlug, displayName, isLifeguarded, townName } from '../../../lib/data';

export const metadata = { alternates: { canonical: '/guides/surf-lessons/' }, title: 'Surf lessons in Cornwall', description: 'Where beginners can learn, surf schools listed by Visit Cornwall, and what to ask before you book.' };
const V = 'https://www.visitcornwall.com/things-to-do/surfing-and-water-sports/';
const SCHOOLS = [
  ['Big Blue Surf School', 'Bude', 'Group, private and one-to-one lessons, including adaptive lessons for disabled people. Says it’s normally open all year.', 'big-blue-surf-school-bude'],
  ['Cornish Surfing', 'Polzeath', 'Lessons at Polzeath, meeting at a farm base with free parking and a minibus to the beach.', 'cornish-surfing'],
  ['Escape Surf School', 'Newquay', 'Beginner to advanced coaching, based above Towan Beach.', 'escape-surf-school'],
  ['Newquay Activity Centre', 'Newquay', 'Surfing alongside coasteering, paddleboarding and kayaking.', 'newquay-activity-centre'],
  ['Cornish Wave', 'Newquay', 'Small groups for surfing, coasteering, kayaking and paddleboarding.', 'cornish-wave'],
];

export default function SurfLessons() {
  const list = Object.keys(SURF).map(beachBySlug).filter(Boolean);
  return (
    <GuidePage slug="surf-lessons" title="Learn to surf" standfirst="You need a gentle day, a soft board and somebody who knows the beach."
      sources={[...SCHOOLS.map(([n, , , s]) => ({ label: `Visit Cornwall: ${n}`, url: V + s })), { label: 'RNLI: surfing safety', url: 'https://rnli.org/safety/choose-your-activity/surfing' }]}
      note="These are schools with a page on Visit Cornwall that we could read. It isn’t a full list or a recommendation, and nobody has paid to be on it."
      wide={<><section className="mt-14"><h2 className="mb-6 text-3xl sm:text-4xl">Surf schools to look up</h2><ul className="grid grid-cols-1 gap-x-12 md:grid-cols-2">{SCHOOLS.map(([n, t, d, s]) => <li key={n} className="border-t border-atlantic-950/12 py-5"><a href={V + s} rel="noopener" target="_blank" className="font-[family-name:var(--font-display)] text-2xl">{n}</a><p className="mt-1 text-[16px]"><strong className="font-medium">{t}.</strong> {d}</p></li>)}</ul></section><section className="mt-14"><h2 className="mb-6 text-3xl sm:text-4xl">Beaches known for surfing</h2><ul className="grid grid-cols-1 gap-x-12 sm:grid-cols-2 lg:grid-cols-3">{list.map((b) => <li key={b.slug} className="border-t border-atlantic-950/12 py-3.5"><Link href={`/beaches/${b.slug}/`} className="text-[17px] font-medium">{displayName(b)}</Link><span className="block text-[15px] text-atlantic-950/70">Near {townName(b.town)}{isLifeguarded(b) ? ', lifeguards in season' : ''}</span></li>)}</ul></section></>}>
      <h2>Where to go</h2>
      <p>The north coast faces the Atlantic and gets most of the waves, so that’s where most of the schools are: Bude, Polzeath, Newquay and along to Gwithian. The south coast is calmer and only works in certain conditions. For a first go, a wide sandy beach with lifeguards beats a famous one. We’ve sorted <Link href="/guides/best-surf-beaches/">the best places to surf by level</Link>.</p>
      <h2>When to go</h2>
      <p>Smaller summer waves are kinder to beginners, but the beaches are at their busiest. September is a good compromise: the sea is close to its warmest and the crowds have thinned. Your school will pick the time to suit the tide, so keep the day flexible.</p>
      <h2>What to ask before you pay</h2>
      <ul>
        <li>How many learners are there to each instructor?</li>
        <li>What’s the youngest age you take, and do children need an adult in the water?</li>
        <li>Are your instructors qualified coaches with a lifesaving award?</li>
        <li>Are the board and wetsuit included, and do you have our sizes?</li>
        <li>What happens if the sea’s too big or too flat?</li>
      </ul>
      <h2>Going without a lesson</h2>
      <p>Bodyboards are cheap to hire and easier to enjoy on day one. Bodyboard between the red and yellow flags, and take a surfboard between the black and white ones. Always wear the leash. Read <Link href="/guides/beach-safety/">our beach safety guide</Link> first, especially the part about rips.</p>
    </GuidePage>
  );
}
