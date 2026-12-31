import Link from 'next/link';
import Feature, { Stop, Prose, Quote, Note, Notebook } from '../../../components/Feature';
import { ArticleTable } from '../../../components/ArticlePage';
import { townPick, townPhoto, photo } from '../../../lib/articles';
import { coverOf } from '../../../lib/features';
import { imgSrc } from '../../../lib/data';

const SLUG = 'best-towns';
const hero = coverOf(SLUG);
export const metadata = { title: 'The best towns in Cornwall, and what they’re really like', description: 'Twelve of the best towns in Cornwall to visit or stay in, from Falmouth and St Ives to St Just and Lostwithiel, with who each one suits and the honest downsides.', alternates: { canonical: '/guides/best-towns/' }, openGraph: { images: [imgSrc(hero)] } };

const picks = [
  townPick('falmouth', { img: photo('falmouth-quay') }), townPick('st-ives', { img: photo('st-ives-harbour') }), townPick('penzance', { img: photo('penzance-quay-street') }),
  townPick('padstow', { img: townPhoto('padstow', 0) }), townPick('fowey', { img: photo('fowey-town') }), townPick('porthleven', { img: photo('porthleven-harbour') }),
  townPick('bude', { img: photo('bude-canal-2') }), townPick('looe', { img: photo('looe-river') }),
  townPick('truro', { img: photo('truro-cathedral') }), townPick('st-just', { img: photo('st-just-2') }), townPick('lostwithiel', { img: photo('lostwithiel-bridge') }), townPick('launceston', { img: photo('launceston-castle') }),
];
const TRAIN = ['Yes', 'Yes, on a branch line', 'Yes, end of the main line', 'No', 'No. Par is nearest', 'No', 'No', 'Yes, on a branch line', 'Yes, main line', 'No. Penzance is nearest', 'Yes, main line', 'No'];

export default function Page() {
  return (
    <Feature slug={SLUG} title="The best towns in Cornwall, and what they’re really like" image={hero} picks={picks} mapTitle="Twelve towns, twelve temperaments"
      deck="One mutinied, one was cheated, one lost its mayor straight after lunch. Choosing where to stay is mostly a question of character."
      lede={<>
        <p>Ask ten people for the best town in Cornwall and you’ll get ten answers and probably an argument. They’ll all be right. It depends who’s asking: the best town for a wet week with a toddler isn’t the best for a honeymoon, and neither’s much use to someone with a surfboard and no money.</p>
        <p>So we’ve thought of them as people. There’s the clever one with the art collection, the one who’s doing very well out of fish, and the one who used to be important and would like you to know it. Each of them has a past. Each has a drawback, which we’ve put in, because the brochures don’t.</p>
        <p>Read it like the seating plan at a wedding. You’ll know who you want to be next to.</p>
      </>}
      quick={<>
        <p><strong>Best for most people:</strong> <a href="#pick-1">Falmouth</a>. Beaches, boats, food and something to do in the rain.</p>
        <p><strong>Best looking:</strong> <a href="#pick-2">St Ives</a>, and it knows. <strong>For food by the harbour:</strong> <a href="#pick-4">Padstow</a> or <a href="#pick-6">Porthleven</a>. <strong>Without a car:</strong> <a href="#pick-3">Penzance</a>.</p>
        <p>Or answer a few questions and let <Link href="/where-to-stay/">our quiz</Link> choose.</p>
      </>}
      sources={[
        { label: 'The 1805 Club: HMS Pickle’s captain', url: 'https://www.1805club.org/memorials/john-richards-lapenotiere' },
        { label: 'National Maritime Museum Cornwall: packet ship passengers', url: 'https://nmmc.co.uk/2025/05/packet-ship-passengers/' },
        { label: 'Cornwall Forever: the Falmouth packets', url: 'https://www.cornwallforever.co.uk/history/the-falmouth-packet-service' },
        { label: 'Tate: Barbara Hepworth’s garden', url: 'https://www.tate.org.uk/art/artists/dame-barbara-hepworth-1274/barbara-hepworth-sculpture-garden' },
        { label: 'Wikipedia: St Ives', url: 'https://en.wikipedia.org/wiki/St_Ives,_Cornwall' },
        { label: 'St Ives Town Council: parking', url: 'https://stivestowncouncil-cornwall.gov.uk/info-page/parking-in-st-ives/' },
        { label: 'Wikipedia: Penzance', url: 'https://en.wikipedia.org/wiki/Penzance' },
        { label: 'Wikipedia: Humphry Davy', url: 'https://en.wikipedia.org/wiki/Humphry_Davy' },
        { label: 'Golowan Festival', url: 'https://golowanfestival.org/' },
        { label: 'Wikipedia: ’Obby ’Oss', url: 'https://en.wikipedia.org/wiki/%27Obby_%27Oss_festival' },
        { label: 'The Post: second homes by parish', url: 'https://www.thepost.uk.com/property/more-than-ps24-million-raised-from-second-home-premium-council-tax-904702' },
        { label: 'Wikipedia: Fowey Gallants', url: 'https://en.wikipedia.org/wiki/Fowey_Gallants' },
        { label: 'Fowey: parking', url: 'https://www.fowey.co.uk/parking-in-fowey' },
        { label: 'Wikipedia: Porthleven', url: 'https://en.wikipedia.org/wiki/Porthleven' },
        { label: 'Wikipedia: Goldsworthy Gurney', url: 'https://en.wikipedia.org/wiki/Goldsworthy_Gurney' },
        { label: 'Wikipedia: Bude Canal', url: 'https://en.wikipedia.org/wiki/Bude_Canal' },
        { label: 'Cornwall Council: flooding in Looe', url: 'https://letstalk.cornwall.gov.uk/looe-flood-defence/faqs' },
        { label: 'Wikipedia: Truro Cathedral', url: 'https://en.wikipedia.org/wiki/Truro_Cathedral' },
        { label: 'Wikipedia: Plen-an-gwary', url: 'https://en.wikipedia.org/wiki/Plen-an-gwary' },
        { label: 'Cornwall Forever: the Duchy Palace', url: 'https://www.cornwallforever.co.uk/places/the-duchy-palace' },
        { label: 'English Heritage: Launceston Castle', url: 'https://www.english-heritage.org.uk/visit/places/launceston-castle/history/' },
      ]}
      note="Each town’s own page has more on parking, food and places to stay, with its own sources.">

      <Prose title="The all-rounders"><p>Big enough for a wet day, small enough to walk home from supper.</p></Prose>

      <Stop p={picks[0]} n={1} layout="wide" title="Falmouth" deck="Always just back from somewhere" caption="Custom House Quay, Falmouth." img={photo('falmouth-quay')}
        know={[['Suits', 'Families, sailors, anyone who hates being bored'], ['Beach', 'Three-quarters of a mile from the centre'], ['Rainy day', 'Maritime museum, art gallery, cinema'], ['Train', TRAIN[0]], ['Think twice', 'It’s a working port, not a cove']]}>
        <p>For more than a hundred and sixty years the Post Office’s packet ships ran from Falmouth to the ends of the earth with the mail, and came back with the news. In November 1805 a lieutenant landed with word of Trafalgar and drove to London in 36 hours, changing horses 21 times. Byron sailed from here, and complained about it in verse. The <em>Beagle</em> came home here, and Darwin was on the night coach within hours.</p>
        <p>It’s never settled down since. There are docks, students, shanty singers and a castle, and small ferries going off in every direction like people leaving a party. In 1810 the packet crews mutinied and the whole trade was taken away for months as a punishment. The town just waited. It’s that sort of place.</p>
        <p>Before anyone built Falmouth, there was a hamlet here called Pennycomequick. We think they should have kept it.</p>
        <p><strong>The drawback:</strong> it’s a real town with real problems, housing first among them. And the sand’s a walk away.</p>
      </Stop>

      <Stop p={picks[1]} n={2} title="St Ives" deck="Beautiful, talented, hard to park" caption="St Ives harbour at low water."
        know={[['Suits', 'Beach people who like galleries'], ['Beach', 'Four, all in the town'], ['Rainy day', 'Tate, the Hepworth museum, the Leach Pottery'], ['Train', TRAIN[1]], ['Think twice', 'July and August']]}>
        <p>The light does it. The town sits on a neck of land with sea on three sides, and the sun bounces up off all of it and gets into everything. Barbara Hepworth found her studio here behind a high wall and said it was “a sort of magic”. It’s still there, with her sculptures standing about in the garden. Bernard Leach and Shoji Hamada started a pottery up the hill in 1920, and it’s still making pots.</p>
        <p>It has darker stories. In 1549, it’s said, the King’s marshal came to lunch with the portreeve, John Payne, and asked him to have a gallows put up while they ate. Then he hanged him on it. That’s about as bad as lunch in St Ives has ever got, though in August you may wait longer for a table.</p>
        <p><strong>The drawback:</strong> everyone else has read about it too. The town council itself says there’s “no way around it” on summer parking. Leave the car at St Erth and take the train: ten minutes along the edge of the bay, and it’s the best way in anyway.</p>
      </Stop>

      <Stop p={picks[2]} n={3} layout="flip" title="Penzance" deck="End of the line, and pleased about it" caption="Quay Street, Penzance." aspect="aspect-[4/5]"
        know={[['Suits', 'Car-free visitors, mixed groups'], ['Beach', 'Shingle; good sand is further along'], ['Rainy day', 'Penlee House, cinema'], ['Train', TRAIN[2]], ['Think twice', 'If you want sand at the door']]}>
        <p>The train gives up here and so, in a good way, do you. There’s a promenade, palm trees, a sea pool like an ocean liner, and in Chapel Street a house got up as an Egyptian temple. In 1595 the Spanish came ashore and set fire to the place. Most of the militia ran for it, and Sir Francis Godolphin was left holding the town with a dozen men.</p>
        <p>Humphry Davy was born here and made his early experiments here too, ruining his sister’s dresses with acid. A friend expected him to “blow us all into the air”. At midsummer the town still does something of the sort: a festival of processions, an ’oss called Penglaz, and dancing in the street at eleven at night.</p>
        <p>Next door is Newlyn, where the fish comes in. Every hill on the British mainland is measured from the level of the sea in Newlyn harbour. So Ben Nevis is 1,345 metres above here.</p>
        <p><strong>The drawback:</strong> it’s got frayed edges. We like those. You might not.</p>
      </Stop>

      <Prose title="The ones by the harbour"><p>Boats, fish, a wall to sit on. All three are lovely, and they’re not cheap.</p></Prose>

      <Stop p={picks[3]} n={4} layout="wide" title="Padstow" deck="Doing very nicely out of fish" caption="The harbour entrance at Padstow."
        know={[['Suits', 'Anyone who plans a holiday round dinner'], ['Beach', 'By ferry to Rock, or a short drive'], ['Rainy day', 'The lobster hatchery'], ['Train', TRAIN[3]], ['Think twice', 'It’s busy, and it isn’t a bargain']]}>
        <p>You can eat here for a week and not have the same fish twice. The harbour’s neat and full of yachts, held up by a gate so they never have to sit in the mud, and there’s a queue for something at most hours of the day.</p>
        <p>But go on May Day. At midnight on 30 April a crowd gathers outside the Golden Lion and sings, with no instruments, in the dark. By morning there are two ’Obby ’Osses in the streets, great black whirling hoops with a mask on top, and everyone in sight drunk on drums. At the end of the day the crowd sings the ’Oss to its death, until next year. People will tell you it’s pagan and older than time. The earliest record is 1803. Stand near the drums and it doesn’t matter.</p>
        <p><strong>The drawback:</strong> nearly a quarter of the homes are second homes, and it shows in winter and on the bill.</p>
      </Stop>

      <Stop p={picks[4]} n={5} title="Fowey" deck="A retired pirate with excellent manners" caption="Fowey from across the water, in the evening."
        know={[['Suits', 'Couples, readers, boat-watchers'], ['Beach', 'Tiny Readymoney Cove'], ['Rainy day', 'The aquarium, a long lunch'], ['Train', TRAIN[4]], ['Think twice', 'Steep, and no place for a big car']]}>
        <p>You’d never guess, looking at the bunting. In the Middle Ages the men of Fowey were licensed to rob the French, and when the licence ran out they went on doing it. They were called the Gallants. In the end, the story goes, the King’s men invited them to a meeting up the river at Lostwithiel, and while they were away took their ships and the chain that guarded the harbour.</p>
        <p>These days it’s all varnish and bookshops. Daphne du Maurier lived here. So did Kenneth Grahame for a while. But every so often a cargo ship the size of a street slides past the end of the restaurant, on its way to load china clay, and everyone stops chewing.</p>
        <p><strong>The drawback:</strong> don’t drive in. At its narrowest the main street is six foot six. Park at the top and walk down: five minutes, and, as the town’s website puts it, a little longer back up.</p>
      </Stop>

      <Stop p={picks[5]} n={6} layout="flip" title="Porthleven" deck="Stands at the front in a storm" caption="Porthleven’s inner harbour, on a kind day."
        know={[['Suits', 'Food lovers, storm-watchers'], ['Beach', 'Long and steep. Dangerous for swimming'], ['Rainy day', 'Watch it, from indoors'], ['Train', TRAIN[5]], ['Think twice', 'If you need gentle water']]}>
        <p>Most harbours turn their backs to the weather. Porthleven was built looking straight at it. You’ve seen the picture: a clock tower, and behind it a wave that seems to be coming in for a word. The tower belongs to an institute of 1884, which now holds the town council and a snooker club. Somebody has almost certainly missed a black because of that wave.</p>
        <p>On other days it’s all gentleness, with boats bobbing in the inner harbour and more good places to eat than a village this size has any right to. There’s a boulder by the harbour mouth that doesn’t match any rock for miles. Nobody knows how it got there.</p>
        <p><strong>The drawback:</strong> the sea here isn’t scenery. Two policemen were killed when their car was swept off the harbour side in 1978. In a storm, stay well back.</p>
      </Stop>

      <Quote by={<>Lord Byron, on leaving Falmouth in 1809</>}>“I shall not survive the racket of this brutal Lisbon Packet.”</Quote>

      <Prose title="Buckets, spades, chips"><p>Proper seaside, with no embarrassment about it.</p></Prose>

      <Stop p={picks[6]} n={7} title="Bude" deck="The nice one, up by Devon" caption="Bude Canal, with coffee."
        know={[['Suits', 'Families, first-time surfers, dogs'], ['Beach', 'Three in town'], ['Rainy day', 'The castle, which is a heritage centre'], ['Train', TRAIN[6]], ['Think twice', 'It’s a long way from everything else']]}>
        <p>If Bude were a person it’d help you carry the pushchair. There are beaches, a <Link href="/guides/sea-pools/#pick-1">sea pool that’s free</Link>, and a canal you can walk along with a dog and an ice cream.</p>
        <p>It’s had its share of odd ideas. In 1830 an inventor called Goldsworthy Gurney decided to build his house on the sand, which there’s a well-known parable about. He floated it on a slab of concrete, and it’s still standing. The canal was built to carry beach sand up into the hills for the fields. The boats had wheels, and were hauled up the slopes.</p>
        <p><strong>The drawback:</strong> geography. It’s about an hour and three-quarters to St Ives. Come for this corner and stay in it.</p>
      </Stop>

      <Stop p={picks[7]} n={8} layout="flip" title="Looe" deck="Has been on holiday since Queen Victoria" caption="Fore Street, East Looe."
        know={[['Suits', 'Children, grandparents, crabbers'], ['Beach', 'Yes, at the end of the street'], ['Rainy day', 'The museum, or the train up the valley'], ['Train', TRAIN[7]], ['Think twice', 'High spring tides']]}>
        <p>There are two Looes, East and West, looking at each other across a river. East has the beach, the chips and the narrow streets. In the old fishermen’s houses there the family lived upstairs, because the ground floor was for the boat. West has the peace and quiet.</p>
        <p>It’s the home of the Shark Angling Club of Great Britain, which is a sentence you should say aloud to a child. Out in the bay is an island where monks once kept a beacon burning for ships.</p>
        <p><strong>The drawback:</strong> the middle of town floods two to four times a year, usually on a big tide, and there isn’t the money yet for a barrier. Ask about it if you’re booking a cottage low down.</p>
      </Stop>

      <Prose title="The ones people drive past"><p>None of these is on the beach. All of them have a better story than the place you were heading for.</p></Prose>

      <Stop p={picks[8]} n={9} title="Truro" deck="The city, singular" caption="Truro Cathedral, rising out of the shops." aspect="aspect-[4/5]"
        know={[['Suits', 'A central base, shopping, trains'], ['Beach', 'No'], ['Rainy day', 'The cathedral, the museum'], ['Train', TRAIN[8]], ['Think twice', 'If you want to hear the sea']]}>
        <p>There’s only one city in Cornwall, and you can walk across it before your coffee’s gone cold. Tin and copper paid for the handsome bits. It was known as the London of Cornwall, by people who may not have been to London.</p>
        <p>The cathedral looks medieval and was finished in 1910. While it was going up, the congregation had to make do with a wooden shed, boiling in summer and perishing in winter. On Christmas Eve 1880 the bishop held a new kind of service in it, with nine lessons and carols. You’ve probably sat through one since.</p>
        <p><strong>The drawback:</strong> commuters. Don’t drive in at half past eight.</p>
      </Stop>

      <Stop p={picks[9]} n={10} layout="flip" title="St Just" deck="Last town before America" caption="Market Square, St Just."
        know={[['Suits', 'Walkers, painters, people who like weather'], ['Beach', 'Sennen, ten minutes’ drive'], ['Rainy day', 'Geevor Tin Mine'], ['Train', TRAIN[9]], ['Parking', 'Free in the town car park; 2 m height limit']]}>
        <p>Granite houses, a clock tower, several pubs, and not much between you and Canada. In 1861 more than nine thousand people lived here, and most of them were after tin. The last mine shut in 1990. What’s left is a small town with a great deal of sky, and engine houses standing about on the cliffs like people waiting for news.</p>
        <p>By the clock is a round grassy bank that looks like a mistake by the council. It’s a medieval theatre. Cornwall used to have more of these playing places, for drama and for wrestling, and only two are left nearly whole. It’s free. Go and stand in the middle and say something.</p>
        <p><strong>The drawback:</strong> it’s a long way from anywhere that isn’t also wonderful.</p>
      </Stop>

      <Stop p={picks[10]} n={11} title="Lostwithiel" deck="Used to run the place" caption="The medieval bridge at Lostwithiel."
        know={[['Suits', 'Train travellers, castle people'], ['Beach', 'Par, 11 minutes’ drive'], ['Rainy day', 'The museum'], ['Train', TRAIN[10]], ['Think twice', 'Only a few places to stay']]}>
        <p>For a while in the Middle Ages this was where the power was. An Earl of Cornwall built himself a palace of offices by the river, with a hall modelled on Westminster’s, and the tin trade was run from it. Then the river silted up, and Parliament’s army burned the records. Everyone went home.</p>
        <p>It’s a dear little place now. You get off the train and walk into town across a bridge that’s been there since the early 1300s. Restormel Castle is a stroll up the valley, and Fowey’s fourteen minutes away. If you’d like to be near things rather than in them, this is the one.</p>
        <p><strong>The drawback:</strong> it’s quiet. That may be the whole idea.</p>
      </Stop>

      <Stop p={picks[11]} n={12} layout="flip" title="Launceston" deck="Say Lanson. Mind the castle" caption="Launceston Castle, still in charge of the view."
        know={[['Suits', 'History lovers, people on the way home'], ['Beach', 'No'], ['Rainy day', 'The castle keep, in a coat'], ['Train', TRAIN[11]], ['Think twice', 'As a base for the sea']]}>
        <p>Cornwall was governed from this hill for six hundred years, and nobody enjoyed it. They called it Castle Terrible. In 1656 George Fox, who founded the Quakers, was locked up here, officially for having long hair. The jailer put him in a cell called Doomsdale and emptied the thieves’ chamber pots on his head.</p>
        <p>You can climb the keep now for the view, which goes a long way into Devon. The poet Charles Causley was born in the town, taught at the primary school he’d gone to himself, and is buried in the churchyard. There are worse things to do on the last day of a holiday than stand there and read one of his.</p>
        <p><strong>The drawback:</strong> the high street’s having a hard time. Buy your sandwiches here, not at the services.</p>
      </Stop>

      <Notebook title="Who should go where">
        <ArticleTable caption="One line each. Click a town for its full guide." head={['Town', 'Go if you want', 'Station']} rows={[
          ['Falmouth', 'A bit of everything'], ['St Ives', 'Beaches and art'], ['Penzance', 'To leave the car at home'], ['Padstow', 'To eat'], ['Fowey', 'Boats and books'], ['Porthleven', 'Big seas and good dinners'], ['Bude', 'An easy family week'], ['Looe', 'The seaside, traditional'], ['Truro', 'To be in the middle'], ['St Just', 'The far west without the crowds'], ['Lostwithiel', 'Peace, with a railway'], ['Launceston', 'A castle on the way home'],
        ].map(([n, w], i) => [<Link key={n} href={picks[i].href}>{n}</Link>, w, TRAIN[i]])} />
        <h3>If it’s pretty you’re after</h3>
        <p>You may not want a town at all. Cornwall’s best-looking places are mostly villages: <Link href="/towns/polperro/">Polperro</Link>, <Link href="/towns/mousehole/">Mousehole</Link>, <Link href="/towns/port-isaac/">Port Isaac</Link>, <Link href="/towns/st-mawes/">St Mawes</Link>, <Link href="/towns/boscastle/">Boscastle</Link> and the twins <Link href="/towns/kingsand/">Kingsand</Link> and <Link href="/towns/cawsand/">Cawsand</Link>. We’ve written about <Link href="/guides/prettiest-villages/">thirteen of the prettiest</Link>, with the parking.</p>
        <Note title="Can’t decide?"><p>Work out which days out you want and stay in the middle of them. An hour’s drive each way soon eats a holiday. <Link href="/where-to-stay/">Try the quiz</Link>, or <Link href="/compare/">put two towns side by side</Link>.</p></Note>
        <h3>How we chose</h3>
        <p>We picked towns with enough in them for at least a day whatever the weather, spread across the county, and each with something that the others haven’t got. We left out Newquay, St Austell, Bodmin and Helston from the twelve, though each has its fans, and Helston has <Link href="/guides/best-pubs/#pick-1">a very good pub</Link>. The history comes from the sources below, and the judgements are ours. We haven’t stayed in every one.</p>
      </Notebook>
    </Feature>
  );
}
