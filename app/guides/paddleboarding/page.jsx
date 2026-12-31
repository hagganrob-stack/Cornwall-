import Link from 'next/link';
import ArticlePage, { ArticleTable } from '../../../components/ArticlePage';
import { Callout } from '../../../components/Blocks';
import { beachPick, sightPick, beachPhoto, photo } from '../../../lib/articles';
import { imgSrc } from '../../../lib/data';

const hero = beachPhoto('carbis-bay-beach');
const title = 'The best places to paddleboard in Cornwall';
export const metadata = { title: 'The best places to go paddleboarding in Cornwall', description: 'Ten sheltered places to paddleboard in Cornwall: rivers, calm bays and a lake, with the tide and wind each one needs and where to hire a board.', alternates: { canonical: '/guides/paddleboarding/' }, openGraph: { images: [imgSrc(hero)] } };

const GROUPS = [
  {
    title: 'Rivers and creeks',
    intro: 'The most shelter from wind and waves, but every one of these is tidal. Go around high water, and time it so the flow helps you home.',
    picks: [
      { name: 'Percuil River, St Mawes', lat: 50.1705, lng: -4.9925, img: photo('percuil'), alt: 'Looking up the Percuil River', facts: ['Good for beginners', 'Around high tide'], href: '/towns/st-mawes/', more: ['/towns/st-mawes/', 'More about St Mawes'], text: <p>A quiet, wooded river behind St Mawes, and one of the best places to begin. Stay up the river at first. The water nearer St Mawes is open to an easterly wind.</p> },
      beachPick('loe-beach', { facts: ['Lessons and hire', 'Car park by the beach'], text: <><p>A shingle beach on the Carrick Roads with a watersports centre that teaches paddleboarding. Hire one there, take a lesson, or launch your own.</p><p>Once you’re confident, the Pandora Inn is about 4 km there and back. Keep well clear of moored boats and the ferry.</p></> }),
      beachPick('grebe-beach', { name: 'Helford River, from Durgan', img: photo('helford'), alt: 'Boats moored off Grebe Beach on the Helford', facts: ['Oak woods and coves', 'Small launch fee'], more: ['/beaches/grebe-beach/', 'More about Grebe Beach, next door'], text: <p>Paddle past oak woods and little beaches near Glendurgan and Trebah gardens. A launch fee of £2 has been reported at Durgan. The upper river turns to mud at low water, and Trebah’s own beach doesn’t allow paddleboards.</p> }),
      { name: 'River Fowey, from Lostwithiel', lat: 50.4068, lng: -4.6690, img: photo('fowey-river'), alt: 'The River Fowey near Lostwithiel', facts: ['Three to five hours', 'Near high tide only'], href: '/towns/lostwithiel/', more: ['/towns/lostwithiel/', 'More about Lostwithiel'], text: <p>A longer trip down a wooded river towards the sea. There’s only enough water near high tide, so it takes planning. Go with someone who’s done it, and leave time to get back or arrange a lift from the other end.</p> },
      sightPick('national-trust-cotehele', { name: 'River Tamar, from Cotehele Quay', img: photo('tamar'), alt: 'The River Tamar near Cotehele', facts: ['National Trust slipway', '£2 donation asked'], more: ['/things-to-do/national-trust-cotehele/', 'More about Cotehele'], text: <p>The National Trust lets you launch from the slipway at Cotehele, for a small donation. It asks you to wear the right leash and to stay off the river in an offshore wind. The house and gardens are there for whoever isn’t paddling.</p> }),
      beachPick('the-gannel', { facts: ['Between Newquay and Crantock', 'High tide only'], text: <><p>At high tide the sands behind Crantock fill to make a long, winding river. Set off about an hour and a half before high water on a spring tide, so you drift up and come back as it turns.</p><p>Stay away from the mouth, where the currents are strong. A westerly will blow in your face on the way home.</p></> }),
    ],
  },
  {
    title: 'Calmer bays',
    intro: 'Sea paddling for still days. If there are waves, or the wind’s blowing out to sea, pick a river or stay on the sand.',
    picks: [
      beachPick('maenporth-beach', { img: photo('maenporth'), facts: ['Good for beginners', 'Car park, café and toilets'], text: <p>A sheltered cove near Falmouth with a gentle slope into the water. It’s calm in a westerly, but that same wind blows you out to sea once you leave the shelter of the bay, so stay close in. Boards can be hired at Gyllyngvase, nearer town.</p> }),
      beachPick('carbis-bay-beach', { facts: ['Lifeguards in season', 'Its own train station'], text: <p>Sheltered, sandy and wide, tucked between two headlands next to St Ives. Come early on a still summer morning, before the breeze and the swimmers. Keep away from the Hayle estuary mouth to the east, where the currents are dangerous.</p> }),
      beachPick('porthcurnick', { img: photo('porthcurnick'), facts: ['Slipway', 'Near Portscatho'], text: <p>A small Roseland beach with a slipway, so you don’t have to carry the board far. It faces south-east, away from the usual Atlantic swell.</p> }),
    ],
  },
  {
    title: 'On a lake',
    intro: 'No tide and no waves. Wind still matters.',
    picks: [
      { name: 'Siblyback Lake, Bodmin Moor', lat: 50.5106, lng: -4.4888, img: photo('siblyback'), facts: ['No tide', 'Hire on site', 'Café and toilets'], text: <><p>The simplest place to learn: boards for hire, or launch your own, with a café and a play area beside the water. Parking is £2 for an hour, £3 for three or £6 for the day.</p><p>Part of the path round the lake has been closed since November 2026, but that doesn’t affect the paddling. <a href="https://www.swlakestrust.org.uk/siblyback" rel="noopener" target="_blank">Check with the lake</a> before you travel in winter.</p></> },
    ],
  },
];
const all = GROUPS.flatMap((g) => g.picks);
const TIDE = ['Around high tide', 'Any, but easier near high', 'Mid to high', 'Close to high', 'Around high tide', 'Up to 1½ hours before high', 'Any', 'Any', 'Any', 'No tide'];
const WATCH = ['Easterly wind near St Mawes', 'Moored boats and wash from the ferry', 'Mud in the upper river', 'Running out of water', 'Offshore wind, river flow', 'Currents at the mouth', 'Westerly once you’re out of the bay', 'Currents by the Hayle estuary', 'Swell from the south or east', 'Wind across open water'];

export default function Page() {
  return (
    <ArticlePage slug="paddleboarding" title={title} image={hero} standfirst="Ten places with some shelter, and the tide and wind you need for each."
      answer={<><p>If you’re new to it, go to Siblyback Lake, or up the Percuil River near St Mawes around high tide.</p><p>On the sea, choose Maenporth or Carbis Bay on a still morning.</p></>}
      criteria={<>
        <p>We looked for shelter first: rivers, lakes and bays that face away from the Atlantic. Then we checked that there’s a proper place to launch, and that at least one published guide or the landowner recommends it for paddling.</p>
        <p>We left out surf beaches, places where paddleboards aren’t allowed, and popular routes that pass Pedn Vounder, where the way down is closed. We haven’t paddled all of these ourselves.</p>
      </>}
      groups={GROUPS}
      before={<Callout tone="warn" title="The wind is the danger">A breeze blowing off the land makes the sea look flat and carries you out faster than you can paddle back. If it’s blowing out to sea, don’t launch. In trouble, stay with your board and call 999 for the Coastguard.</Callout>}
      sources={[
        { label: 'RoSPA: stand-up paddleboarding safety', url: 'https://www.rospa.com/water-safety/stand-up-paddle-boarding' },
        { label: 'British Canoeing: choosing the right leash (PDF)', url: 'https://padstow-harbour.co.uk/wp-content/uploads/2022/12/SUP-SAFETY-Choosing-the-right-leash.pdf' },
        { label: 'RNLI: stand-up paddleboarding', url: 'https://rnli.org/safety/choose-your-activity/stand-up-paddle-boarding' },
        { label: 'Cool of the Wild: paddleboarding in Cornwall', url: 'https://coolofthewild.com/paddle-boarding-in-cornwall/' },
        { label: 'Great British Life: places to paddleboard in Cornwall', url: 'https://greatbritishlife.co.uk/magazines/cornwall/23459937.10-best-places-paddleboard-cornwall' },
        { label: 'National Trust: getting on the Tamar from Cotehele Quay', url: 'https://www.nationaltrust.org.uk/visit/cornwall/cotehele/getting-onto-the-river-tamar-from-cotehele-quay' },
        { label: 'South West Lakes Trust: Siblyback', url: 'https://www.swlakestrust.org.uk/siblyback' },
        { label: 'Visit Cornwall: Carbis Bay', url: 'https://www.visitcornwall.com/things-to-do/beaches/carbis-bay-beach' },
      ]}
      note="Fees and hire change, so check before you travel. This is a planning guide, not a safety briefing: we couldn’t check the RNLI’s page automatically, so please read it yourself.">
      <h2>All ten at a glance</h2>
      <ArticleTable caption="General guidance. Local tide tables and people who know the water come first." head={['Place', 'Best tide', 'Watch out for']} rows={all.map((p, i) => [p.name, TIDE[i], WATCH[i]])} />
      <h2>The right leash for the water</h2>
      <p>This is the part people get wrong. A leash keeps you with your board, but the wrong one can trap you if it snags in moving water.</p>
      <ul>
        <li><strong>Lakes, sea bays and slow, deep rivers:</strong> an ankle or calf leash.</li>
        <li><strong>Tidal rivers and estuaries:</strong> a quick-release leash on a waist belt, so you can let go in one pull. That covers all six rivers above.</li>
        <li><strong>White water:</strong> not a place for a holiday paddle.</li>
      </ul>
      <h2>Before you launch</h2>
      <ul>
        <li>Check the wind for the whole time you’ll be out, not just now.</li>
        <li>Look up high and low water. Our <Link href="/beaches/">beach pages</Link> show predicted times for planning.</li>
        <li>Wear a buoyancy aid, and dress for the water rather than the air.</li>
        <li>Keep your phone in a waterproof pouch, on you and not on the board.</li>
        <li>Go with somebody, and tell someone ashore when you’ll be back.</li>
        <li>Give seals and nesting birds plenty of room. See <Link href="/guides/where-to-see-seals/">how to watch seals well</Link>.</li>
      </ul>
      <h2>Do you need a licence?</h2>
      <p>It depends on the water. Some harbours, landowners and lakes charge a launch fee or ask you to register, so look for a sign at the slipway or ring the harbour office.</p>
    </ArticlePage>
  );
}
