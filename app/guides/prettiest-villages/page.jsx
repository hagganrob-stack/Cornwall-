import Link from 'next/link';
import Feature, { Stop, Prose, Quote, Note, Notebook } from '../../../components/Feature';
import { ArticleTable } from '../../../components/ArticlePage';
import { townPick, townPhoto, photo } from '../../../lib/articles';
import { coverOf } from '../../../lib/features';
import { imgSrc } from '../../../lib/data';

const SLUG = 'prettiest-villages';
const hero = coverOf(SLUG);
export const metadata = { title: 'The prettiest villages in Cornwall, and what’s out of shot', description: 'Thirteen of the prettiest villages in Cornwall to visit or stay in, from Polperro and Mousehole to Lerryn and Altarnun: the stories, the parking and the drawbacks.', alternates: { canonical: '/guides/prettiest-villages/' }, openGraph: { images: [imgSrc(hero)] } };

const picks = [
  townPick('polperro', { img: photo('shell-house') }), townPick('mousehole', { img: townPhoto('mousehole', 0) }), townPick('mevagissey', { img: townPhoto('mevagissey', 2) }),
  townPick('cadgwith', { img: photo('cadgwith-landing') }), townPick('portloe', { img: photo('portloe-notices') }), townPick('coverack', { img: photo('coverack-bay') }),
  townPick('st-mawes', { img: photo('st-mawes-ferry') }), townPick('kingsand', { name: 'Kingsand and Cawsand', img: photo('kingsand-lane') }), townPick('boscastle', { img: photo('boscastle-inner') }),
  { name: 'Veryan', lat: 50.2175, lng: -4.924, img: photo('veryan-round') }, { name: 'Lerryn', lat: 50.3834, lng: -4.6173, img: photo('lerryn-stones') },
  { name: 'Altarnun', lat: 50.603, lng: -4.511, img: photo('altarnun-chapel') }, townPick('calstock', { img: photo('calstock-viaduct') }),
];

export default function Page() {
  return (
    <Feature slug={SLUG} title="The prettiest villages in Cornwall, and what’s just out of shot" image={hero} picks={picks} mapTitle="Thirteen villages"
      deck="A banker to smugglers, a church for tin people, a race with no seagulls in it. The view’s only half of it."
      lede={<>
        <p>You know the picture. White cottages, a small harbour, one red boat placed just so. It’s on the tea towel, the biscuit tin and the calendar in the dentist’s, and when you arrive you find with some relief that it’s true. Cornwall really does look like that.</p>
        <p>What the picture leaves out is why. Nobody built these places to be pretty. They were built steep because the valley was steep, close together because the wind was awful, and facing the sea because that’s where the fish were. The charm crept in later, when nobody could afford to knock anything down.</p>
        <p>So here are thirteen of them, with the bits just out of frame: who made the money, who lost it, how many fishermen are left, and where on earth you put the car.</p>
      </>}
      quick={<>
        <p><strong>The full biscuit tin:</strong> <a href="#pick-1">Polperro</a> or <a href="#pick-2">Mousehole</a>.</p>
        <p><strong>Still properly working:</strong> <a href="#pick-3">Mevagissey</a>, with about sixty registered boats, or <a href="#pick-4">Cadgwith</a>, where they haul them up the beach.</p>
        <p><strong>To get away from the other people reading this:</strong> <a href="#pick-11">Lerryn</a>, <a href="#pick-12">Altarnun</a> or <a href="#pick-13">Calstock</a>. None is on the sea. That’s the trick.</p>
      </>}
      sources={[
        { label: 'Zephaniah Job, the smugglers’ banker (PDF, National Maritime Museum Cornwall)', url: 'https://nmmc.co.uk/wp-content/uploads/2016/04/Zephaniah_Job.pdf' },
        { label: 'Wikipedia: Polperro', url: 'https://en.wikipedia.org/wiki/Polperro' },
        { label: 'Wikipedia: Stargazy pie', url: 'https://en.wikipedia.org/wiki/Stargazy_pie' },
        { label: 'Wikipedia: Penlee lifeboat disaster', url: 'https://en.wikipedia.org/wiki/Penlee_lifeboat_disaster' },
        { label: 'Mousehole Harbour Lights', url: 'https://www.mouseholelights.org.uk/' },
        { label: 'Visit Cornwall: Mousehole', url: 'https://www.visitcornwall.com/destinations/mousehole' },
        { label: 'Mevagissey Harbour: did you know?', url: 'https://www.mevagisseyharbour.co.uk/did-you-know/' },
        { label: 'Cornish Bird: street lighting powered by pilchards', url: 'https://cornishbirdblog.com/electric-cornwall-street-lighting-powered-by-pilchards' },
        { label: 'Wikipedia: Cadgwith', url: 'https://en.wikipedia.org/wiki/Cadgwith' },
        { label: 'Truro Voice: saving the pub in Portloe', url: 'https://www.voicenewspapers.co.uk/your-area/truro-voice/locals-aim-to-save-their-village-pub-in-second-home-haven-760015' },
        { label: 'Hits Radio Cornwall: people power saves village pub', url: 'https://www.hellorayo.co.uk/hits-radio/cornwall/news/people-power-saves-village-pub-in-cornwall-as-locals-raise-over-pound400000' },
        { label: 'Wikipedia: Portloe', url: 'https://en.wikipedia.org/wiki/Portloe' },
        { label: 'Wikipedia: Coverack', url: 'https://en.wikipedia.org/wiki/Coverack' },
        { label: 'Wikipedia: SS City of Paris', url: 'https://en.wikipedia.org/wiki/SS_City_of_Paris_(1888)' },
        { label: 'Wikipedia: St Mawes', url: 'https://en.wikipedia.org/wiki/St_Mawes' },
        { label: 'Wikipedia: St Mawes Castle', url: 'https://en.wikipedia.org/wiki/St_Mawes_Castle' },
        { label: 'English Heritage: St Mawes Castle', url: 'https://www.english-heritage.org.uk/visit/places/st-mawes-castle/' },
        { label: 'Wikipedia: Kingsand', url: 'https://en.wikipedia.org/wiki/Kingsand' },
        { label: 'Wikipedia: Boscastle', url: 'https://en.wikipedia.org/wiki/Boscastle' },
        { label: 'Visit Cornwall: Boscastle', url: 'https://www.visitcornwall.com/destinations/boscastle' },
        { label: 'Wikipedia: Veryan', url: 'https://en.wikipedia.org/wiki/Veryan' },
        { label: 'Wikipedia: Lerryn', url: 'https://en.wikipedia.org/wiki/Lerryn' },
        { label: 'Lerryn: full report on the 2018 Seagull Race', url: 'https://www.lerryn.net/news/items/full-report-on-2018-seagull-race-11-january-2019' },
        { label: 'Wikipedia: Neville Northey Burnard', url: 'https://en.wikipedia.org/wiki/Neville_Northey_Burnard' },
        { label: 'Wikipedia: Altarnun', url: 'https://en.wikipedia.org/wiki/Altarnun' },
        { label: 'Wikipedia: Calstock Viaduct', url: 'https://en.wikipedia.org/wiki/Calstock_Viaduct' },
        { label: 'Wikipedia: Luxulyan', url: 'https://en.wikipedia.org/wiki/Luxulyan' },
        { label: 'The Post: second homes by parish, May 2026', url: 'https://www.thepost.uk.com/property/more-than-ps24-million-raised-from-second-home-premium-council-tax-904702' },
        { label: 'Cornwall Council: car parks', url: 'https://www.cornwall.gov.uk/transport-parking-and-streets/parking/cornwall-council-car-parks/' },
      ]}
      note="Parking prices are from Cornwall Council’s own pages, read on 31 December 2026.">

      <Prose title="The ones on the tea towel"><p>Yes, they’re busy. They’re busy because they’re lovely. Go early, go late, or go in a month with an R in it.</p></Prose>

      <Stop p={picks[0]} n={1} title="Polperro" deck="Banked with the smugglers, and never bounced" caption="The Shell House on The Warren." aspect="aspect-[4/5]"
        know={[['Best for', 'Getting lost in, briefly'], ['Parking', 'At Crumplehorn, half a mile up the valley. Not in the village'], ['Getting down', 'On foot, or by tuk-tuk'], ['Think twice', 'If steps and slopes are hard for you']]}>
        <p>A schoolmaster called Zephaniah Job settled in Polperro in the late 1700s, found that teaching didn’t pay, and noticed that his neighbours, though extremely busy at night, were hopeless with paperwork. He began doing their accounts. One thing led to another and in 1806 he paid £20 for a licence and issued his own banknotes. He was the smugglers’ banker, and a very good one: when he died, there was enough cash in hand to honour every note.</p>
        <p>He’d done so well that he bought the harbour. Four years later a storm smashed it. And after a lifetime of drawing up other people’s wills he died without leaving one. Shortly after the funeral many of his papers were burned, “probably by those anxious” that they shouldn’t be read. You can see their point.</p>
        <p>The village he left is a crack in the coast with houses wedged into it. One on The Warren is covered from top to bottom in shells. There’s no traffic to speak of, because there’s nowhere for it to go.</p>
        <p><strong>Out of shot:</strong> in the summers of the 1970s they reckoned on 25,000 visitors a day. We couldn’t find a newer count. Be here for breakfast.</p>
      </Stop>

      <Stop p={picks[1]} n={2} layout="wide" title="Mousehole" deck="Mowzel. And the lights go out on the nineteenth" caption="Mousehole’s harbour with the tide out." img={townPhoto('mousehole', 0)}
        know={[['Best for', 'Christmas, and low tide in summer'], ['Beach', 'The harbour itself, when the water’s out'], ['Parking', 'Free on the road in, or by the Old Coastguard. Skip the harbour'], ['Bus', 'From Penzance'], ['Think twice', 'About driving in at all']]}>
        <p>On 23 December Mousehole eats a pie with fish heads poking out of the crust, looking at the stars. It’s for Tom Bawcock, who went out in a gale when the village was starving and came home with seven sorts of fish. You’ll be told a landlord made the whole thing up in the 1950s to sell beer. He can’t have. It was in print by 1927. Whether there was ever a Tom is another matter, but the pie’s real, and so’s the look it gives you.</p>
        <p>The harbour lights began in 1963 and people come from all over for them. Each 19 December they’re switched off. On that night in 1981 the Penlee lifeboat <em>Solomon Browne</em> went out from here into a hurricane to a ship called the <em>Union Star</em>. All sixteen people on the two boats died, eight of them volunteers from this village. The coxswain, Trevelyan Richards, had turned a man away because he wouldn’t take two from one family. An American pilot who watched from the rescue helicopter called them “truly the bravest eight men I’ve ever seen”.</p>
        <p>It’s a cheerful place, and it isn’t pretending. But you’ll look at it differently knowing that.</p>
        <p><strong>Out of shot:</strong> this winter the lights run until 3 January.</p>
      </Stop>

      <Stop p={picks[2]} n={3} layout="flip" title="Mevagissey" deck="Lit by pilchards" caption="Slate-hung houses on the inner harbour, with swan." img={townPhoto('mevagissey', 2)}
        know={[['Best for', 'Real boats, pasties, children'], ['Boats', 'About 60 registered'], ['Parking', 'River Street: £3.40 for three hours, the most you can stay. Free after 4pm'], ['Best week', 'Feast Week, at the end of June'], ['Think twice', 'If you’re over 3 tonnes: River Street has a weight limit']]}>
        <p>For a good while this village ran entirely on one small oily fish. The pilchards were salted, pressed and sent to the Navy, whose sailors called them Mevagissey Ducks, with what tone of voice you can imagine. And in 1895, the story goes, there was so much oil left over that they burned it to make electricity and lit the streets. The harbour trust says it was “one of the first” places in the country to do it. A local historian says St Austell had lamps nine years earlier. Neither says how it smelled.</p>
        <p>Andrew Pears, the man with the soap, was born here and kept a barber’s shop before leaving for London in 1789. It’s hard not to see a connection.</p>
        <p>It’s bigger and scruffier than the others in this section and all the better for it. The fishing’s real. So are the gulls: hold your chips like a rugby ball.</p>
        <p><strong>Out of shot:</strong> the harbour trust’s old breakwaters need protecting and, at the last count, it hadn’t found the money. Spend some here.</p>
      </Stop>

      <Prose title="The ones with somebody still fishing"><p>Three coves on the south coast. None has more than a handful of streets.</p></Prose>

      <Stop p={picks[3]} n={4} layout="wide" title="Cadgwith" deck="Thatch, crab and a tin church" caption="Landing a boat at Cadgwith." img={photo('cadgwith-landing')}
        know={[['Best for', 'Sitting on a wall watching other people work'], ['Boats', 'Brought up on the shingle'], ['Eat', 'Crab, obviously'], ['Then', 'A pint at the Cadgwith Cove Inn'], ['Think twice', 'If you want a sandy beach']]}>
        <p>There’s no harbour at Cadgwith. The boats come in and go straight up on the beach, past the people eating ice creams, and that’s that. Around them are old fish cellars and cottages in stone and cob, with thatch pulled well down over their ears.</p>
        <p>In 1904 this cove landed 1,798,000 pilchards in four days. Somebody counted. Three years later the liner <em>Suevic</em> ran on to the rocks off the Lizard in fog, and the men of Cadgwith, who were fishermen with other things to do, rowed out in the lifeboat and helped fetch her passengers in: 227 people were saved by this boat alone.</p>
        <p>On the path from the car park is a tiny church made of tin. In 2024 it was given Grade II listing, which makes it the most distinguished shed in Cornwall.</p>
        <p><strong>Out of shot:</strong> most of the crab goes abroad. Get some before it does. And go on to <Link href="/guides/best-pubs/">the pub</Link>.</p>
      </Stop>

      <Stop p={picks[4]} n={5} title="Portloe" deck="Bought its own pub" caption="Notices at the harbour. They mean it."
        know={[['Best for', 'A lunch, a walk and a think'], ['Boats', 'Two working fishermen at the last report'], ['Pub', 'The Ship Inn, community-owned'], ['On screen', 'The Camomile Lawn, and a bit of About Time'], ['Think twice', 'If you’ve a wide car']]}>
        <p>This may be the most perfect of the lot. A stream, a slip, a few white houses, and cliffs coming down on both sides like a pair of curtains. The road in is so narrow, and the bend at the bottom so tight, that progress simply gave up and went home.</p>
        <p>It’s also a village with hardly anyone in it. In January 2025 a local reporter counted two fishermen, and said second homes made up 83 per cent of the housing. Then the brewery put the Ship Inn up for sale. “The village is closing down,” said one resident. “If there is no village pub, tourists won’t come.”</p>
        <p>So they bought it. Villagers, among them several second-home owners, raised more than £400,000, and by the end of that year the pub belonged to the people who drink in it. If you do one thing in Portloe, you know what it is.</p>
        <p><strong>Out of shot:</strong> the lifeboat was stationed here for seventeen years and never rescued a soul. The first boathouse is now a church. They’d tried everything else.</p>
      </Stop>

      <Stop p={picks[5]} n={6} layout="flip" title="Coverack" deck="Where you can walk to the middle of the Earth" caption="The long curve of the beach at Coverack."
        know={[['Best for', 'Families, windsurfers, geologists'], ['Beach', 'Sand and shingle at low tide, in a long curve'], ['Best day', 'Christmas morning, for the charity swim'], ['Think twice', 'About booking right by the stream in a wet spell']]}>
        <p>Walk along the beach at low tide and somewhere under your feet you cross from the Earth’s crust to its mantle. In most places you’d have to dig for miles. Geologists get quite emotional about it. Everyone else is building a sandcastle on top.</p>
        <p>The hotel on the point is called the Paris, which is not a romantic gesture. The <em>Paris</em> was a liner, and in May 1899 she came out of the fog and ran aground here, all but on top of the <em>Mohegan</em>, which had gone down seven months before with 106 people. The <em>Paris</em> was luckier. She was hauled free, and the village got a name for its hotel.</p>
        <p><strong>Out of shot:</strong> on 18 July 2017 hailstones the size of 50p pieces broke the windows and a flood hit about fifty properties in one afternoon. Two people were lifted off a roof by helicopter. It’s a small stream. Respect it.</p>
      </Stop>

      <Quote by={<>John Leland, touring for Henry VIII, on Boscastle</>}>“a very filthy town and il kept”</Quote>

      <Prose title="The ones with a complicated past"><p>A royal castle that didn’t fancy a fight, a village split between two counties, and one that the Tudor guidebook hated.</p></Prose>

      <Stop p={picks[6]} n={7} title="St Mawes" deck="Surrendered at once, and has been comfortable since" caption="Coming in to St Mawes on the ferry."
        know={[['Best for', 'A treat'], ['Best way in', 'The ferry from Falmouth, all year'], ['Castle', 'Closed until March 2027'], ['Second homes', '27.4% of the parish'], ['Think twice', 'About the bill']]}>
        <p>Henry VIII built a castle on each side of the river mouth to keep out the French. In the Civil War they were both for the King. Pendennis, over the water, held out for months until the garrison was starving. St Mawes took one look and surrendered without a shot, and its guns were rowed across to be fired at Pendennis. They’ve presumably discussed it since.</p>
        <p>It’s a sunny, sheltered, well-polished place, and it knows how to behave. In 2002, and again in 2012, the village children re-enacted the entire Coronation, in detail, with everybody in costume. That’s St Mawes all over.</p>
        <p>By boat it’s less than a mile from Falmouth. By road it’s thirty. Take the boat, sit on the harbour wall, and look at the yachts as if you were choosing.</p>
        <p><strong>Out of shot:</strong> more than a quarter of the homes in the parish are second homes, by the Council’s count in 2026, and that leaves out the holiday lets.</p>
      </Stop>

      <Stop p={picks[7]} n={8} layout="flip" title="Kingsand and Cawsand" deck="Two villages, two counties, one street" caption="Kingsand, where the paint’s competitive."
        know={[['Best for', 'A day out from Plymouth, or a quiet week'], ['Beach', 'Sand and shingle, with rock pools'], ['Parking', '£4.20 for 24 hours in Cawsand. Free after 4pm'], ['No car', 'Bus from Plymouth, and a ferry in summer'], ['Best day', 'May Day, for the Black Prince procession']]}
        more={['/towns/kingsand/', 'More about Kingsand']}>
        <p>Walk down the street and you’ll go from Kingsand into Cawsand without noticing. Until 1844 you’d have gone from Devon into Cornwall. The boundary ran between the houses, and one of them, called Devon Corn, still has the mark. What this did for cream teas isn’t recorded.</p>
        <p>The houses are pink and blue and yellow and stand with their feet almost in the sea. It’s so convincingly of another time that when they made a film about the painter Turner, it was cast as Margate. A midshipman called John Pollard lived here, who’s credited with shooting the man who shot Nelson. We’d have had that on a mug.</p>
        <p>It’s the first bit of the Cornish coast you come to and one of the last that people think of, because they’ve all driven straight past the turning on the way to somewhere further.</p>
        <p><strong>Out of shot:</strong> the sea takes back what it can. The clock tower on the front, put up for a king’s coronation, was half wrecked by the storms of February 2014. They mended it.</p>
      </Stop>

      <Stop p={picks[8]} n={9} layout="wide" title="Boscastle" deck="Filthy then. Magnificent now" caption="The twisting entrance to Boscastle harbour." img={photo('boscastle-inner')}
        know={[['Best for', 'Drama, walkers, witches'], ['See', 'The blowhole, an hour either side of low tide'], ['Parking', 'Cobweb: £5.70 for four hours. Free after 4pm'], ['Shut in winter', 'The witchcraft museum, until early April'], ['Think twice', 'About flip-flops']]}>
        <p>You can’t see the harbour from the sea and you can’t see the sea from the harbour. The inlet twists in between the cliffs, thinks better of it, twists again, and there it is, with the stone walls that Sir Richard Grenville built in 1584. He’s the one who later took on the whole Spanish fleet with a single ship. This looks like his work.</p>
        <p>It isn’t the obvious place for it, but there’s a museum of witchcraft down by the water, and a hole in the rock which, when the swell’s right, fires a jet of water sideways across the harbour mouth. We’re not saying they’re related.</p>
        <p>In August 2004 a flash flood came down the valley and went straight through the village. That year locals set up a gig-rowing club, and they named a boat <em>Torrent</em>. It tells you most of what you need to know about Boscastle.</p>
        <p><strong>Out of shot:</strong> it flooded again in 2007. The walk to do is <Link href="/walks/">out along the cliffs</Link>, with the tourists shrinking behind you.</p>
      </Stop>

      <Prose title="The ones without the sea"><p>Turn inland and the crowds stop as if somebody had shut a gate. These four are as good-looking as any of the others, and nobody’s selling fudge.</p></Prose>

      <Stop p={picks[9]} n={10} title="Veryan" deck="Built to keep the Devil out" caption="Two of the round houses, crosses at the ready."
        know={[['Best for', 'Fifteen minutes and a pint'], ['See', 'Five thatched round houses'], ['Pub', 'The New Inn'], ['Pair it with', 'Portloe, just down the lane'], ['Think twice', 'They’re people’s homes. Look, don’t peer']]}>
        <p>Between 1815 and 1818 the vicar, Jeremiah Trist, built five little round cottages with thatched hats and a cross on top of each. The crosses, it’s said, are to stop the Devil coming in. It appears to have worked. We found no reports.</p>
        <p>About a mile away is a great grassy mound called Carne Beacon. Under it, so they say, there’s a king in a golden boat with silver oars, the same one that brought him over the bay to be buried. There’s no archaeological evidence for it whatever. There never is, is there, for the good ones.</p>
      </Stop>

      <Stop p={picks[10]} n={11} layout="flip" title="Lerryn" deck="The seagull race has no seagulls" caption="Stepping stones at Lerryn, in 1988. They’re still there."
        know={[['Best for', 'Children, dogs, wet feet'], ['See', 'Stepping stones at low water'], ['Pub', 'The Ship Inn, there since at least 1762'], ['Best day', 'The race, in December or early January. Tide decides'], ['Think twice', 'About where you park. Spring tides cover a road']]}>
        <p>Every winter a crowd of people in fancy dress race up and down the river here in anything that floats. There’s one rule. The thing has to be driven by a British Seagull, a sort of outboard motor that was already elderly when your father swore at one. The report on the 2018 race has 26 skippers taking mulled wine at nine in the morning, and one boat “whose transom split in two, as the engine kicked into life”. That was the start line.</p>
        <p>The rest of the year Lerryn’s asleep. There’s a shop that does tea and cakes, a pub, and a river you can cross on stepping stones when the tide’s out. The name’s supposed to mean floods.</p>
        <p><strong>Out of shot:</strong> it was once the bright lights of the Fowey valley. A local man built a pleasure garden in the woods, inspired by the Tivoli in Copenhagen, and in 1968 the regatta drew four thousand people. It never ran again. The plunge pool’s still there under the trees.</p>
      </Stop>

      <Stop p={picks[11]} n={12} title="Altarnun" deck="The boy who carved the preacher" caption="The old chapel. Look above the door." aspect="aspect-[3/4]"
        know={[['Best for', 'A break from the A30'], ['See', 'Burnard’s Wesley, the packhorse bridge, the church'], ['Cost', 'Nothing'], ['Pair it with', <Link key="m" href="/guides/bodmin-moor-walks/">A walk on the moor</Link>], ['Think twice', 'The chapel’s a private house. Admire it from the road']]}>
        <p>Everybody going to Cornwall passes within a mile of this. Hardly anybody stops. There’s a stream, an old stone bridge, and a church so big for the place that it’s called the Cathedral of the Moor.</p>
        <p>But go and find the old Methodist chapel, and look up. Over the door is the head of John Wesley, in stone. It was carved by the boy next door, and that’s not a figure of speech. Neville Northey Burnard was a stonemason’s son and he was sixteen.</p>
        <p>He went to London and became a success. He sculpted prime ministers. Then his daughter died, and he started to drink, and lost his wife and his clients. He came home and tramped the roads of Cornwall, and in 1878 he died in the workhouse at Redruth and was buried in a pauper’s grave. The explorer on top of the tall column in Truro is his. So’s this. We know which we’d rather have.</p>
      </Stop>

      <Stop p={picks[12]} n={13} layout="wide" title="Calstock" deck="A village with a railway over its head" caption="Calstock and its viaduct." img={photo('calstock-viaduct')}
        know={[['Best for', 'Arriving'], ['Best way in', 'The train from Plymouth, over the viaduct'], ['See', 'The view of the thing you just crossed'], ['Pair it with', 'Cotehele, along the river'], ['Think twice', 'If you came for the beach']]}>
        <p>The train from Plymouth leaves Devon by stepping off the edge of it. For a minute there’s nothing on either side of you but air, with the Tamar shining a long way below, and then you’re among the chimney pots of Calstock.</p>
        <p>The viaduct looks like stone, and it’s been flattering itself on that since 1907. It’s made of concrete blocks, 11,148 of them, cast in a yard on the Devon bank. There used to be a steam lift bolted to the side that lowered railway wagons 113 feet to the quay, for anyone who’d been finding the trip too relaxing.</p>
        <p>The mines and the river trade have gone, and now it’s all gardens going down to the water. On the hill by the church, archaeologists who began digging in 2007 found a Roman fort with room for five hundred soldiers. You’d think somebody would’ve mentioned it.</p>
      </Stop>

      <Notebook title="Choosing one">
        <ArticleTable caption="All thirteen, by what you’re after." head={['Village', 'Go for', 'On the sea?']} rows={[
          ['The smugglers’ alleys', 'Yes'], ['Christmas lights, harbour sand', 'Yes'], ['A working port with chips', 'Yes'], ['Boats on the beach', 'Yes'], ['Lunch in the villagers’ own pub', 'Yes'], ['A sandy bay without the crowds', 'Yes'], ['Being spoiled', 'Yes'], ['Painted houses near Plymouth', 'Yes'], ['Wild cliffs', 'Up an inlet'], ['Round houses', 'No'], ['Stepping stones', 'On a creek'], ['One very good carving', 'No'], ['The train ride', 'On a river'],
        ].map(([w, s], i) => [picks[i].href ? <Link key={i} href={picks[i].href}>{picks[i].name}</Link> : picks[i].name, w, s])} />
        <h3>Visit, or stay?</h3>
        <p>For a day, any of them. For a week, think about the ordinary things: a shop you can walk to, somewhere to leave the car, and whether you want to carry a pushchair up that hill every evening. <Link href="/towns/mevagissey/">Mevagissey</Link>, <Link href="/towns/st-mawes/">St Mawes</Link> and <Link href="/towns/boscastle/">Boscastle</Link> are the easiest of the thirteen to live in. In winter some of the smaller ones have more lamp-posts lit than windows. If that sounds bliss, book now.</p>
        <Note title="Four o’clock"><p>Here’s the best parking advice we’ve got. Several of the Council’s village car parks, including the ones at Boscastle, Mevagissey and Cawsand, stop charging at four in the afternoon. The coaches have gone, the light’s turning gold, and it’s free. Come then, and stay for supper.</p></Note>
        <h3>Nearly</h3>
        <p><Link href="/guides/doc-martin-locations/">Port Isaac</Link> has a feature to itself. <Link href="/towns/charlestown/">Charlestown</Link> is a Georgian harbour built from scratch by Charles Rashleigh, who put his former footman in charge of the works and was robbed of about £32,000. Its harbour reopened in April 2026 after its gate failed, but don’t count on seeing tall ships. Luxulyan is worth it for its people: in the early 1980s much of the village sat in a field for six months to stop anyone drilling for a nuclear power station. There isn’t one.</p>
        <h3>How we chose</h3>
        <p>We looked for places that are lovely to walk into, spread round the county, with something going on besides being looked at. Each had to have a story we could check. We left out anywhere big enough to be a town, and those are <Link href="/guides/best-towns/">over here</Link>. “Prettiest” is a matter of opinion and this is ours, put together from research, photographs and maps. We haven’t stayed in them all, and if yours is missing, <Link href="/corrections/">tell us</Link>.</p>
      </Notebook>
    </Feature>
  );
}
