import Link from 'next/link';
import Feature, { Stop, Prose, Quote, Note, Notebook } from '../../../components/Feature';
import { ArticleTable } from '../../../components/ArticlePage';
import { townPhoto, beachPhoto, beachShot, photo } from '../../../lib/articles';
import { townBySlug, beachBySlug, attractionBySlug } from '../../../lib/data';
import { drive } from '../../../lib/driveServer';
import { hm } from '../../../lib/walks';
import { coverOf } from '../../../lib/features';
import { imgSrc } from '../../../lib/data';

const SLUG = 'cornwall-road-trip';
const hero = coverOf(SLUG);
export const metadata = { title: 'A Cornwall road trip: seven days round the edge', description: 'A seven-day Cornwall road trip that follows the coast from the Tamar to Land’s End and back to Bude, with drive times, ferries, tolls, parking and where to stop.', alternates: { canonical: '/guides/cornwall-road-trip/' }, openGraph: { images: [imgSrc(hero)] } };

// Each day's stops in order; drive times come from the site's own table and fail the build if a stop is missing.
const AT = { w: townBySlug, b: beachBySlug, t: attractionBySlug };
const DAYS = [
  ['w/torpoint', 'w/cawsand', 'w/looe', 'w/polperro', 'w/fowey'],
  ['w/fowey', 'w/charlestown', 'w/mevagissey', 'w/portloe', 'w/st-mawes', 'w/falmouth'],
  ['w/falmouth', 'w/gweek', 'w/coverack', 'w/cadgwith', 'b/kynance-cove', 'w/porthleven', 'w/penzance'],
  ['w/penzance', 'w/mousehole', 'b/porthcurno', 'b/sennen-cove', 'w/st-just', 'w/zennor', 'w/st-ives'],
  ['w/st-ives', 't/national-trust-godrevy', 'w/st-agnes', 'w/newquay', 'w/porthcothan', 'w/padstow'],
  ['w/padstow', 'w/wadebridge', 'w/port-isaac', 'w/tintagel', 'w/boscastle', 'w/crackington-haven', 'w/bude'],
  ['w/bude', 'w/launceston', 'w/saltash'],
];
const where = (k) => { const [a, s] = k.split('/'); const p = AT[a](s); if (!p) throw new Error(`Road trip stop missing: ${k}`); return p; };
const time = (d) => { let m = 0; for (let i = 1; i < d.length; i++) { const x = drive(d[i - 1], d[i]); if (x == null) throw new Error(`No drive time ${d[i - 1]} to ${d[i]}`); m += x; } return Math.round(m / 5) * 5; };
const MINS = DAYS.map(time);
const line = DAYS.flat().filter((k, i, a) => k !== a[i - 1]).map((k) => { const p = where(k); return [p.lat, p.lng]; });
const day = (name, key, img, href) => { const p = where(key); return { name, lat: p.lat, lng: p.lng, img, href }; };
const picks = [
  day('The Tamar to Fowey', 'w/polperro', townPhoto('polperro', 1), '/towns/fowey/'),
  day('Fowey to Falmouth', 'w/st-mawes', townPhoto('st-mawes', 0), '/towns/falmouth/'),
  day('The Lizard to Penzance', 'b/kynance-cove', beachShot('kynance-cove', 2), '/towns/penzance/'),
  day('Round Land’s End to St Ives', 'w/st-just', photo('b3306-fields'), '/towns/st-ives/'),
  day('The surf coast to Padstow', 'w/st-agnes', beachPhoto('godrevy-beach'), '/towns/padstow/'),
  day('The Atlantic Highway to Bude', 'w/boscastle', townPhoto('crackington-haven', 2), '/towns/bude/'),
  day('Morwenstow and home', 'w/bude', photo('morwenstow'), '/towns/launceston/'),
];
const know = (i, sleep, ...more) => [['Driving', `About ${hm(MINS[i])}, without stops`], ['Sleep', sleep], ...more];

export default function Page() {
  return (
    <Feature slug={SLUG} title="A Cornwall road trip, seven days round the edge" image={hero} picks={picks} line={line} mapTitle="Seven days, clockwise"
      deck="Three ferries, one toll, a great many tractors. How to follow the coast from the Tamar to Bude without meeting the A30 more than you have to."
      lede={<>
        <p>You can drive the length of Cornwall in under two hours, and people do, and what they see is a dual carriageway and the back of a caravan. The interesting way takes a week. It goes round the outside.</p>
        <p>This isn’t a race, or one of those trips where you photograph the car. It’s small roads with grass up the middle, ferries that pull themselves across the river on chains, and a new harbour every time you’ve got hungry. Some days you’ll cover forty miles. You’ll feel as if you’ve been to four countries.</p>
        <p>We should be honest, because of what this site’s called: we think most people have a better week by staying put. But if you’re a person who always wants to know what’s round the headland, you’re not going to listen, so here’s how to do it well.</p>
      </>}
      quick={<>
        <p><strong>The route:</strong> in by the Torpoint Ferry, along the south coast to Penzance, round Land’s End, and back up the north coast to Bude.</p>
        <p><strong>Only got a day?</strong> Do <a href="#pick-4">day four</a>, from Penzance round to St Ives. <strong>Got three?</strong> Days three, four and five.</p>
        <p><strong>Rather not pack every morning?</strong> Try <Link href="/weeks/">a week from one base</Link>.</p>
      </>}
      sources={[
        { label: 'Tamar Crossings: tolls and Torpoint Ferry times', url: 'https://www.tamarcrossings.org.uk/' },
        { label: 'King Harry Ferry: prices', url: 'https://www.falriver.co.uk/ferries/king-harry-ferry/prices-and-tickets' },
        { label: 'King Harry Ferry: history', url: 'https://www.falriver.co.uk/ferries/king-harry-ferry/history' },
        { label: 'Bodinnick Ferry: fares and times', url: 'https://ctomsandson.co.uk/bodinnick-ferry/ferry-fares/' },
        { label: 'Wikipedia: Bodinnick', url: 'https://en.wikipedia.org/wiki/Bodinnick' },
        { label: 'Polperro Community Council', url: 'https://polperrocommunitycouncil.gov.uk/news' },
        { label: 'Visit Cornwall: the Roseland', url: 'https://www.visitcornwall.com/roseland-peninsula' },
        { label: 'Visit Cornwall: the Lizard', url: 'https://www.visitcornwall.com/lizard-peninsula' },
        { label: 'Wikipedia: B3306', url: 'https://en.wikipedia.org/wiki/B3306_road' },
        { label: 'RAC: Atlantic Highway', url: 'https://www.rac.co.uk/drive/travel/uk-road-trips/atlantic-highway-uk-travel-guide/' },
        { label: 'GOV.UK: Highway Code, single-track roads', url: 'https://www.gov.uk/guidance/the-highway-code/general-rules-techniques-and-advice-for-all-drivers-and-riders-103-to-158' },
        { label: 'Cornwall Council: motorhome parking', url: 'https://www.cornwall.gov.uk/transport-parking-and-streets/parking/motorhome-parking/' },
        { label: 'Cornwall Council: electric vehicle charging', url: 'https://www.cornwall.gov.uk/evcharging' },
      ]}
      note="Fares and timetables were right on 31 December 2026. Drive times are our own estimates and don’t allow for traffic, ferries or getting stuck behind a hay trailer.">

      <Stop p={picks[0]} n={1} layout="wide" title="The Tamar to Fowey" deck="Arrive by water, like everybody used to" caption="Polperro, where the car stays at the top."
        know={know(0, 'Fowey', ['Ferries', 'Torpoint, then Bodinnick'], ['Cost', 'Torpoint free going in; Bodinnick £7'], ['Lunch', 'Kingsand or Looe'], ['Don’t', 'Drive into Polperro'])} more={['/towns/fowey/', 'Staying in Fowey']}>
        <p>Everyone else goes over the bridge. You want the <strong>Torpoint Ferry</strong>, which has been hauling itself across the Tamar on chains since the 1830s. It takes six minutes, it runs all day and all night, and going into Cornwall it’s free. They only charge you to leave, which tells you what they think of the alternative.</p>
        <p>Turn left for the Rame peninsula, the corner that everyone misses. <Link href="/towns/kingsand/">Kingsand</Link> and <Link href="/towns/cawsand/">Cawsand</Link> are two villages leaning on one another, and lanes run on along the clifftops with the whole of Whitsand Bay below you. Then <Link href="/towns/looe/">Looe</Link> for chips, and <Link href="/towns/polperro/">Polperro</Link>, whose council would like you to switch off your sat nav before it does something you’ll both regret. Park at the entrance and walk.</p>
        <p>Finish on the <strong>Bodinnick Ferry</strong>. It holds fifteen cars, comes every ten or fifteen minutes, and drops you into Fowey by the front door. Look up at the hill while you wait. In 1644 a cannonball meant for Charles I came over it and is said to have killed a fisherman instead.</p>
      </Stop>

      <Stop p={picks[1]} n={2} title="Fowey to Falmouth" deck="Slow lanes and a floating bridge" caption="St Mawes, with the ferry coming in."
        know={know(1, 'Falmouth', ['Ferry', 'King Harry, £8 a car. Every 20 minutes'], ['Lunch', 'Mevagissey, or Portloe'], ['Height limit', '12 ft 3 in'], ['Detour', 'The Lost Gardens of Heligan'])} more={['/towns/falmouth/', 'Staying in Falmouth']}>
        <p>There are tall ships in <Link href="/towns/charlestown/">Charlestown</Link> some days and film crews on others. <Link href="/towns/mevagissey/">Mevagissey</Link> is what you’d draw if someone asked you to draw a harbour. After that the main road gives up, and so should you: this is the Roseland, which has nothing to do with roses. It’s from <em>ros</em>, the Cornish for a promontory.</p>
        <p>It’s all high hedges and sudden sea. <Link href="/towns/portloe/">Portloe</Link> is a crack in the cliff with a village in it. <Link href="/towns/st-mawes/">St Mawes</Link> has a small perfect castle. You can see Falmouth from there, about two miles off across the water, and by road it’s the best part of an hour.</p>
        <p>Unless you take the <strong>King Harry Ferry</strong>, which slides across the river between oak woods on chains 270 metres long. Before 1889 it was a man with a boat. A gentleman’s horse rode across. A farmer’s horse had to swim. Below the crossing you may see great empty ships moored in the trees, waiting for work.</p>
      </Stop>

      <Stop p={picks[2]} n={3} layout="flip" title="The Lizard to Penzance" deck="The bottom of Britain, by the wrong road" caption="Kynance Cove."
        know={know(2, 'Penzance or Mousehole', ['Lunch', 'Cadgwith, or a pasty on the point'], ['Kynance', 'Go early or late, near low tide'], ['Big vans', 'Not at Lizard Point car park'])} more={['/towns/penzance/', 'Staying in Penzance']}>
        <p>There’s a straight road to the Lizard. Ignore it. Go round by the head of the Helford at <Link href="/towns/gweek/">Gweek</Link>, where there are <Link href="/guides/where-to-see-seals/#pick-6">seals</Link>, and then into the lanes on the east side. They were laid out by somebody following a cow. Over Goonhilly it’s all heath and enormous satellite dishes, and then you’re down among the thatch at <Link href="/towns/coverack/">Coverack</Link> and <Link href="/towns/cadgwith/">Cadgwith</Link>.</p>
        <p>In the churchyard at St Keverne are more than four hundred people drowned on this coast. It’s a good place to stop for a minute before you go and admire the view.</p>
        <p><Link href="/beaches/kynance-cove/">Kynance</Link> is the one on all the calendars. It’s at its best near low tide, when there’s a beach, and the car park isn’t big. Come in the late afternoon, when everybody’s leaving with sand in their ears. Then follow the bay round through <Link href="/towns/porthleven/">Porthleven</Link>, with St Michael’s Mount getting bigger in the windscreen.</p>
      </Stop>

      <Stop p={picks[3]} n={4} layout="wide" title="Round Land’s End to St Ives" deck="If you only do one day, do this" caption="From the B3306, between the moor and the sea." aspect="aspect-[4/3] sm:aspect-[2/1]"
        know={know(3, 'St Ives, or St Just if you’d like quiet', ['The road', 'B3306, 13 miles'], ['Lunch', 'Sennen, or a pub in Zennor'], ['Go', 'Clear evening, sun behind you'], ['Not after', 'Heavy rain'])} more={['/towns/st-ives/', 'Staying in St Ives']}>
        <p>Start in <Link href="/towns/mousehole/">Mousehole</Link>, before the cars. Then <Link href="/beaches/porthcurno/">Porthcurno</Link>, where the sand’s white, the water’s an unlikely blue and there’s a theatre cut into the cliff above. <Link href="/beaches/sennen-cove/">Sennen</Link> is the end of the road and has better sand than Land’s End does. You’re allowed to skip Land’s End.</p>
        <p>From <Link href="/towns/st-just/">St Just</Link>, pick up the <strong>B3306</strong>. It’s only thirteen miles long, and it’s been called one of the greatest driving roads in the country. The moor comes down on your right in a heap of boulders. On your left are tiny green fields with walls as thick as they’re high, and then nothing, and then sea. It bends round farmyards. There’ll be a cow.</p>
        <p>Don’t hurry. There’s a stone tomb on the hill older than the pyramids, a <Link href="/guides/best-pubs/#pick-6">yellow pub</Link> you can see from a mile off, and Zennor, with its mermaid. Try to come over the last rise in the evening, when St Ives is lying there below you with its lights coming on, thinking about parking.</p>
      </Stop>

      <Quote by={<>What Wikipedia’s contributors, not a group given to gushing, say of the B3306</>}>“Often considered one of the greatest driving roads in the United Kingdom.”</Quote>

      <Stop p={picks[4]} n={5} title="The surf coast to Padstow" deck="Sand in the footwell from here on" caption="Godrevy, at the far end of St Ives Bay."
        know={know(4, 'Padstow, or Harlyn for the beach', ['Swim', 'Porthcothan, or any of them'], ['Look down', 'Seals at Mutton Cove'], ['Lunch', 'St Agnes'], ['Skip', 'Newquay, if time’s short and you don’t surf'])} more={['/towns/padstow/', 'Staying in Padstow']}>
        <p>Three miles of beach, a lighthouse, and a cliff with <Link href="/guides/where-to-see-seals/#pick-1">seals under it</Link>. That’s <Link href="/things-to-do/national-trust-godrevy/">Godrevy</Link>, and it isn’t even lunchtime. The road north runs along the clifftop past Hell’s Mouth, which is a cliff, and lives up to it.</p>
        <p>At <Link href="/towns/st-agnes/">St Agnes</Link>, get out and walk to <Link href="/things-to-do/wheal-coates/">Wheal Coates</Link>, the ruined engine house that’s on every tea towel. It’s better than the tea towel. After Newquay you want the coast road again, the B3276, which goes up and down like a fairground ride and hands you a new beach at the bottom of each hill: Watergate, Mawgan Porth, <Link href="/towns/porthcothan/">Porthcothan</Link>. Stop at whichever one’s got a space.</p>
        <p>Then Padstow, and dinner. You’ll have booked.</p>
      </Stop>

      <Stop p={picks[5]} n={6} layout="wide" title="The Atlantic Highway to Bude" deck="Grand name. Mind the tractor" caption="Crackington Haven from the air."
        know={know(5, 'Bude or Boscastle', ['The road', 'A39, but leave it often'], ['Lunch', 'Port Isaac'], ['Tide', 'Matters at Tintagel, for Merlin’s Cave'], ['Book', 'Tintagel Castle'])} more={['/towns/bude/', 'Staying in Bude']}>
        <p>Somebody in marketing named the A39 the Atlantic Highway. For much of it you can’t see the Atlantic at all. The trick is to treat it as a corridor and keep opening doors.</p>
        <p>First door: <Link href="/towns/port-isaac/">Port Isaac</Link>, for crab and <Link href="/guides/doc-martin-locations/">a grumpy doctor</Link>. Second: <Link href="/towns/tintagel/">Tintagel</Link>, where the castle’s on a rock, the bridge is very high, and King Arthur was almost certainly not born, though don’t say so in the gift shops. Third: <Link href="/towns/boscastle/">Boscastle</Link>, a harbour bent like an elbow so the sea can’t get a proper swing at it. Fourth, down an improbable lane: <Link href="/towns/crackington-haven/">Crackington Haven</Link>, where the cliffs have been folded up like laundry.</p>
        <p>You’ll get to <Link href="/towns/bude/">Bude</Link> in time for the sunset. It’s flat, it’s friendly, and there’s sand at the end of the street. After Tintagel your knees will be grateful.</p>
      </Stop>

      <Stop p={picks[6]} n={7} layout="flip" title="Morwenstow and home" deck="One more thing before the bridge" caption="On the cliff at Morwenstow."
        know={know(6, 'Your own bed', ['First', 'Morwenstow, north of Bude, and back'], ['Lunch', 'The Bush Inn, or Launceston'], ['Toll', '£3 over the Tamar Bridge'], ['Last stop', 'The free bridge visitor centre, 10 to 4'])} more={['/towns/launceston/', 'More about Launceston']}>
        <p>Before you turn for home, go up. In the top corner of Cornwall is <strong>Morwenstow</strong>: a church, a tearoom, a <Link href="/guides/best-pubs/#pick-12">pub</Link>, and a path out to a hut on the cliff. A Victorian vicar, Robert Hawker, built it out of timber from wrecks. He buried the sailors in his churchyard, and sat out there to write. The National Trust looks after it now, and it’s the best seat in the county.</p>
        <p>Then inland to <Link href="/towns/launceston/">Launceston</Link>, where the castle has a last look at you, and over the Tamar. It’ll cost you three pounds. You’ve had a week. It’s cheap.</p>
      </Stop>

      <Prose title="How to meet a tractor">
        <p>You’ll be fine. The rule on a single-track lane is that you pull into a passing place on your left, or wait opposite one that’s on your right. Whoever’s going uphill has priority. If there’s nowhere to go, somebody reverses, and local custom is that it’s whoever’s nearer a gap. It’s often you. Everybody waves.</p>
        <p>Practise reversing before you come. Fold your mirrors in. Never park in a passing place, however good the view, and if you’ve hired something the size of a bread van, think again about days two and three.</p>
      </Prose>

      <Notebook title="The glovebox">
        <ArticleTable caption="Our own estimates of time at the wheel, with every stop above included. Allow a good deal more in August." head={['Day', 'Route', 'Driving', 'Sleep']} rows={picks.map((p, i) => [i + 1, <a key={i} href={`#pick-${i + 1}`}>{p.name}</a>, hm(MINS[i]), ['Fowey', 'Falmouth', 'Penzance', 'St Ives', 'Padstow', 'Bude', 'Home'][i]])} />
        <ArticleTable caption="Car prices on 31 December 2026." head={['Crossing', 'Single', 'How often', 'Good to know']} rows={[
          ['Torpoint Ferry', 'Free into Cornwall, £3 out', 'Every 10 to 15 minutes by day, half-hourly at night', 'Runs all year, day and night'],
          ['Bodinnick Ferry', '£7, or £12 return', 'Every 10 to 15 minutes', 'No cars on Christmas Day, Boxing Day or New Year’s Day. Stops in the evening'],
          ['King Harry Ferry', '£8, or £12 day return', 'Every 20 minutes', 'Starts later on Sundays. Last winter boat about 7.20pm'],
          ['Tamar Bridge', 'Free into Cornwall, £3 out', 'Always', 'Cards accepted'],
        ]} />
        <h3>In a campervan</h3>
        <p>You can’t just pull up anywhere for the night. The Council allows sleeping between 11pm and 8am only in the car parks that say so, only if you’ve got a toilet on board, and with a separate ticket. The rules were being looked at again in 2026, so check. Campers pay more on the ferries, and long ones can ground on the King Harry ramp.</p>
        <h3>In an electric car</h3>
        <p>The Council has more than 200 charge points in its car parks, and its rapid ones take contactless. Lizard Point has four. Charge while you’re having lunch, and don’t arrive at Land’s End on two per cent.</p>
        <Note title="When to go"><p>May, June or September. You’ll get on the ferries, you’ll find somewhere to park, and the hedges will be doing something. In August, set off early and stop by three.</p></Note>
        <h3>How we planned it</h3>
        <p>We kept each day to a sensible amount of driving, ended each night somewhere with a choice of places to eat, and went clockwise so the biggest scenery comes in the second half. We haven’t driven the whole loop in one go ourselves. To build your own version, start with <Link href="/my-week/">My week</Link>.</p>
      </Notebook>
    </Feature>
  );
}
