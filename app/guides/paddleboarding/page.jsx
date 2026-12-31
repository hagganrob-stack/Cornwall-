import Link from 'next/link';
import Feature, { Stop, Prose, Quote, Note, Notebook } from '../../../components/Feature';
import { ArticleTable } from '../../../components/ArticlePage';
import { Callout } from '../../../components/Blocks';
import { beachPick, sightPick, photo } from '../../../lib/articles';
import { coverOf } from '../../../lib/features';
import { imgSrc } from '../../../lib/data';

const SLUG = 'paddleboarding';
const hero = coverOf(SLUG);
export const metadata = { title: 'The best places to go paddleboarding in Cornwall', description: 'Ten sheltered places to paddleboard in Cornwall: creeks, calm bays and a lake, with the tide and wind each one needs, where to hire, and what you’ll float past.', alternates: { canonical: '/guides/paddleboarding/' }, openGraph: { images: [imgSrc(hero)] } };

const picks = [
  { name: 'Percuil River, St Mawes', lat: 50.1705, lng: -4.9925, img: photo('percuil'), href: '/towns/st-mawes/' },
  beachPick('loe-beach'),
  beachPick('grebe-beach', { name: 'Helford River, from Durgan', img: photo('helford') }),
  { name: 'River Fowey, to Lostwithiel', lat: 50.4068, lng: -4.669, img: photo('fowey-river'), href: '/towns/lostwithiel/' },
  sightPick('national-trust-cotehele', { name: 'River Tamar, from Cotehele', img: photo('tamar') }),
  beachPick('the-gannel'),
  beachPick('maenporth-beach', { img: photo('maenporth') }),
  beachPick('carbis-bay-beach'),
  beachPick('porthcurnick', { img: photo('porthcurnick') }),
  { name: 'Siblyback Lake', lat: 50.5106, lng: -4.4888, img: photo('siblyback'), href: '/towns/liskeard/' },
];
const TIDE = ['Around high', 'Any, but easier near high', 'Most, near the mouth', 'Close to high', 'Around high', 'Up to 1½ hours before high', 'Any', 'Any', 'Any', 'No tide'];
const WATCH = ['Easterly wind near St Mawes', 'Moored boats and wash from the ferry', 'Mud in the upper river', 'Running out of water', 'Offshore wind, river flow', 'Currents at the mouth', 'Westerly once you’re out of the bay', 'Currents by the Hayle estuary', 'Swell from the south or east', 'Wind across open water'];
const know = (i, ...more) => [['Tide', TIDE[i]], ['Watch for', WATCH[i]], ...more];

export default function Page() {
  return (
    <Feature slug={SLUG} title="The best places to paddleboard in Cornwall" image={hero} picks={picks} mapTitle="Ten quiet launches"
      deck="Forget the surf. The good stuff’s round the back: oak woods, egrets, a pub with a pontoon and a creek that went on honeymoon."
      lede={<>
        <p>Cornwall has two coasts, and most visitors know about the loud one. The other is on the inside. Behind the harbours, the sea turns off its engine and slides up between the trees for miles, into creeks so quiet that you can hear a fish change its mind.</p>
        <p>You can’t drive to most of it, and walking only gets you glimpses. But stand on a large floating ironing board, holding a stick, and the whole place opens. Herons ignore you. Boats you couldn’t afford go by at eye level. You’re doing about two miles an hour, and it’s plenty.</p>
        <p>The one thing nobody mentions in the shop is that these places keep hours. The tide lets you in and the tide shuts the door. Get that right and the rest is balance.</p>
      </>}
      quick={<>
        <p><strong>Never done it?</strong> Start on <a href="#pick-10">Siblyback Lake</a>, which has no tide and hires boards, or have a lesson at <a href="#pick-2">Loe Beach</a>.</p>
        <p><strong>Want the lovely one?</strong> Take the <a href="#pick-1">Percuil River</a> at high water, or the <a href="#pick-3">Helford</a> from Durgan.</p>
        <p><strong>By the sea,</strong> choose <a href="#pick-8">Carbis Bay</a> early on a still morning.</p>
      </>}
      sources={[
        { label: 'Cool of the Wild: paddleboarding in Cornwall', url: 'https://coolofthewild.com/paddle-boarding-in-cornwall/' },
        { label: 'Great British Life: places to paddleboard in Cornwall', url: 'https://greatbritishlife.co.uk/magazines/cornwall/23459937.10-best-places-paddleboard-cornwall' },
        { label: 'Fal River: picnic spots around St Mawes', url: 'https://www.falriver.co.uk/blog/3958-top-5-kayak-and-picnic-spots-around-st-mawes' },
        { label: 'The Pandora Inn: our history', url: 'https://www.pandorainn.com/about/our-history/' },
        { label: 'Wikipedia: HMS Pandora', url: 'https://en.wikipedia.org/wiki/HMS_Pandora_(1779)' },
        { label: 'Helford Marine Conservation Group: eelgrass', url: 'https://helfordmarineconservation.co.uk/eelgrass/' },
        { label: 'Fowey Harbour Heritage: Daphne du Maurier’s wedding', url: 'https://www.foweyharbourheritage.org.uk/their-story.php?pid=16' },
        { label: 'dumaurier.org: Frenchman’s Creek', url: 'https://www.dumaurier.org/menu_page.php?id=103' },
        { label: 'BBC Countryfile: Daphne du Maurier’s Cornwall', url: 'https://www.countryfile.com/go-outdoors/discover-daphne-du-mauriers-cornwall' },
        { label: 'Fowey Harbour: exploring upstream', url: 'https://foweyharbour.co.uk/upstream-exploring/' },
        { label: 'Fowey: other local authors', url: 'https://www.fowey.co.uk/other-local-authors' },
        { label: 'National Trust: getting on the Tamar from Cotehele Quay', url: 'https://www.nationaltrust.org.uk/visit/cornwall/cotehele/getting-onto-the-river-tamar-from-cotehele-quay' },
        { label: 'National Historic Ships: Shamrock', url: 'https://www.nationalhistoricships.org.uk/register/665/shamrock' },
        { label: 'South West Coast Path: the Gannel', url: 'https://www.southwestcoastpath.org.uk/walksdb/483/printable/' },
        { label: 'Cornish Bird: the legend of the Crake', url: 'https://cornishbirdblog.com/the-legend-of-the-crake-the-haunting-of-the-river-gannel/' },
        { label: 'Wikipedia: Ben Asdale', url: 'https://en.wikipedia.org/wiki/Ben_Asdale' },
        { label: 'South West Lakes Trust: Siblyback', url: 'https://www.swlakestrust.org.uk/siblyback' },
        { label: 'RoSPA: stand-up paddleboarding safety', url: 'https://www.rospa.com/water-safety/stand-up-paddle-boarding' },
        { label: 'British Canoeing: choosing the right leash (PDF)', url: 'https://padstow-harbour.co.uk/wp-content/uploads/2022/12/SUP-SAFETY-Choosing-the-right-leash.pdf' },
        { label: 'RNLI: stand-up paddleboarding', url: 'https://rnli.org/safety/choose-your-activity/stand-up-paddle-boarding' },
      ]}
      note="Fees and hire change, so check before you travel. This is a planning guide, not a safety briefing: we couldn’t check the RNLI’s page automatically, so please read it yourself.">

      <div className="mx-auto mt-16 max-w-[43rem]"><Callout tone="warn" title="The wind is the danger">A breeze blowing off the land makes the sea look flat and carries you out faster than you can paddle back. If it’s blowing out to sea, don’t launch. In trouble, stay with your board and call 999 for the Coastguard.</Callout></div>

      <Prose title="Up the creeks"><p>These are the sheltered ones, and the reason to come. Every one is tidal. Go around high water, and time it so that the river’s helping you when your arms have stopped.</p></Prose>

      <Stop p={picks[0]} n={1} layout="wide" title="The Percuil River" deck="Where the kingfishers are, if you’re quiet" caption="Looking up the Percuil River."
        know={know(0, ['Launch', 'By the boatyard, in light wind'], ['Parking', 'Parish car park, paid'], ['Good for', 'Beginners'])} more={['/towns/st-mawes/', 'More about St Mawes']}>
        <p>St Mawes has the castle, the ferry and the expensive jumpers. Behind it, where nobody’s looking, a river goes wandering off into the Roseland with trees down to the water on either side.</p>
        <p>It’s about as kind a place to begin as you’ll find. Launch by the boatyard at high water and turn upstream, away from the open harbour. Herons stand about in the shallows like men waiting for a bus. If something electric blue goes past at knee height, that was the kingfisher.</p>
        <p>In summer you may also find yourself above a barrel jellyfish. They’re the size of a dustbin lid and look like something that ought to have a lampshade over it. Admire it, and stay standing up.</p>
      </Stop>

      <Stop p={picks[1]} n={2} title="Loe Beach and the Pandora" deck="Two and a half miles, with a pint in the middle" caption="Loe Beach, on the Carrick Roads."
        know={know(1, ['Learn', 'Lessons and hire on the beach'], ['Distance', 'About 4 km to the Pandora and back'], ['The pub', 'Shut 4 to 31 January 2027'])}>
        <p>There’s a watersports centre on the shingle here, so you can turn up with nothing but swimming things. Once you’ve got the hang of it, you’ll want somewhere to go, and there’s a very good somewhere. Two kilometres away, up Restronguet Creek, is a thatched pub at the water’s edge.</p>
        <p>The Pandora is named after a ship that had a dreadful time. HMS <em>Pandora</em> was sent to the Pacific to catch the mutineers from the <em>Bounty</em>. She found fourteen of them, and shut them in a cell on deck that the crew called Pandora’s Box. Then she hit the Great Barrier Reef and sank. Her captain is reputed to have come home and bought the inn, though “reputed” is doing some heavy lifting there.</p>
        <p>Give the moorings and the ferry plenty of room. And have the pint after the paddle rather than halfway, or make it a small one.</p>
        <Note title="Old rules, still good"><p>The oyster boats on the Fal work under sail and oar. Engines have been banned on the beds since the 1860s, which makes this one of the last fisheries of its kind. So you won’t be the slowest thing on the water.</p></Note>
      </Stop>

      <Stop p={picks[2]} n={3} layout="flip" title="The Helford, from Durgan" deck="Over the meadow, towards Frenchman’s Creek" caption="Boats off Grebe Beach, next to Durgan."
        know={know(2, ['Parking', 'Bosveal, then a ten-minute walk'], ['Launch fee', '£2 has been reported'], ['Not allowed', 'Paddleboards at Trebah’s beach'])} more={['/beaches/grebe-beach/', 'More about Grebe Beach, next door']}>
        <p>Durgan is a handful of cottages at the bottom of a garden. It’s close enough to the river mouth that you can launch at most states of the tide, and then you’ve got oak woods, little beaches and water the colour of a wine bottle.</p>
        <p>Look down as you go. You may be floating over a meadow. Eelgrass is the only British flowering plant that grows in the sea, and there’s a bed of it between Durgan and Toll Point. Don’t stand on it, and don’t drop an anchor there.</p>
        <p>Upriver on the far bank is Frenchman’s Creek. In 1932 Daphne du Maurier went to her wedding by boat, on the early tide, and then sailed round here with her new husband for their honeymoon. She later gave it a novel with a pirate in it, which she called the only romantic one she ever wrote.</p>
        <p>It’s a long way for a beginner. It also empties. One writer paddled for 45 minutes to see it, “only to find the tide was too low to access the creek”. If you go, go with someone who knows the river, on a rising tide.</p>
      </Stop>

      <Stop p={picks[3]} n={4} title="The Fowey, to Lostwithiel" deck="A day trip to a port that lost its sea" caption="The river near Lostwithiel."
        know={know(3, ['Time', 'Three to five hours'], ['Needs', 'A big tide, over about 4.5 m'], ['Set off', 'Two hours before high, from Fowey'], ['Good for', 'People who’ve done it before'])} more={['/towns/lostwithiel/', 'More about Lostwithiel']}>
        <p>This is the expedition. You leave Fowey with the tide coming in behind you, slip past the docks and the big ships, and then the valley closes round and it’s all trees. There’s one of the largest heronries in Cornwall at Penpol. One kayaker counted eighteen egrets in a single tree, which must have looked like washing.</p>
        <p>At the end is Lostwithiel, which used to be the river’s main port. Then the tin streamers up on the moor washed so much waste into the water that the river filled up and the ships stopped coming. The tide still visits. It just doesn’t stay long, and nor should you. Above Wiseman’s Reach the river dries out completely at low water.</p>
        <p>Kenneth Grahame wrote some of the letters that became <em>The Wind in the Willows</em> on notepaper from the Fowey Hotel. People like to say that Ratty lived up the creek at Lerryn. There’s no proof, and the Thames has a claim as well, but messing about in boats is definitely the local religion.</p>
      </Stop>

      <Stop p={picks[4]} n={5} layout="flip" title="The Tamar, from Cotehele" deck="Quay, slipway, cake" caption="The Tamar near Cotehele."
        know={know(4, ['Launch', 'National Trust slipway'], ['Cost', '£2 donation asked'], ['For the rest', 'House and gardens'])} more={['/things-to-do/national-trust-cotehele/', 'More about Cotehele']}>
        <p>On one side of you is Cornwall and on the other’s Devon, so you can spend the morning leaving the country and coming back. The Trust lets you launch from the old quay for a small donation. It asks you to use the right leash and to stay ashore if the wind’s against you.</p>
        <p>The sailing barge at the quay is <em>Shamrock</em>, built in 1899. She’s beautiful now, and she’s come up in the world: she first worked carrying manure, and ended up as a floating scrap store in Plymouth before she was rescued in the 1970s.</p>
      </Stop>

      <Stop p={picks[5]} n={6} layout="wide" title="The Gannel" deck="Newquay’s quiet side, with something in it" caption="The upper reaches of the Gannel."
        know={know(5, ['Where', 'Between Newquay and Crantock'], ['Wind', 'A westerly is in your face going home'], ['Dusk', 'Curlews, up to 500'])}>
        <p>For most of the day it’s a lot of sand with a trickle in it. Then a big spring tide comes in, and for an hour or two there’s a river, wide and winding and glassy. Start about ninety minutes before high water and it’ll carry you up. When it turns, it’ll bring you back.</p>
        <p>They used to run a port this way. Cargo came ashore at the mouth and floated inland on barges with the flood, and ten schooners were built on these banks in the nineteenth century.</p>
        <p>Stay well up from the mouth, where the currents are dangerous. And think about being off the water before dark. There’s a creature here called the Gannel Crake, which nobody has ever seen. It only screams. One account describes it as “a thousand voices pent up in misery”. It might be a bird. As many as five hundred curlews come in to roost here at dusk, and we’d like it to be them.</p>
      </Stop>

      <Quote by={<>What the Helford’s conservation group says about eelgrass</>}>“The only British flowering plant to be found growing in the sea.”</Quote>

      <Prose title="Out in the bays"><p>Sea paddling is for still days. If there are waves, or the wind’s blowing out, pick a river or stay on the sand and be glad you did.</p></Prose>

      <Stop p={picks[6]} n={7} title="Maenporth" deck="A gentle slope and a sobering story" caption="Maenporth, near Falmouth."
        know={know(6, ['Hire', 'At Gyllyngvase, nearer town'], ['On site', 'Car park, café, toilets'], ['Lifeguards', 'None'], ['Good for', 'Beginners, close in'])}>
        <p>A cove with its arms folded round it, and sand that slides in gradually enough for wobbling. There’s a café to warm up in. In a westerly it’s as calm as a bath. That’s the catch: the same wind will take you out to sea once you’re past the headlands, so stay inside them.</p>
        <p>The wreck on the rocks outside the bay is a trawler, the <em>Ben Asdale</em>. She’d been unloading mackerel on to a Russian factory ship in December 1978 when a rope fouled her rudder in a snowstorm. Three of her crew drowned. It’s a peaceful bay. The sea just isn’t always in the same mood.</p>
      </Stop>

      <Stop p={picks[7]} n={8} layout="wide" title="Carbis Bay" deck="World leaders have stood here. You could do it on a board" caption="Carbis Bay, the week the G7 came to stay."
        know={know(7, ['Go', 'Early, before the breeze'], ['Lifeguards', 'In season'], ['Train', 'The station’s by the beach'])}>
        <p>In June 2021 seven of the most powerful people on earth were photographed on this sand, which had been raked for them. You’ll have to take it as you find it. It’s still a beauty: wide and pale, tucked round the corner from St Ives and out of the worst of the wind.</p>
        <p>Come by the branch line, before breakfast if you can, when the water’s flat and there’s nobody to see you fall in. Don’t drift east. The mouth of the Hayle estuary has dangerous currents.</p>
      </Stop>

      <Stop p={picks[8]} n={9} layout="flip" title="Porthcurnick" deck="For the slipway, and for lunch" caption="Porthcurnick, a short walk from Portscatho."
        know={know(8, ['Launch', 'Slipway'], ['Faces', 'South-east, away from the usual wind'], ['Food', 'The Hidden Hut, above the beach'])}>
        <p>Half the misery of paddleboarding is carrying the thing. Porthcurnick has a slipway, so you’re spared some of it. The beach faces south-east, with its back to the weather, and on a quiet day the bay’s like a pond.</p>
        <p>Above the sand is the Hidden Hut, which does ticketed feast nights. On an ordinary day you just queue, dripping, like everybody else.</p>
      </Stop>

      <Stop p={picks[9]} n={10} title="Siblyback Lake" deck="No tide, no waves, no excuses" caption="Siblyback, on the edge of Bodmin Moor."
        know={know(9, ['Hire', 'On site, or launch your own'], ['Parking', '£2 for an hour, £3 for three, £6 all day'], ['On site', 'Café, toilets, play area'], ['Good for', 'First goes'])} more={['/guides/bodmin-moor-walks/#pick-6', 'Siblyback on foot']}>
        <p>If you’d like to learn without the moon getting involved, come up here. It’s a reservoir on the shoulder of the moor, 225 metres above the sea, and the water’s in the same place all day. You can hire a board, fall off it as often as you like, and dry out in the café.</p>
        <p>The wind can still push you about, so set off into it and let it bring you home. Part of the lakeside path is closed at the moment, but that doesn’t affect the paddling. <a href="https://www.swlakestrust.org.uk/siblyback" rel="noopener" target="_blank">Check with the lake</a> before a winter visit.</p>
      </Stop>

      <Notebook title="Before you launch">
        <ArticleTable caption="General guidance. Local tide tables, and people who know the water, come first." head={['Place', 'Best tide', 'Watch out for']} rows={picks.map((p, i) => [p.name, TIDE[i], WATCH[i]])} />
        <h3>The right leash for the water</h3>
        <p>This is the part people get wrong. A leash keeps you with your board, but the wrong one can trap you if it snags in moving water.</p>
        <ul>
          <li><strong>Lakes, sea bays and slow, deep rivers:</strong> an ankle or calf leash.</li>
          <li><strong>Tidal rivers and estuaries:</strong> a quick-release leash on a waist belt, so you can let go in one pull. That covers all six rivers above.</li>
          <li><strong>White water:</strong> not a place for a holiday paddle.</li>
        </ul>
        <h3>The checklist</h3>
        <ul>
          <li>Check the wind for the whole time you’ll be out, not just now.</li>
          <li>Look up high and low water. Our <Link href="/beaches/">beach pages</Link> show predicted times for planning.</li>
          <li>Wear a buoyancy aid, and dress for the water rather than the air.</li>
          <li>Keep your phone in a waterproof pouch, on you and not on the board.</li>
          <li>Go with somebody, and tell someone ashore when you’ll be back.</li>
          <li>Give seals and nesting birds plenty of room. See <Link href="/guides/where-to-see-seals/">how to watch seals politely</Link>.</li>
        </ul>
        <h3>Do you need a licence?</h3>
        <p>It depends on the water. Some harbours, landowners and lakes charge a launch fee or ask you to register, so look for a sign at the slipway or ring the harbour office.</p>
        <h3>How we chose</h3>
        <p>We looked for shelter first: rivers, lakes and bays that face away from the Atlantic. Then we checked that there’s a proper place to launch, and that at least one published guide or the landowner recommends it. We left out surf beaches, places where paddleboards aren’t allowed, and routes past Pedn Vounder, where the way down is closed. We haven’t paddled all of these ourselves.</p>
      </Notebook>
    </Feature>
  );
}
