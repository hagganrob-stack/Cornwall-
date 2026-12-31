import Link from 'next/link';
import Feature, { Stop, Prose, Quote, Note, Notebook } from '../../../components/Feature';
import PoolTides from '../../../components/PoolTides';
import { ArticleTable } from '../../../components/ArticlePage';
import { Callout } from '../../../components/Blocks';
import { beachPick, townPhoto, photo } from '../../../lib/articles';
import { tideSpot } from '../../../lib/tides';
import { coverOf } from '../../../lib/features';
import { imgSrc } from '../../../lib/data';

const SLUG = 'sea-pools';
const hero = coverOf(SLUG);
export const metadata = { title: 'Sea pools in Cornwall: ten tidal pools and when to swim', description: 'Ten sea pools and tidal pools in Cornwall, from Bude and Penzance’s Jubilee Pool to Trevone and Treyarnon, with tide times, costs, access and how safe each is.', alternates: { canonical: '/guides/sea-pools/' }, openGraph: { images: [imgSrc(hero)] } };

const picks = [
  { name: 'Bude Sea Pool', lat: 50.83258, lng: -4.55408, img: photo('bude-pool'), href: '/beaches/summerleaze-beach/' },
  { name: 'Jubilee Pool, Penzance', lat: 50.11476, lng: -5.53149, img: photo('jubilee-pool'), href: '/towns/penzance/' },
  { name: 'Trevone', lat: 50.5443, lng: -4.9835, img: photo('trevone-pool'), href: '/beaches/trevone-beach/' },
  { name: 'Treyarnon', lat: 50.5287, lng: -5.0265, img: photo('treyarnon'), href: '/beaches/treyarnon-beach/' },
  { name: 'Chapel Rock, Perranporth', lat: 50.3475, lng: -5.1565, img: photo('chapel-rock'), href: '/things-to-do/chapel-rock-pool/' },
  { name: 'Mousehole', lat: 50.0853, lng: -5.5375, img: photo('mousehole-rocks'), href: '/towns/mousehole/' },
  { name: 'Priest’s Cove', lat: 50.12599, lng: -5.70602, img: photo('priests-cove'), href: '/things-to-do/cape-cornwall/' },
  { name: 'Chapel Pool, Polperro', lat: 50.3303, lng: -4.517, img: townPhoto('polperro', 1), href: '/towns/polperro/' },
  beachPick('porthtowan-beach', { name: 'Porthtowan', lat: 50.2898, lng: -5.2405, img: photo('porthtowan') }),
  beachPick('portreath-beach', { name: 'Portreath', img: photo('portreath') }),
];
const TIP = ['Not within 1½ hours of high tide', 'Any tide, in its opening hours', 'When the tide’s out', 'Around low tide', 'Up to 2 hours either side of low', 'As the tide goes out', 'Towards low tide', 'From half tide down', 'Low tide only', 'Low tide, to look'];
const rows = picks.map((p, i) => ({ n: i + 1, name: p.name, spot: tideSpot(p.lat, p.lng), tip: TIP[i] }));

export default function Page() {
  return (
    <Feature slug={SLUG} title="Sea pools in Cornwall, and when to get in" image={hero} picks={picks} mapTitle="Ten pools, north, south and Penzance"
      deck="The sea, but with the edges filled in. Ten places to swim when the Atlantic’s in one of its moods."
      lede={<>
        <p>There’s a kind of person who looks at the Atlantic, huge and grey and thumping about, and thinks: lovely, I’ll get in. And there’s everyone else, who’d like the cold and the salt and the smugness but would prefer not to be taken to Ireland.</p>
        <p>Sea pools are for everyone else. Somebody builds a bit of wall across a gap in the rocks. The tide comes in and fills it with fresh, freezing sea, and then goes away and leaves you to it. There’s no chlorine and there are no lanes. There may be a crab.</p>
        <p>Most of Cornwall’s were built so that children could learn to swim without drowning, which is a very good reason to build anything. Several are free, a few are falling to bits, and one is heated by the middle of the earth.</p>
      </>}
      quick={<>
        <p><strong>The best all-rounder is <a href="#pick-1">Bude</a>:</strong> it’s big, free and open most of the year.</p>
        <p><strong>Want it warm, with changing rooms?</strong> <a href="#pick-2">Jubilee Pool</a> in Penzance. Its heated section is shut until 27 March 2027.</p>
        <p><strong>For a wild one,</strong> try <a href="#pick-3">Trevone</a> at low tide. <a href="#tides">See the tides for your day</a>.</p>
      </>}
      sources={[
        { label: 'Bude Sea Pool: questions, history and live conditions', url: 'https://www.budeseapool.org/faqs/' },
        { label: 'The Post: a history of Bude Sea Pool', url: 'https://www.thepost.uk.com/news/the-site-that-tamed-the-tides-a-history-of-bude-sea-pool-665884' },
        { label: 'Bude Sea Pool: how it was saved', url: 'https://www.budeseapool.org/developing-the-pool/' },
        { label: 'Jubilee Pool', url: 'https://jubileepool.co.uk/' },
        { label: 'Jubilee Pool: the January 2026 storm', url: 'https://jubileepool.co.uk/jubilee-pool-holding-firm-on-the-front-line-of-the-atlantic/' },
        { label: 'Jubilee Pool: geothermal', url: 'https://jubileepool.co.uk/about-jubilee-pool/geothermal/' },
        { label: 'Visit Cornwall: Trevone Bay', url: 'https://www.visitcornwall.com/things-to-do/beaches/trevone-bay-beach' },
        { label: 'Visit Cornwall: Treyarnon Bay', url: 'https://www.visitcornwall.com/things-to-do/beaches/treyarnon-bay-beach' },
        { label: 'Cornish Rock Pools: Treyarnon', url: 'https://cornishrockpools.com/beaches/treyarnon-bay' },
        { label: 'Visit Cornwall: five outdoor sea pools', url: 'https://www.visitcornwall.com/things-to-do/insider-recommendations/five-to-try-outdoor-sea-pools' },
        { label: 'Lidos and Pools: Chapel Rock', url: 'https://lidosandpools.uk/chapel-rock-tidal-pool/' },
        { label: 'Countryfile: UK tidal pools', url: 'https://www.countryfile.com/go-outdoors/days-out/best-uk-tidal-pools' },
        { label: 'iWalk Cornwall: Priest’s Cove', url: 'https://www.iwalkcornwall.co.uk/walks/beach/priests_cove' },
        { label: 'iWalk Cornwall: Chapel Pool, Polperro', url: 'https://www.iwalkcornwall.co.uk/pi/chapel_pool_polperro' },
        { label: 'iWalk Cornwall: Portreath bathing pools', url: 'https://www.iwalkcornwall.co.uk/pi/portreath_bathing_pools' },
        { label: 'Great British Life: sea pools in Cornwall', url: 'https://greatbritishlife.co.uk/magazines/cornwall/22609729.outdoor-swimming-spots-sea-pools-cornwall/' },
        { label: 'Wikipedia: Porthtowan', url: 'https://en.wikipedia.org/wiki/Porthtowan' },
        { label: 'Royal Life Saving Society UK: open water tips', url: 'https://www.rlss.org.uk/top-tips-for-safer-open-water-swimming' },
      ]}
      note="Only Bude and Jubilee Pool publish live information. For the others we found no notice of closure, but that isn’t a promise that they’re in good repair. Look before you get in.">

      <div className="mx-auto mt-16 max-w-[43rem]"><Callout tone="warn" title="If waves are coming over the wall, stay out">Even a big pool can be dangerous when the sea’s breaking into it. Most have no lifeguard. Go with someone, get in slowly, check the depth before you jump, and know how you’ll climb out.</Callout></div>

      <Stop p={picks[0]} n={1} layout="wide" title="Bude" deck="Free since 1930, on one condition" caption="Bude Sea Pool, under the cliff at Summerleaze."
        know={[['Size', '91 m long, 45 m at its widest'], ['Cost', 'Free, no booking'], ['When', 'All year, apart from about two weeks in April or May'], ['Tide', 'Avoid 1½ hours either side of high'], ['Water', 'About 11°C in April, 18°C in late summer'], ['Access', 'Steep steps, slippery at the shallow end. No wheelchair access'], ['Lifeguards', 'None of its own'], ['Rules', 'No diving, no night swims, no dogs']]} more={['/beaches/summerleaze-beach/', 'More about Summerleaze Beach']}>
        <p>People kept drowning at Bude. So in 1930 they built a wall round a piece of the sea. The Thynne family, who owned the land, asked for one thing in return: that it should always be free. It still is.</p>
        <p>It’s enormous. You could lose a football match in it. One side is cliff and the other’s Atlantic, and at high tide the waves come clean over the top and change the water for you. That’s a marvellous thing to watch and a terrible time to be swimming.</p>
        <p>It very nearly wasn’t here. In 2010 the public money ran out and there was a plan to blow up the outer wall. Four people started a charity instead, and it’s been run on donations, volunteers and sheer stubbornness ever since. In 2026 it turned 96, and there was cake.</p>
        <p>So it’s free. It also costs a good deal to look after. You know what to do.</p>
      </Stop>
      <Quote by={<>The Thynne family’s terms in 1930, as the local paper tells it</>}>“Their only condition being that the amenity be free to everyone.”</Quote>

      <Stop p={picks[1]} n={2} title="Jubilee Pool" deck="An ocean liner that never left Penzance" caption="Jubilee Pool, all angles and white paint."
        know={[['Size', '98 m on its longest side'], ['Depth', '0.9 to 2.25 m'], ['Sea pool', 'On winter hours, so check first'], ['Heated pool', 'Reopens 27 March 2027. Book ahead'], ['Cost', '£7 sea pool, £16 heated (2026 adult prices)'], ['Lifeguards', 'Yes'], ['Tide', 'Doesn’t matter']]} more={['/towns/penzance/', 'More about Penzance']}>
        <p>It’s a great white Art Deco triangle, stuck out into Mount’s Bay with the waves going off on three sides. It looks as though it ought to have a band on it.</p>
        <p>In leaner years somebody called it the biggest white elephant Penzance has ever had. Then about 1,400 people bought shares and it became theirs. Some of the regulars had been in the pub, over a pint or two, wondering whether you could heat the thing from underground. You can. They drilled 410 metres down, which is further than the Eiffel Tower goes up, and there was the heat. One corner is now kept at around 30°C while the rest stays as God intended.</p>
        <p>In January 2026 it had 105 mph winds and waves of more than five metres thrown at it. The café flooded and lumps of concrete came off. The walls held.</p>
      </Stop>

      <section id="tides" className="mt-24 scroll-mt-20 sm:mt-32"><PoolTides rows={rows} /></section>

      <Prose title="Out on the rocks"><p>The next few have no ticket office, no lifeguard and no sign of anyone in charge. That’s the attraction, and also the risk. Take shoes that you don’t mind getting wet, because the rocks are sharp where they’re not slippery.</p></Prose>

      <Stop p={picks[2]} n={3} layout="wide" title="Trevone" deck="Known, for reasons lost to history, as Tinker Bunny’s" caption="The pool at Trevone, with the tide well out."
        know={[['Where', 'Rocky Beach, left of the sandy one'], ['Tide', 'Out'], ['Cost', 'Free'], ['Size', 'One of the biggest on this coast'], ['Access', 'A short way over rock, slippery in places'], ['Lifeguards', 'None at the pool']]}>
        <p>Trevone has two beaches. The sandy one gets the families. Turn left and there’s another, all grey ledges and gullies, with a big still pool in the middle as blue as a swimming-bath tile. When it’s calm, and the thrift’s out on the cliff, there’s nowhere better to be cold.</p>
        <p>Locals call it Tinker Bunny’s Bathing Pool. We’ve tried to find out who Tinker Bunny was. Nobody seems to have written it down, and we’d love to hear from anybody whose gran knew. The bay’s other name, Newtrain, has nothing to do with railways either.</p>
      </Stop>

      <Stop p={picks[3]} n={4} layout="flip" title="Treyarnon" deck="Deep, clear and full of neighbours" caption="Treyarnon’s north side. The pool’s among the rocks."
        know={[['Depth', 'Up to 8 ft, so not for paddlers'], ['Tide', 'Low. Dangerous at high'], ['Cost', 'Free; pay to park'], ['Take', 'A mask'], ['Lifeguards', 'On the beach in season']]}>
        <p>This is the one for swimmers who like to look down. It’s eight feet deep in places and clear enough to see what you’re sharing it with. If you’re lucky that’s a Montagu’s blenny, a tiny fish with a thing on its head that one rockpool expert compares to a little Christmas tree.</p>
        <p>People can’t agree on whether it’s natural. Visit Cornwall says so. Others point at the concrete. Round the corner are small coves named after what used to be landed there on dark nights, wine in one and pepper in another, so this stretch has always been relaxed about paperwork.</p>
      </Stop>

      <Stop p={picks[4]} n={5} title="Chapel Rock" deck="Under the flag, behind the rock" caption="Chapel Rock on Perranporth beach. The pool’s round the seaward side."
        know={[['Where', 'In the middle of Perranporth beach'], ['Size', 'About 10 m by 6 m'], ['Tide', 'Two hours either side of low, no longer'], ['Cost', 'Free'], ['Good for', 'Children who can swim a bit'], ['Watch', 'You can be cut off, and rips form here']]}>
        <p>Walk out across the sand to the rock with St Piran’s flag on it, then go round the back. There’s a pool about the size of a living room, facing out to sea. It opened on 19 October 1959, which tells you something about the people of Perranporth.</p>
        <p>The parish wanted somewhere for youngsters to learn to swim, and passed round the hat. It’s warmed up nicely by a summer afternoon. Just keep one eye behind you. The tide comes round both sides of the rock, and it doesn’t knock.</p>
      </Stop>

      <Stop p={picks[5]} n={6} layout="flip" title="Mousehole" deck="A paddling pool with a view of an island" caption="The rocks outside Mousehole’s harbour wall."
        know={[['Where', 'Just outside the village, towards Penlee'], ['Tide', 'Going out'], ['Cost', 'Free'], ['Depth', 'Shallow'], ['Good for', 'Small children, first snorkels'], ['After', 'The Rock Pool Café, above']]}>
        <p>One visitor called it “a glorified rockpool shored up by stubby concrete walls”, and we think that was meant to be rude. It’s exactly what you want at the age of six. It’s shallow, it’s warm by the standards of these things, and there may well be shrimps.</p>
        <p>They say it was made so the village children could learn to swim. There’s a café right above it, where you can watch over them while holding something hot.</p>
      </Stop>

      <Stop p={picks[6]} n={7} title="Priest’s Cove" deck="The children’s pool at the end of the world" caption="Priest’s Cove, below Cape Cornwall."
        know={[['Where', 'Below Cape Cornwall'], ['Tide', 'Towards low'], ['Cost', 'Free; pay to park above'], ['Depth', 'Shallow to deeper'], ['Access', 'Slipway, then boulders']]} more={['/things-to-do/cape-cornwall/', 'More about Cape Cornwall']}>
        <p>There was no priest. The name was Porth Ust, St Just’s cove, until the Ordnance Survey wrote it down wrong. There are fishermen’s sheds, a slipway, and a small pool among the boulders that was made for children and gets used by everyone.</p>
        <p>Float on your back and look out to sea. Those two big rocks are the Brisons, and they’re known round here as General de Gaulle in his bath. Once you’ve seen it you can’t stop. He’s been lying there for longer than you have and hasn’t complained about the temperature.</p>
      </Stop>

      <Prose title="Ones to be careful with"><p>These have the best stories and the worst steps. If you aren’t sure on your feet, or the sea’s up, enjoy them from here.</p></Prose>

      <Stop p={picks[7]} n={8} title="Chapel Pool, Polperro" deck="Down the cliff, no handrail" caption="Polperro. The pool’s outside the harbour, under Chapel Cliff."
        know={[['Tide', 'From half tide down; covered at high'], ['Access', 'Steep steps with no handrail'], ['Cost', 'Free'], ['Company', 'Starfish, crabs']]} more={['/towns/polperro/', 'More about Polperro']}>
        <p>It faces south, so on a still day the sun gets to it and it’s almost warm. It dates from the 1940s. The sea ate the steps, and for years nobody could get down, until the National Trust called in the Royal Engineers. It took the army to rebuild them, in 2001.</p>
        <p>They’re still steep, and there’s still nothing to hold on to. We couldn’t find a recent report on what state they’re in, so have a good look first.</p>
      </Stop>

      <Stop p={picks[8]} n={9} layout="flip" title="Porthtowan" deck="Lovely, and you have to mean it" caption="Porthtowan beach at low water."
        know={[['Where', 'Rocks at the north end of the beach'], ['Tide', 'Low only. Leave in good time'], ['Access', 'Over the rocks. The cliff steps have gone'], ['Watch', 'Unstable cliffs above']]}>
        <p>Tucked into the rocks at the far end is a dammed pool about five feet deep. People love it. The old way down the cliff has crumbled, so please don’t try it: the only route is from the beach, over the rocks, at low tide.</p>
        <p>There was a big cliff fall at Porthtowan in February 2024. Don’t sit under the cliff, and turn round before the tide does.</p>
      </Stop>

      <Stop p={picks[9]} n={10} title="Portreath" deck="A bathroom for a lady" caption="Portreath’s harbour and beach."
        know={[['Main pool', 'By the harbour wall'], ['The baths', 'Cut in the rock. For looking at'], ['Tide', 'Low']]}>
        <p>In the late eighteenth century the Bassets of Tehidy had some baths made for the ladies of the house. They’re not beside the sea, they’re in it: half a dozen tubs, each about the right size for one person, chipped out of solid rock at different heights. Whatever the tide was doing, there’d be one to suit.</p>
        <p>They’re full of sand and stones these days. Go and find them at low water, and imagine being lowered in. There’s an ordinary tidal pool by the harbour wall. A story goes that a local man made it bigger with dynamite. We can’t prove it, but it has the ring of Portreath about it.</p>
      </Stop>

      <Notebook title="Before you get in">
        <ArticleTable caption="Our reading of what’s published. Conditions change, so judge it on the day." head={['Pool', 'Good for', 'Cost', 'Getting to the water']} rows={[
          ['Bude', 'Proper swimming', 'Free', 'Steep steps'], ['Jubilee', 'Comfort, and lifeguards', 'From £7 (2026)', 'Steps, changing rooms, café'], ['Trevone', 'A wild swim', 'Free', 'Over rock'], ['Treyarnon', 'Snorkelling', 'Free', 'Over rock'], ['Chapel Rock', 'Learners', 'Free', 'Across the sand'], ['Mousehole', 'Small children', 'Free', 'Over rock'], ['Priest’s Cove', 'The view', 'Free', 'Slipway and boulders'], ['Chapel Pool', 'Sure-footed adults', 'Free', 'Steep, no handrail'], ['Porthtowan', 'Confident swimmers, at low tide', 'Free', 'Rocks, unstable cliff'], ['Portreath', 'Curiosity', 'Free', 'Over rock'],
        ]} />
        <h3>If you’re new to cold water</h3>
        <p>It’s cold all year. Walk in rather than jumping, let your breathing settle before you swim, and get out while you’re still enjoying it. Never go alone. If you get into trouble, float on your back until you’ve got your breath. If somebody else does, call 999 and ask for the Coastguard.</p>
        <Note title="What to take"><p>Shoes with grip. A towel you can change under. Something woolly. A flask, which is the actual point of the exercise.</p></Note>
        <h3>How we chose</h3>
        <p>We looked for pools with a wall or a basin that holds water when the tide’s out, and at least one dependable source to say so. You’ll see others listed online, at Porthcurno and Porthgwarra for example, but we couldn’t find reliable evidence for those. We haven’t swum in all of these ourselves.</p>
        <p>Rather be on the water than in it? See <Link href="/guides/paddleboarding/">where to paddleboard</Link>.</p>
      </Notebook>
    </Feature>
  );
}
