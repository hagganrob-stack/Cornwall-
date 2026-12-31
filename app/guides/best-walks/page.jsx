import Link from 'next/link';
import Feature, { Stop, Quote, Note, Notebook } from '../../../components/Feature';
import { ArticleTable } from '../../../components/ArticlePage';
import HeightLine from '../../../components/HeightLine';
import { walkPick, beachPhoto, beachShot, sightPhoto, photo, back, hm, LEVELS } from '../../../lib/articles';
import { coverOf } from '../../../lib/features';
import { imgSrc } from '../../../lib/data';
import { WALK_SOURCES } from '../../walks/sources';

const SLUG = 'best-walks';
const hero = coverOf(SLUG);
export const metadata = { title: 'The best walks in Cornwall, and the stories they pass', description: 'Eleven of the best coastal walks in Cornwall, from a gentle stroll with a train home to the highest cliffs in the county, with the stories, tides, distances and hills.', alternates: { canonical: '/guides/best-walks/' }, openGraph: { images: [imgSrc(hero)] } };

// In the order the coast path runs: down the north coast, round Land's End, back along the south.
const picks = [
  walkPick('crackington-haven-to-boscastle', beachShot('crackington-haven', 3)),
  walkPick('tintagel-to-trebarwith-strand', sightPhoto('tintagel-castle', 1)),
  walkPick('polzeath-pentire-and-the-rumps', beachPhoto('hayle-bay')),
  walkPick('st-agnes-to-porthtowan', sightPhoto('wheal-coates', 0)),
  walkPick('lelant-to-st-ives', beachPhoto('porth-kidney-sands')),
  walkPick('st-ives-to-zennor', photo('tinners-arms')),
  walkPick('sennen-cove-to-porthcurno', beachShot('porthcurno', 1)),
  walkPick('mullion-cove-to-kynance-cove', beachShot('kynance-cove', 2)),
  walkPick('swanpool-to-maenporth', beachShot('swanpool-beach', 0)),
  walkPick('polruan-to-polperro', beachPhoto('lantic-bay')),
  walkPick('looe-to-polperro', beachPhoto('talland-sand')),
];
const top = Math.max(...picks.flatMap((p) => p.w.profile));
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const home = (w) => { const b = back(w); return /^\d+ min by road$/.test(b) ? `About ${b}` : cap(b); };
// Our grades come from length and climb alone. This one is far harder underfoot than its hills suggest.
const effort = (w) => (w.slug === 'st-ives-to-zennor' ? 'Strenuous, for the rough ground' : LEVELS[w.level]);
const Walk = ({ i, eat, tide, way, watch, ...rest }) => {
  const p = picks[i], w = p.w;
  return (
    <Stop p={p} n={i + 1} more={p.more}
      extra={<figure className="mb-5"><HeightLine profile={w.profile} max={top} className="block h-20 w-full" /><figcaption className="mt-1 text-[13px] text-atlantic-950/60">The hills, to the same scale on every walk</figcaption></figure>}
      know={[['Distance', `${w.miles} miles (${w.km} km) one way`], ['Climb', `${w.up} m`], ['Allow', `${hm(w.mins)}, plus stops`], ['Effort', effort(w)], ['Tide', tide], ['Food', eat], ['Getting back', way || home(w)], ['Look out', watch]]}
      {...rest} />
  );
};

export default function Page() {
  return (
    <Feature slug={SLUG} title="The best walks in Cornwall, and the stories they pass" image={hero} picks={picks} mapTitle="Round the coast in eleven pieces"
      deck="A ship lost to a pair of trousers. A vicar with a whip. Eleven stretches of coast where something happened, and how to walk them."
      lede={<>
        <p>You could walk the whole edge of Cornwall. People do, with a tent and a great deal of sock. Most of us have a week, somebody small who’s already tired, and a table booked for one o’clock, so here’s the edge in eleven pieces.</p>
        <p>They run in the order the coast path does, from the high cliffs near Devon, down to Land’s End and back along the softer south. We picked each one because there’s something to walk towards, and because the ground has a story in it. A novelist was thrown out of the county over his chimney. A giant was outwitted by a saint. A river of petrol ran down a quiet Falmouth valley.</p>
        <p>You can do any of them for the view alone. But it’s a better view when you know who else has stood there.</p>
      </>}
      quick={<>
        <p><strong>Doing just one?</strong> With children or tired legs, walk <a href="#pick-5">Lelant to St Ives</a>, because it’s short, sandy and has a train back. With a whole day and good knees, make it <a href="#pick-7">Sennen Cove to Porthcurno</a>, round Land’s End.</p>
        <p>Every distance is one way. <a href="#compare">Compare all eleven</a> at the end.</p>
      </>}
      sources={[
        ...WALK_SOURCES,
        { label: 'South West Coast Path: walks database, with the history of each stretch', url: 'https://www.southwestcoastpath.org.uk/walksdb/' },
        { label: 'Thomas Hardy, Satires of Circumstance (Project Gutenberg)', url: 'https://www.gutenberg.org/ebooks/2863' },
        { label: 'Thomas Hardy, A Pair of Blue Eyes (Project Gutenberg)', url: 'https://www.gutenberg.org/ebooks/224' },
        { label: 'Wilkie Collins, Rambles Beyond Railways, 1851 (Project Gutenberg)', url: 'https://www.gutenberg.org/ebooks/28367' },
        { label: 'William Bottrell, Traditions and Hearthside Stories, 1873 (Project Gutenberg)', url: 'https://www.gutenberg.org/ebooks/41761' },
        { label: 'D. H. Lawrence, Kangaroo (Project Gutenberg)', url: 'https://www.gutenberg.org/ebooks/59848' },
        { label: 'Marine Accident Investigation Branch: RMS Mülheim', url: 'https://www.gov.uk/maib-reports/fall-on-dry-cargo-vessel-rms-mulheim-near-land-s-end-cornwall-england-resulting-in-grounding-of-vessel' },
        { label: 'Wikipedia: RMS Mülheim', url: 'https://en.wikipedia.org/wiki/RMS_M%C3%BClheim' },
        { label: 'Wikipedia: 2004 Boscastle flood', url: 'https://en.wikipedia.org/wiki/2004_Boscastle_flood' },
        { label: 'Wikipedia: Tintagel Castle', url: 'https://en.wikipedia.org/wiki/Tintagel_Castle' },
        { label: 'Wikipedia: Laurence Binyon', url: 'https://en.wikipedia.org/wiki/Laurence_Binyon' },
        { label: 'Wikipedia: St Ives Bay Line', url: 'https://en.wikipedia.org/wiki/St_Ives_Bay_Line' },
        { label: 'Wikipedia: PK Porthcurno', url: 'https://en.wikipedia.org/wiki/PK_Porthcurno' },
        { label: 'Country Life: Rowena Cade and the Minack', url: 'https://countrylife.co.uk/architecture/the-worlds-most-beautiful-theatre-and-the-visionary-who-created-it-with-manual-labour-plus-a-few-sticks-of-dynamite-270955' },
        { label: 'National Trust: Wheal Coates', url: 'https://www.nationaltrust.org.uk/visit/cornwall/wheal-coates' },
      ]}
      note="Distances follow the mapped path. Climbs come from a 50 m height grid that smooths out small dips and steps, so expect a bit more than we show. Legends are told as legends. Facts about each beach are sourced on its own page.">

      <Walk i={0} layout="wide" title="Crackington Haven to Boscastle" deck="The hardest, the highest, and the one with the love story" caption="Crackington Haven, looking towards Cambeak." eat="Pubs at both ends, nothing between" tide="Any" watch="Long drops and steep steps. Save it for a clear, still day">
        <p>The cliffs at Crackington look like a dropped accordion. They’re brittle shale, squeezed about 300 million years ago until they buckled, and seams of white quartz run along the creases as though somebody’s gone over them in chalk. Geologists were so taken with it that they named the whole rock formation after the village.</p>
        <p>It nearly went another way. In 1836 this was going to be Port Victoria, with a twelve-acre harbour, a new town and a railway to Launceston. The scheme got as far as royal assent, then quietly failed to happen. So you climb out of a village with a pub and a couple of tea rooms, and keep climbing to High Cliff. At 735 feet it’s the highest in Cornwall. There’s a seat on top, and you’ll have earned it.</p>
        <p>From here you’re walking through a love affair. In 1870 a young Thomas Hardy came to report on the church at St Juliot, just inland, and met Emma Gifford. They courted along these cliffs. After she died he went back to them in a poem, and it’s hard to look at the water off Beeny Cliff afterwards without hearing it.</p>
        <p>He used the place in a novel, too. In <em>A Pair of Blue Eyes</em>, a man hanging from a cliff finds himself eye to eye with a fossil trilobite, and is saved by a rope made of the heroine’s underclothes. It’s reputedly how we got the word “cliffhanger”.</p>
        <p>You come down into Boscastle, all slate and calm. On 16 August 2004 it was neither. A flash flood took 79 cars, five caravans and six buildings, and helicopters lifted people out of trees. Nobody died. The worst injury on record was a broken thumb.</p>
      </Walk>
      <Quote by={<>Thomas Hardy, <em>Beeny Cliff, March 1870–March 1913</em></>}>O the opal and the sapphire of that wandering western sea,<br />And the woman riding high above with bright hair flapping free</Quote>

      <Walk i={1} title="Tintagel to Trebarwith Strand" deck="A castle that was built to look old, and a beach that keeps hours" caption="The footbridge to the island at Tintagel." eat="Tintagel, or the pub above the beach" tide="Arrive near low water, or there’s no beach" watch="A 2025 notice said the path near the castle had been washed away. Check the route before you go">
        <p>Tintagel Castle was a fake from the start, in the best possible way. Geoffrey of Monmouth had already told the world that King Arthur was conceived here, with some help from Merlin. So when Earl Richard put up a castle in 1233, he had it done in an out-of-date style to look the part. It’s the thirteenth-century version of buying new jeans with holes in them.</p>
        <p>The true story took longer to dig up. So much imported pottery has come out of this headland, from the centuries after the Romans left, that there’s reputedly more of it than in the rest of Britain put together. Whoever lived here was extremely well connected, no wizard required.</p>
        <p>Heading south, notice that the cliffs aren’t entirely natural either. Slate has been cut along here since the fifteenth century, and there are around eight old quarries in the couple of miles to Trebarwith. The offcuts went into the walls. Look for the ones laid in a herringbone, which is called cursyway.</p>
        <p>Then comes Trebarwith Strand, a beach that only works part-time. At high water it’s gone. On the lowest tides the sea goes back 300 yards and leaves caves, sand and a deep pool where the ponies that hauled sand up to the farms used to cool off. Get the tide right and you finish on the beach. Get it wrong and you finish in the pub. There are worse mistakes.</p>
      </Walk>

      <Walk i={2} layout="flip" title="Polzeath to Pentire Point and The Rumps" deck="Lava, bungalows and four lines everybody knows" caption="Polzeath, where the walk begins." eat="Cafés in Polzeath" tide="Any, though low water gives you the sand to start on" way="Back the way you came, or straight across the headland by footpath">
        <p>In the first weeks of the First World War, Laurence Binyon sat on a cliff and wrote a poem from the middle outwards. The fourth verse came first, and it’s the one you know: <em>They shall grow not old, as we that are left grow old.</em> Nearly everyone says it slightly wrong.</p>
        <p>There’s a plaque here on Pentire, and another down the coast at Portreath, each claiming to be the spot. Binyon was asked about it in 1939 and said Polzeath. We’re inclined to take his word for it.</p>
        <p>It’s a good headland for thinking on. The rock underfoot is lava, and on the way down to The Rumps you can feel the pinholes where gas fizzed out of it. In 1936 the whole place was carved into building plots and put up for sale, until a public campaign rescued it for the National Trust. That’s why you’ll be looking for corn buntings here and not somebody’s conservatory.</p>
        <p>The Rumps itself was defended long before that. Iron Age families lived out on the point behind banks and ditches. They built round houses, spun wool, ground corn, and owned at least one jar that had come from overseas. Later, miners followed lead and silver out under the seabed. It’s said they could hear ships going over their heads.</p>
      </Walk>

      <Walk i={3} layout="wide" title="St Agnes to Porthtowan" deck="A giant, a saint and one very small hole" caption="Wheal Coates, above Chapel Porth." eat="The beach café at Chapel Porth, about halfway" tide="Low, for the sand and rock pools at Chapel Porth">
        <p>The giant Bolster was in love with Agnes. Agnes wasn’t keen. She told him to prove himself by filling a little hole in the cliff with his blood, and Bolster, who was large rather than quick, lay down and opened a vein. The hole went straight through to the sea.</p>
        <p>You can still see the red on the cliffs at Chapel Porth. A geologist will tell you it’s iron. St Agnes acts the whole thing out every May regardless.</p>
        <p>A little before the cove stands the best-known ruin on the coast. Wheal Coates looks like a castle and was really a workplace, at its busiest employing 138 people. The engine house nearest the sea didn’t even get at the tin. Towanroath, built in 1872, was the pump, lifting water out of a 600-foot shaft so that the miners could work below sea level without drowning. The mine shut in 1889, had one more try, and was finished by 1913. It’s been standing about looking romantic for far longer than it ever worked.</p>
        <p>Come in late summer if you can, when the gorse and heather are out together and the whole cliff goes yellow and purple. Then get down to Chapel Porth at low tide and look closely at the rocks. The coast path’s own guide describes sea anemones “like strawberry jellies”, and that’s exactly right.</p>
      </Walk>

      <Walk i={4} title="Lelant to St Ives" deck="The gentle one, with a train home" caption="Porth Kidney Sands at the mouth of the Hayle estuary." eat="Carbis Bay, then all of St Ives" tide="Low, for the full sweep of Porth Kidney" way="The branch line. Check the times, because not every train stops at Lelant">
        <p>Of all the walks here, this has the best exit. The branch line follows you the whole way, with stations at Lelant, Carbis Bay and St Ives, so anyone who’s had enough can be sitting down within the half hour.</p>
        <p>The railway has its own story. When it opened in 1877 it was the last new passenger line in Britain built to the old seven-foot broad gauge. The navvies digging it through the sand near Lelant turned up skeletons, graves and a building. The dunes had been swallowing the parish for centuries: by 1727 St Uny’s church had lost fifty acres and its vicarage. The church is still here, looking out over the golf course and hoping for the best.</p>
        <p>Below it lies Porth Kidney, a mile of pale sand that’s astonishingly quiet for somewhere this close to St Ives. It has no café and no car park on the beach, and that’s the reason. The path rises round Carrack Gladden, bright with heather in late summer, and comes down to Carbis Bay.</p>
        <p>This is where the huer stood, watching the bay for the dark stain of a pilchard shoal. When he saw one he raised the hue and cry and steered the boats on to it with hand signals. At low tide, look for what’s left of three ships that went down in a single storm in November 1893. Then it’s round one more corner to St Ives, and lunch.</p>
      </Walk>

      <Walk i={5} layout="flip" title="St Ives to Zennor" deck="Slow going, with a mermaid at the end of it" caption="The Tinners Arms at Zennor, a few minutes inland from the path." eat="Carry it. The Tinners Arms is at the far end" tide="Any" watch="Boulders, bog and nowhere to bail out. One of the toughest parts of the whole path">
        <p>The hills on this one don’t look like much. Ignore them. The coast path people call it one of the toughest sections of the entire route, because you spend it clambering over boulders, stepping round bog and stopping to look at things. Take more food than seems reasonable.</p>
        <p>Halfway along, a scatter of rocks called The Carracks sits just offshore. Grey seals haul out there. A steamer, the <em>Enrico Parodi</em>, went down beside them in 1916, and that was the sort of year when people on this coast had begun to look sideways at strangers.</p>
        <p>One stranger in particular. D. H. Lawrence was living near Zennor with his German wife, Frieda, finishing <em>Women in Love</em>. There was talk of signals to submarines. In his novel <em>Kangaroo</em> he turned it into fiction, more or less: “A chimney of his house was tarred to keep out the damp: that was a signal to the Germans.” In 1917 the pair of them were ordered out of Cornwall.</p>
        <p>Zennor has a longer-standing outsider. In the church there’s a mermaid carved on a medieval bench-end, and the tale goes that she lured a young man with a lovely voice into the sea at Pendour Cove. On summer evenings you’re supposed to be able to hear him singing. The carving is probably older than the story, so somebody looked at her and made up the rest. We’d have done the same.</p>
        <Note title="The mermaid’s front door">
          <p>Our favourite mermaid is a more practical one. In a tale William Bottrell published in 1873, she comes up alongside a ship on her way home from church and asks the captain if he’d mind lifting his anchor. It’s resting on her front door, and she needs to get in to the children.</p>
        </Note>
      </Walk>

      <Walk i={6} layout="wide" title="Sennen Cove to Porthcurno" deck="Round the end of the country, past the ship that was lost to a pair of trousers" caption="Porthcurno in a mood." eat="Café at Porthgwarra; plenty in Sennen" tide="Any, but low water shows off Porthcurno" watch="Dangerous currents at the headlands, so swim only where there are lifeguards">
        <p>Just before dawn on 22 March 2003, the officer on watch aboard the <em>Mülheim</em> tried to get out of his chair. He caught his trousers on the lever, fell, and knocked himself out. By the time he came round, his ship was arriving in Cornwall. She went ashore near Land’s End with a cargo of shredded car plastic, and the sea broke her in two and pushed her into an inlet called Castle Zawn. The official report confirms the fall from the chair. It’s too polite to mention the trousers.</p>
        <p>You pass above the spot not long after leaving Sennen, and then the end of England arrives, with its signpost and its car park. Keep going, because the best of it is still to come: the arch at Nanjizal, then headland after headland of stacked granite.</p>
        <p>Porthgwarra is a slipway, a café and a hole in the cliff. There are two tunnels, in fact, cut by miners from St Just so that carts could reach the beach for sand, seaweed and fish. In May the path either side is thick with thrift, bluebells and yellow kidney vetch.</p>
        <p>Then you look down on Porthcurno, and it’s hard to believe that such a quiet beach was once wired to half the world. In June 1870 a telegraph cable came up that beach from the other side of the world. The owner celebrated with a party in London for the Prince of Wales, and a message from Bombay was handed to him in the middle of it. By the Second World War fourteen cables landed here, the station had moved into tunnels, and you needed a pass to enter the valley. The museum in the tunnels is well worth your last half hour.</p>
        <p>Just before the drop to the beach you pass the Minack Theatre, built into the cliff by Rowena Cade, who’d bought the headland for £100. The story goes that she once carried a dozen fifteen-foot beams up from the beach by herself. The customs men who came looking for them went away again, because they didn’t believe that she could have lifted one.</p>
      </Walk>

      <Walk i={7} title="Mullion Cove to Kynance Cove" deck="In which Wilkie Collins loses his head completely" caption="One of the stacks at Kynance." eat="Nothing on the way; the café at Kynance in season" tide="Finish near low water. High tide covers most of the sand" watch="Cliff edges, and serpentine is slippery when it’s wet">
        <p>In 1850 the novelist Wilkie Collins walked round Cornwall and arrived at Kynance in the sort of state usually reserved for falling in love. “It was a perfect palace of rocks!” he wrote. The rock is serpentine, dull enough until it’s wet, when it turns red and green and purple. He called it “Nature’s own home-made jewellery”.</p>
        <p>He was in good company. Tennyson came, and Swinburne, and the Queen and Prince Albert. The caves were given the names of rooms, as if everyone was missing their furniture, and that’s why there’s a Parlour, a Drawing Room and a Ladies’ Bathing Pool. Out on Asparagus Island there are two blowholes. At about half tide you’ll hear one snorting. The other’s called the Post Office, because the suction is said to be strong enough to take a letter out of your hand.</p>
        <p>The walk there is the plain, open side of the Lizard. You climb steeply out of Mullion’s little stone harbour and then it’s cliff-top nearly all the way, with the sea on your right and the wind usually on the same side. Look for Cornish heath, a pale pink heather that grows only where there’s serpentine beneath it, and listen for choughs. They’re crows with red legs, a talent for falling over in mid-air, and a call that sounds like their own name.</p>
        <p>Collins’s guide gave him one rule for getting about on these cliffs, and it still holds: “Never loose one hand, till you’ve got a grip with the other; and never scramble your toes about, where toes have no business to be.”</p>
      </Walk>

      <Walk i={8} layout="flip" title="Swanpool to Maenporth" deck="The easy one, and the night the petrol ran downhill" caption="Beach huts at Swanpool." eat="Cafés at both ends" tide="Low, to see the wreck at Maenporth" way="Walk back. It’s short, and it’s a different view">
        <p>This is the walk for the afternoon you arrive, when nobody wants to get back in the car. It’s under two miles, it has a beach at each end, and there’s nothing you’d call a climb.</p>
        <p>Spare a minute for Swanpool’s lagoon before you set off. It looks like a duck pond, and it’s the only place in Britain with the trembling sea mat, a colony of tiny animals each less than two millimetres long. It also has standards. In 2011 a black swan tried to move in, and the resident white ones made such a scene that the RSPCA had to come and take it away.</p>
        <p>The valley was the scene of something far worse in 1944, when an air raid burst a fuel depot on the hill above and a river of petrol set off towards the houses. The story goes that an American naval officer climbed on to a bulldozer and turned it aside.</p>
        <p>He might have been spared the trouble. Across the water at Nare Head, a decoy had been built to lure the bombers away, a pretend Falmouth with red and green railway lights. It was made by Ealing Studios.</p>
        <p>At Maenporth, if the tide’s out, you’ll find the bones of the <em>Ben Asdale</em>, a Scottish trawler driven ashore in a blizzard in 1978. There’s a café behind the beach, and the sand is good for a long time after everyone else has gone home.</p>
      </Walk>

      <Walk i={9} title="Polruan to Polperro" deck="484 gallons of brandy, and nobody guilty" caption="Lantic Bay, a long way down." eat="Pubs and cafés at each end, nothing in the middle" tide="Any" watch="Rip currents in Lantic Bay, and a brutal climb back up from it">
        <p>Start with the ferry. Polruan sits across the river from Fowey, and arriving by small boat puts you in the right frame of mind for a coast that made much of its living after dark.</p>
        <p>One night above Lantic Bay, two coastguards came upon a party of smugglers with 484 gallons of brandy. One of the officers was beaten unconscious. The brandy was seized, five men were put on trial, and all five were found not guilty, which tells you a good deal about Cornish juries. The Watch House on the cliff went up afterwards, in 1835.</p>
        <p>Lantic is the reason to come: a white curve under steep green slopes, with a path down that’s easy to start and hard to finish. The climb back keeps the crowds away. If your legs have an opinion, admire it from above. In spring the hillside’s all primroses, violets and bluebells, and the gorse smells of coconut.</p>
        <p>Inland from here is the church at Lanteglos, where Daphne du Maurier was married in 1932. She’d already put it in her first novel. From Lantic the path goes up and down like a badly folded map, with hardly a building in sight, until Polperro appears underneath you all at once.</p>
      </Walk>

      <Walk i={10} layout="flip" title="Looe to Polperro" deck="Do try to be past the churchyard by dark" caption="Talland, halfway along." eat="Looe, Talland and Polperro, so leave the sandwiches" tide="Any" way={`By bus, or ${back(picks[10].w)}`}>
        <p>In the eighteenth century the vicar of Talland was a man named Richard Dodge, and he was in demand. Parson Dodge could see off ghosts. He was often to be found leaping about his churchyard at midnight, cracking a whip around the headstones to drive out evil spirits. When he was called up to the moor to deal with a phantom coach pulled by headless horses, the ghostly driver took one look at him, cried “Dodge is come! I must be gone!” and was never seen again.</p>
        <p>It has occurred to people since that a parish where nobody dares go near the beach at night would be very handy for landing brandy. There’s no proof of that whatever. It’s a wonderfully positioned church, though, high above a quiet bay.</p>
        <p>You’ll reach it at about the halfway mark. Looe sends you off past a bronze of Nelson, a one-eyed bull seal who lived around the harbour for 25 years and was clearly in charge of it. Then the path is kind to you, with a café at Talland just when you’d like one.</p>
        <p>Coming into Polperro, stop at the war memorial. The sailors’ names are carved on the side that looks out to sea, and the soldiers’ on the side that faces the land.</p>
      </Walk>

      <Notebook title="Before you lace up">
        <div id="compare" className="scroll-mt-24"><ArticleTable caption="All eleven, one way. Road times are between the nearest towns or villages, without traffic." head={['Walk', 'Miles', 'Climb', 'Walking time', 'Effort', 'Getting back']} rows={picks.map(({ w }) => [<Link key={w.slug} href={`/walks/${w.slug}/`}>{w.name}</Link>, w.miles, `${w.up} m`, hm(w.mins), effort(w), w.slug === 'lelant-to-st-ives' ? 'Train' : w.slug === 'swanpool-to-maenporth' ? 'Walk back the same way' : home(w)])} /></div>
        <h3>How we chose</h3>
        <p>We measured 32 stretches of the coast path, then picked eleven that give you something to walk towards and a story on the way, with a spread of lengths, coasts and hills. They’re in map order, so number one isn’t the winner. “Easier” means up to 5.5 km with no more than 130 m of climbing. St Ives to Zennor gets a harder grade than its hills deserve, because of what’s underfoot.</p>
        <p>We worked from maps, measurements, old books and published guides. We haven’t walked every one ourselves, and we’ll say so on the page when we have.</p>
        <h3>On the day</h3>
        <ul>
          <li><strong>Check the path is there.</strong> Cliffs fall and paths move. Look at the <a href="https://www.southwestcoastpath.org.uk/walk-coast-path/south-west-coast-path-national-trail/route-changes/" rel="noopener" target="_blank">coast path’s route changes</a> before you leave.</li>
          <li><strong>Sort out the way home first.</strong> Leave the car at the far end and get a bus or taxi to the start. Many coastal buses thin out in winter.</li>
          <li><strong>With a dog,</strong> use a lead near cliffs and livestock, and look up <Link href="/beaches/dog-friendly/">the beach rules</Link>, because some of the coves ban dogs in summer.</li>
          <li><strong>Tell someone where you’re going.</strong> Phone signal comes and goes with every headland.</li>
        </ul>
        <p>None of these quite right? <Link href="/walks/">All 32 walks</Link> can be sorted by distance and climb. For a day without the sea in it, go up on to <Link href="/guides/bodmin-moor-walks/">Bodmin Moor</Link>.</p>
      </Notebook>
    </Feature>
  );
}
