import Link from 'next/link';
import Feature, { Stop, Prose, Quote, Note, Notebook } from '../../../components/Feature';
import { ArticleTable } from '../../../components/ArticlePage';
import { foodPick, photo } from '../../../lib/articles';
import { coverOf } from '../../../lib/features';
import { imgSrc } from '../../../lib/data';

const SLUG = 'best-pubs';
const hero = coverOf(SLUG);
export const metadata = { title: 'The best pubs in Cornwall, for the day you’re having', description: 'Twelve of the best pubs in Cornwall: by the sea, by the fire, for a sing-song or a proper pint, with the tall stories checked and what to know before you go.', alternates: { canonical: '/guides/best-pubs/' }, openGraph: { images: [imgSrc(hero)] } };

const picks = [
  foodPick('the-blue-anchor-inn', { name: 'Blue Anchor, Helston', img: photo('helston-street') }),
  foodPick('pandora-inn', { name: 'Pandora Inn, Restronguet', img: photo('pandora-inn') }),
  foodPick('cadgwith-cove-inn', { name: 'Cadgwith Cove Inn', img: photo('cadgwith-inn') }),
  foodPick('the-ship-inn-porthleven', { name: 'Ship Inn, Porthleven', img: photo('porthleven-harbour') }),
  foodPick('the-tinners-arms', { name: 'Tinners Arms, Zennor', img: photo('tinners-arms') }),
  foodPick('the-gurnards-head', { name: 'Gurnard’s Head', img: photo('gurnards-head') }),
  foodPick('the-logan-rock-inn', { name: 'Logan Rock Inn, Treen', img: photo('logan-rock-inn') }),
  foodPick('the-star-inn-st-just', { name: 'Star Inn, St Just', img: photo('star-inn') }),
  foodPick('admiral-benbow', { name: 'Admiral Benbow, Penzance' }),
  foodPick('the-driftwood-spars', { name: 'Driftwood Spars, St Agnes', img: photo('driftwood-spars') }),
  { name: 'Blisland Inn', lat: 50.52826, lng: -4.68245, img: photo('blisland-inn') },
  { name: 'Bush Inn, Morwenstow', lat: 50.90688, lng: -4.54944, img: photo('bush-inn') },
];

export default function Page() {
  return (
    <Feature slug={SLUG} title="The best pubs in Cornwall, for the day you’re having" image={hero} picks={picks} mapTitle="Twelve doors to push"
      deck="Wet through, sunburnt, celebrating, sulking. There’s a pub for each. We’ve also checked the stories on the walls, which was a mistake."
      lede={<>
        <p>Every pub in Cornwall is seven hundred years old, was used by smugglers, and has a tunnel. You’ll read it on the menu, somewhere between the specials and the allergens. We went and looked it up. We’re sorry.</p>
        <p>It doesn’t matter in the slightest. A good pub isn’t good because of its date. It’s good because you’ve come in out of the rain and there’s a fire, and the dog’s been noticed before you have, and somebody’s moved along. You can’t list a thing like that, though Historic England does its best.</p>
        <p>So this isn’t a league table. It’s twelve good answers to the question of what sort of day you’re having.</p>
      </>}
      quick={<>
        <p><strong>Just one pint?</strong> The <a href="#pick-1">Blue Anchor</a> in Helston, which has brewed its own since long before that was fashionable.</p>
        <p><strong>By the water:</strong> the <a href="#pick-2">Pandora</a>, from February. <strong>For singing:</strong> <a href="#pick-3">Cadgwith</a> on a Friday. <strong>For dinner:</strong> the <a href="#pick-6">Gurnard’s Head</a>.</p>
        <p><a href="#boasts">How old are they really?</a></p>
      </>}
      sources={[
        { label: 'CAMRA: pub heritage bulletin, December 2026', url: 'https://camra.org.uk/heritage-pubs/bulletins/pub-heritage-bulletin-285-dec-2026' },
        { label: 'CAMRA Cornwall: pub news and guides', url: 'https://cornwall.camra.org.uk/pubnews' },
        { label: 'Blue Anchor: events', url: 'https://www.spingoales.com/events' },
        { label: 'The Pandora Inn: about', url: 'https://www.pandorainn.com/about/' },
        { label: 'Cadgwith Cove Inn', url: 'https://www.cadgwithcoveinn.com/' },
        { label: 'BBC Countryfile: Cadgwith to Lizard Point', url: 'https://www.countryfile.com/walks/cadgwith-lizard-point-cornwall' },
        { label: 'The Ship Inn, Porthleven', url: 'https://theshipinnporthleven.co.uk/' },
        { label: 'The Tinners Arms', url: 'https://tinnersarms.com/' },
        { label: 'The Gurnard’s Head', url: 'https://www.gurnardshead.co.uk/' },
        { label: 'Wikipedia: Logan Rock', url: 'https://en.wikipedia.org/wiki/Logan_Rock' },
        { label: 'Morrab Library: Penzance’s pubs', url: 'https://morrablibrary.org.uk/2026/07/penzance-then-and-now-part-4-pubs-taverns-and-inns-of-penzance-by-sam-hill/' },
        { label: 'Wessex Archaeology: HMS Colossus', url: 'https://www.wessexarch.co.uk/our-work/hms-colossus' },
        { label: 'Driftwood Spars', url: 'https://www.driftwoodspars.co.uk/' },
        { label: 'CAMRA: Blisland Inn', url: 'https://camra.org.uk/pubs/blisland-inn-blisland-139578' },
        { label: 'The Bush Inn, Morwenstow', url: 'https://www.thebushinnmorwenstow.com/' },
        { label: 'Historic England: search the list', url: 'https://historicengland.org.uk/listing/the-list/' },
        { label: 'Food Manufacture: Sharp’s Brewery to close', url: 'https://www.foodmanufacture.co.uk/Article/2026/09/29/sharps-brewery-to-close-with-up-to-40-jobs-at-risk/' },
      ]}
      note="All twelve showed signs of trading in 2026 when we checked in December. Winter hours are short and change without warning, so ring before a special trip.">

      <Stop p={picks[0]} n={1} layout="wide" title="Blue Anchor, Helston" deck="For the day you want a pint and nothing else" caption="Church Street, Helston. The Blue Anchor’s round the corner on Coinagehall Street."
        know={[['Drink', 'Spingo, brewed out the back'], ['Rooms', 'Five, off a stone passage'], ['Go for', 'Conversation'], ['Age, they say', 'The 1400s'], ['Age, says CAMRA', 'The 1700s']]}>
        <p>The beer’s called Spingo, and it’s travelled a few yards. It’s made behind the pub, as it has been since before anyone thought of putting “craft” on a label. The Campaign for Real Ale calls this the oldest working pub brewery in England, one of four that never stopped. It’s strong stuff. There’s one called Middle, and you should treat it as a warning about how far to go.</p>
        <p>Inside it’s a stone passage with small rooms off each side, like a train that’s been here a while. You choose a door and you’ve chosen your evening. The pub will tell you that monks used to stay here in the 1400s. CAMRA thinks it’s eighteenth century. After a second pint you’ll be with the monks.</p>
      </Stop>

      <Stop p={picks[1]} n={2} title="Pandora Inn" deck="For the day you came by boat, or wish you had" caption="The Pandora, thatch and all, on Restronguet Creek."
        know={[['Shut', '4 to 31 January 2027, back 1 February'], ['Arrive', 'On foot or by water, if you can'], ['Look for', 'The scorched windowsills'], ['Age, they say', 'Thirteenth century'], ['On paper', 'A rent of 8s 4d in 1488']]}>
        <p>You come down a lane that gets narrower and narrower, until you’re sure you’ve gone wrong, and there it is: thatch and low walls and a creek full of boats, with a pontoon going out into the middle so you can drink on the water without the bother of a boat.</p>
        <p>It’s named for the ship that was sent after the <em>Bounty</em> mutineers, caught some of them, and sank. In March 2011 the thatch caught fire and the roof went. Nobody was hurt. They built it back as it was, and left some of the burnt beam showing. Pubs around here are fond of claiming scars. This one’s got them.</p>
        <p>You can <Link href="/guides/paddleboarding/#pick-2">paddle here from Loe Beach</Link>, at which point lunch is practically medicinal.</p>
      </Stop>

      <Stop p={picks[2]} n={3} layout="flip" title="Cadgwith Cove Inn" deck="For the day you feel like singing, or being sung at" caption="Cadgwith, with the inn up the street."
        know={[['Tuesday', 'Folk'], ['Friday', 'Sea shanties'], ['Winter', 'Fewer days, so check'], ['Age, they say', '400 years'], ['Our verdict', 'Fair enough']]}>
        <p>Cadgwith is thatched, tiny and still fishes off the beach. On Friday nights the pub fills up and people start to sing, not for you, particularly. If you know the chorus, join in. If you don’t, you will by the fourth.</p>
        <p>It’s said to be in memory of a shipwrecked Irish monk by the name of Saint Inebriatus. We haven’t been able to trace him in the usual reference books.</p>
        <p>Look up. There are rope handles hanging from the beams. According to CAMRA, they’re there for when the pub lists.</p>
      </Stop>

      <Stop p={picks[3]} n={4} title="Ship Inn, Porthleven" deck="For the day the sea’s trying to get in" caption="Porthleven. The Ship is on the harbour, facing all this."
        know={[['Best', 'In filthy weather'], ['Sit', 'By the fire, near a window'], ['Out the back', 'The old smithy'], ['Safety', 'Keep off the harbour walls in a storm']]}>
        <p>It sits at the side of the harbour, and it was made for January. There’s a big open fire. There’s a window. On one side of the glass, you, with a pint. On the other, several thousand miles of Atlantic arriving all at once.</p>
        <p>Please watch it from in here. People have died on that harbour side.</p>
      </Stop>

      <Stop p={picks[4]} n={5} layout="wide" title="Tinners Arms, Zennor" deck="For the day the coast path nearly finished you off" caption="The Tinners Arms, in the sun, for once."
        know={[['Bookings', 'None. First come'], ['Food', 'Stops early'], ['Thursday', 'Folk'], ['Next door', 'The mermaid in the church'], ['Age, they say', '1271'], ['The listing says', 'Probably early 1700s']]}>
        <p>If you’ve <Link href="/guides/best-walks/#pick-6">walked from St Ives</Link>, you’ve earned this more than anyone who’s ever been in a pub. You’ve done six miles of bog and boulder, and now there’s a wall to lean on and somebody asking what you’d like.</p>
        <p>D. H. Lawrence had a fortnight here in 1916, while he looked for a cottage. He was happy, for him, and wrote about the sea. The later part of his stay in Zennor went less well: he was suspected of signalling to submarines and told to leave the county. The pub has forgiven everyone.</p>
        <p>In the church next door there’s a mermaid carved on a bench. She’s said to have lured away a chorister. You can see why he’d want to be sure of his supper first.</p>
      </Stop>
      <Quote by={<>D. H. Lawrence, on Zennor, 1916</>}>“At Zennor one sees infinite Atlantic, all peacock-mingled colours.”</Quote>

      <Stop p={picks[5]} n={6} title="Gurnard’s Head" deck="For the day that deserves a proper dinner" caption="The headland the pub is named after."
        know={[['Find it', 'It’s yellow. You’ll manage'], ['Book', 'Yes'], ['Wednesdays', 'Bottle Shop nights, November to March'], ['Road', 'The B3306']]}>
        <p>In all that green and grey, somebody painted a pub the colour of egg yolk. You can see it from about a mile off, which is handy in fog. It’s more of a dining pub than a local, with rooms upstairs, and nobody will think the less of you for having three courses in walking boots.</p>
        <p>Before you eat, cross the road and walk out to the head itself. It’s a short walk, it has the outline of a very ugly fish, and it’ll make the pudding legal.</p>
      </Stop>

      <Stop p={picks[6]} n={7} layout="flip" title="Logan Rock Inn, Treen" deck="For the day you’ve done something stupid" caption="The Logan Rock Inn at Treen."
        know={[['Open', '11 to 11 daily, says the pub'], ['Ask about', 'The bill'], ['Behind the bar', 'The same landlady for 45 years'], ['Walk', 'Out to the rock from the door']]}>
        <p>In April 1824 a young naval officer named Hugh Goldsmith took a dozen men up the cliff behind Treen. There was a famous rock there, a huge one, balanced so finely that you could rock it with a hand. It was said that nothing could knock it down. So he knocked it down.</p>
        <p>The locals made their living from visitors who came to see it rock. They told the Admiralty, and Goldsmith was told to put it back. It took more than sixty men, thirteen capstans and seven months. Thousands came to watch. The bill was £130 8s 6d, and it’s said there’s a copy of it at the pub.</p>
        <p>Anita George has been behind the bar for 45 years, longer than any other landlady at the St Austell Brewery, and has helped to raise more than a million pounds for local causes. The regulars say “Mother”. So whatever you’ve done today, it’s been done worse, and somebody’ll pour you a drink.</p>
      </Stop>

      <Stop p={picks[7]} n={8} title="Star Inn, St Just" deck="For the day you’d like to be told a story" caption="The Star, St Just, in 2007."
        know={[['Kind', 'A drinkers’ pub'], ['Walls', 'Mining relics'], ['Form', 'In 44 of the first 50 Good Beer Guides'], ['Said to have slept here', 'John Wesley']]}>
        <p>Nobody’s going to bring you anything on a slate. The Star’s a town pub with low beams and bits of the old mines on the walls, and if you’re there for an hour, says CAMRA, the locals are “always ready to spin a yarn or two”. Some of it may be true.</p>
        <p>John Wesley is supposed to have lodged here when he came to preach to the miners. He was a great man, and he had views on drink. We’d like to know what he said about the beer.</p>
      </Stop>

      <Stop p={picks[8]} n={9} layout="plain" title="Admiral Benbow, Penzance" deck="For the day you wanted to be a pirate"
        know={[['Find it', 'Chapel Street. There’s a man on the roof'], ['Kitchen', 'No food on Mondays or Tuesdays'], ['Next door but a few', 'The Turks Head'], ['Looks', 'About 1700'], ['Is', 'Two cottages, knocked together in the twentieth century']]}>
        <p>There’s a man crawling along the roof. He’s concrete. He’s looking out for the excisemen, and he sets the tone.</p>
        <p>Inside it’s every pirate film you’ve ever seen, and it’s glorious, and it’s about as old as a Ford Cortina. It was put together out of two cottages by a diver called Roland Morris. But he’s the best bit. In 1974 Morris found the wreck of HMS <em>Colossus</em> off Scilly, which had gone down with a load of Greek vases belonging to Sir William Hamilton, whose wife was Nelson’s Emma. They brought up about 35,000 pieces. Some have been glued back together and are in the British Museum.</p>
        <p>So the pirate pub was built by a real treasure hunter, and hardly anybody mentions it. For something older, go up the street to the Turks Head, which the town’s library says is one of the few stone buildings to survive the Spanish burning the place in 1595.</p>
      </Stop>

      <Stop p={picks[9]} n={10} layout="flip" title="Driftwood Spars" deck="For the day you’ve been in the sea" caption="The Driftwood Spars at Trevaunance Cove."
        know={[['Where', 'Trevaunance Cove, St Agnes'], ['Beer', 'Its own'], ['Has been', 'A tin store, a chandlery, a sail loft, a fish cellar'], ['Look for', 'The ships’ clocks']]}>
        <p>You’ve been knocked about by the waves at Trevaunance Cove and your hair’s stiff. It’s about a minute’s walk. The beams that hold up the ceiling came out of wrecks, and they gave the place its name. It’s been useful all its life: it kept tin, then rope, then sails, then pilchards, and now it brews its own beer.</p>
        <p>There’s supposed to be a wreckers’ tunnel. Of course there is.</p>
      </Stop>

      <Stop p={picks[10]} n={11} title="Blisland Inn" deck="For the day you’re serious about beer" caption="The Blisland Inn, on the green."
        know={[['Where', 'The edge of Bodmin Moor'], ['Known for', 'Real ale, thousands of kinds over the years'], ['CAMRA', 'National Pub of the Year, 2000'], ['Pair with', 'A walk on the moor']]} more={['/guides/bodmin-moor-walks/', 'Walks on Bodmin Moor']}>
        <p>It’s got a village green with trees on it, which is so unusual in Cornwall that people come over to check. The pub sits at the side like something from a jigsaw. In 2000 it was named the best in Britain by people who take these things extremely seriously, and it’s still winning: the local branch made it a pub of the season in autumn 2026.</p>
        <p>They’ve had something like four thousand different ales through here. You won’t catch up. Start at the left.</p>
      </Stop>

      <Stop p={picks[11]} n={12} layout="wide" title="Bush Inn, Morwenstow" deck="For the last day" caption="The Bush at Morwenstow."
        know={[['Where', 'The top left corner of Cornwall'], ['Eat', 'Beef from their own farm, half a mile off'], ['Walk', 'To Hawker’s driftwood hut on the cliff'], ['Age, they say', '950'], ['Evidence', 'We looked']]} more={['/guides/cornwall-road-trip/#pick-7', 'The road that ends here']}>
        <p>Any further and you’d be in Devon. There’s a church, a cliff, a few houses, and then this, flying a pair of flags. It says on the website that it goes back to the year 950. If it’s true it’s about as old as England, and they’ve been very relaxed about not putting up a plaque.</p>
        <p>What we can tell you is that the beef walks about half a mile away. Have the beef. Then go out to the edge, where a vicar called Hawker built himself a hut out of wrecked ships and sat in it writing poems. Look at the sea until you feel ready to go home.</p>
      </Stop>

      <section id="boasts" className="scroll-mt-20">
        <Notebook title="Boast against evidence">
          <ArticleTable caption="What the pub says, and the best we could find. No pub was harmed." head={['Pub', 'It says', 'The record suggests']} rows={[
            ['Bush Inn', 'AD 950', 'Nothing we could find'], ['Tinners Arms', 'Built in 1271', 'Probably early eighteenth century'], ['Pandora Inn', 'Thirteenth century', 'Recorded in 1488; mostly seventeenth and nineteenth century'], ['Turks Head', 'Nearly 800 years', 'Said to have survived the fire of 1595'], ['Blue Anchor', 'The 1400s', 'Eighteenth century, says CAMRA'], ['Ship Inn, Porthleven', 'Seventeenth century', 'About 1800 to 1810'], ['Cadgwith Cove Inn', '400 years', 'Seventeenth century. Well done, Cadgwith'],
          ]} />
          <p>The dates in the last column mostly come from the official listings and from CAMRA. A listing describes the building that’s standing now. There may well have been an older one on the spot, so everyone can go on arguing.</p>
          <h3>What to drink</h3>
          <p>Ask what’s brewed nearby. Don’t assume it’s Doom Bar. The brewery at Rock that made its name was due to close at the end of 2026, and the cask beer’s being made elsewhere. St Austell is still brewing here, and so are plenty of small ones.</p>
          <Note title="One of you is driving"><p>Most of these are at the end of a dark lane with no bus. Decide who before the first round, or stay the night: several have rooms.</p></Note>
          <h3>How we chose</h3>
          <p>We looked for pubs that somebody independent rates, usually CAMRA, or that have a real story, and that we could show were trading in 2026. Then we spread them around and gave each a job. We haven’t drunk in all of them. Nobody paid to be in, and we left out a few famous ones because we weren’t sure they were open.</p>
          <p>The thatched pub at the top of the page is the <Link href="/food-and-drink/old-albion-inn/">Old Albion at Crantock</Link>. For Sunday lunch, see <Link href="/food-and-drink/sunday-roast/">our roast dinners</Link>, or look through <Link href="/food-and-drink/">everywhere to eat on the map</Link>.</p>
        </Notebook>
      </section>
    </Feature>
  );
}
