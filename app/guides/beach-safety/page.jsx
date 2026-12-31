import Link from 'next/link';
import GuidePage from '../../../components/GuidePage';
import { Callout } from '../../../components/Blocks';
import { beaches, isLifeguarded, displayName } from '../../../lib/data';

export const metadata = { alternates: { canonical: '/guides/beach-safety/' }, title: 'Beach safety in Cornwall', description: 'What the flags mean, how rips and tides catch people out, and which beaches have RNLI lifeguards in season.' };
const FLAGS = [['Red over yellow', 'Lifeguards are on duty. Swim and bodyboard between these flags.', ['#d52b1e', '#ffd400']], ['Black and white quarters', 'For surfboards, paddleboards and kayaks. Don’t swim here.', ['#111', '#fff']], ['Red', 'Danger. Stay out of the water.', ['#d52b1e', '#d52b1e']], ['Orange windsock', 'Offshore wind. Don’t use inflatables.', ['#f07c1d', '#f07c1d']]];

export default function Safety() {
  const list = beaches.filter(isLifeguarded).sort((a, b) => displayName(a).localeCompare(displayName(b)));
  return (
    <GuidePage slug="beach-safety" title="Beach safety" standfirst="Five minutes’ reading before the first swim. Then enjoy it."
      sources={[{ label: 'RNLI: beach flags and signs', url: 'https://rnli.org/safety/beach-safety/beach-flags-and-signs' }, { label: 'RNLI: rip currents', url: 'https://rnli.org/safety/know-the-risks/rip-currents' }, { label: 'RNLI: find a lifeguarded beach', url: 'https://rnli.org/find-my-nearest/lifeguarded-beaches' }, { label: 'Cornwall Council: beach safety', url: 'https://www.cornwall.gov.uk/parks-leisure-and-culture/beaches-in-cornwall/beach-safety/' }]}
      note="This is our short summary of widely published advice. Please read the RNLI’s own pages, linked here, as well. The signs and lifeguards on the beach always come first."
      wide={<section className="mt-14"><h2 className="mb-6 text-3xl sm:text-4xl">Beaches with RNLI lifeguards in season</h2><p className="mb-5 max-w-[62ch] text-[16px] text-atlantic-950/75">{list.length} of our beaches appear in the RNLI’s lifeguard data. Dates and hours differ, so check each one.</p><ul className="flex flex-wrap gap-2.5">{list.map((b) => <li key={b.slug}><Link href={`/beaches/${b.slug}/`} className="pill-link">{displayName(b)}</Link></li>)}</ul></section>}>
      <Callout tone="warn" title="If someone’s in trouble">Call 999 and ask for the Coastguard. Don’t go in after them: shout to them to float, and throw something that floats.</Callout>
      <h2>Know the flags</h2>
      <ul className="!list-none !pl-0">{FLAGS.map(([n, d, [a, b]]) => <li key={n} className="flex items-start gap-4 border-t border-atlantic-950/12 py-3.5"><svg viewBox="0 0 48 32" className="mt-1 h-8 w-12 shrink-0 rounded border border-atlantic-950/20" aria-hidden="true"><path d="M0 0h48v32H0z" fill={a} />{n.startsWith('Black') ? <path d="M24 0h24v16H24zM0 16h24v16H0z" fill={b} /> : a !== b ? <path d="M0 16h48v16H0z" fill={b} /> : null}</svg><span><strong>{n}.</strong> {d}</span></li>)}</ul>
      <h2>Rip currents</h2>
      <p>A rip is a strong current running out to sea. It can look like a calm, darker gap between the breaking waves, which is why people choose it. If you’re caught, don’t swim against it. If you can stand, wade. If you can’t, keep hold of your board, swim parallel to the shore until you’re out of it, then head in. Raise a hand and shout for help.</p>
      <h2>If you fall in, or panic</h2>
      <p>Float on your back until the cold shock passes and you can breathe steadily. It feels wrong, and it works. The sea here is cold enough to take your breath away for much of the year.</p>
      <h2>Tides</h2>
      <p>Plenty of Cornish beaches shrink or disappear at high water, and some coves are cut off well before then. Our <Link href="/beaches/">beach pages</Link> show predicted times, which are good for planning a day but not for going round a headland. Ask a lifeguard, or check official tables, and set off back early.</p>
      <h2>Cliffs and harbour walls</h2>
      <p>Don’t sit underneath cliffs or stand near the edge: they fall without warning, especially after rain. Stay off harbour walls and low rocks in big seas.</p>
      <h2>Inflatables</h2>
      <p>Leave them for the pool. A light wind off the land can carry one out faster than you can swim.</p>
      <h2>Sun and stings</h2>
      <p>You can burn on a cloudy day. For a weever fish sting, put the foot in water as hot as the person can bear, testing it first so it doesn’t scald, and ask a lifeguard for help. Wet shoes help you avoid it at low tide.</p>
    </GuidePage>
  );
}
