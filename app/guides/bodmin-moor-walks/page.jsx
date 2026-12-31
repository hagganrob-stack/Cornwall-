import Link from 'next/link';
import Feature, { Stop, Prose, Quote, Note, Notebook } from '../../../components/Feature';
import { ArticleTable } from '../../../components/ArticlePage';
import { Callout } from '../../../components/Blocks';
import { sightPick, photo } from '../../../lib/articles';
import { coverOf } from '../../../lib/features';
import { imgSrc } from '../../../lib/data';

const SLUG = 'bodmin-moor-walks';
const hero = coverOf(SLUG);
export const metadata = { title: 'Bodmin Moor walks: tors, stones and lost gold', description: 'Six walks on and around Bodmin Moor, from Rough Tor and the Cheesewring to Golitha Falls, with distances, parking, what to take and the stories out there.', alternates: { canonical: '/guides/bodmin-moor-walks/' }, openGraph: { images: [imgSrc(hero)] } };

const IW = 'https://www.iwalkcornwall.co.uk/walk/';
const Out = ({ href, children }) => <a href={href} rel="noopener" target="_blank">{children}</a>;
const picks = [
  { name: 'Rough Tor and Brown Willy', lat: 50.5972, lng: -4.6218, img: photo('rough-tor'), href: '/towns/camelford/' },
  sightPick('the-cheesewring', { name: 'Minions and the Cheesewring', img: photo('cheesewring') }),
  { name: 'Stannon Moor', lat: 50.5897, lng: -4.6496, img: photo('stannon'), href: '/towns/camelford/' },
  { name: 'Golitha Falls', lat: 50.4894, lng: -4.5037, img: photo('golitha'), href: '/things-to-do/golitha-falls-national-nature-reserve/' },
  sightPick('cardinham-woods'),
  { name: 'Siblyback Lake', lat: 50.5106, lng: -4.4888, img: photo('siblyback'), href: '/towns/liskeard/' },
];

export default function Page() {
  return (
    <Feature slug={SLUG} title="Bodmin Moor walks: tors, stones and lost gold" image={hero} picks={picks} mapTitle="Six ways on to the moor"
      deck="Cornwall’s high, empty middle, where the gold ended up holding a king’s collar studs and the pool with no bottom dried out."
      lede={<>
        <p>Most people meet Bodmin Moor at sixty miles an hour. It’s the brown bit on the A30, somewhere after the last services, when the children ask how long now and the sky gets very big. Then it’s gone, and you’re back among the signs for beaches.</p>
        <p>Take the turning. Up here there are ponies scratching themselves on Bronze Age stones, a hill with a name that’s made schoolchildren happy for generations, and hardly any people at all. It’s a quarter of an hour from the dual carriageway and about four thousand years from anywhere else.</p>
        <p>It isn’t tame. There’s bog in August and mist whenever it likes. But on a clear day, when the car parks on the coast are full by ten, this is where we’d go.</p>
      </>}
      quick={<>
        <p><strong>Doing just one?</strong> Make it <a href="#pick-2">Minions and the Cheesewring</a>: stone circles, mine ruins and a tower of balanced granite in about four miles.</p>
        <p>For the highest point in Cornwall, climb <a href="#pick-1">Brown Willy</a>. With small children or a buggy, go to <a href="#pick-5">Cardinham Woods</a>.</p>
      </>}
      sources={[
        { label: 'iWalk Cornwall: Rough Tor and Brown Willy', url: `${IW}roughtor_and_brown_willy` },
        { label: 'iWalk Cornwall: Minions and the Cheesewring', url: `${IW}minions_and_cheesewring` },
        { label: 'iWalk Cornwall: Golitha Falls and Siblyback', url: 'https://www.iwalkcornwall.co.uk/w/289' },
        { label: 'iWalk Cornwall: walks on Bodmin Moor', url: 'https://www.iwalkcornwall.co.uk/walks/near/bodmin_moor' },
        { label: 'English Heritage: Hurlers Stone Circles', url: 'https://www.english-heritage.org.uk/visit/places/hurlers-stone-circles/history/' },
        { label: 'English Heritage: King Doniert’s Stone', url: 'https://www.english-heritage.org.uk/visit/places/king-donierts-stone/history/' },
        { label: 'Wikipedia: Rillaton Barrow', url: 'https://en.wikipedia.org/wiki/Rillaton_Barrow' },
        { label: 'Wikipedia: Brown Willy effect', url: 'https://en.wikipedia.org/wiki/Brown_Willy_effect' },
        { label: 'Wikipedia: murder of Charlotte Dymond', url: 'https://en.wikipedia.org/wiki/Murder_of_Charlotte_Dymond' },
        { label: 'Discovering Britain: Bodmin Moor walk (PDF)', url: 'https://discoveringbritain.org/content/discoveringbritain/walk%20booklets/Bodmin%20Moor%20walk%20-%20written%20guide.pdf' },
        { label: 'Cornish Bird: Daniel Gumb', url: 'https://cornishbirdblog.com/the-singular-mr-daniel-gumb-his-house-of-rocks/' },
        { label: 'Wilkie Collins, Rambles Beyond Railways, 1851 (Project Gutenberg)', url: 'https://www.gutenberg.org/ebooks/28367' },
        { label: 'Richard Carew, The Survey of Cornwall, 1602 (Project Gutenberg)', url: 'https://www.gutenberg.org/ebooks/9878' },
        { label: 'dumaurier.org: Jamaica Inn', url: 'https://www.dumaurier.org/jamaicainn.php' },
        { label: 'Forestry England: Cardinham Woods', url: 'https://www.forestryengland.uk/cardinham-woods' },
        { label: 'South West Lakes Trust: Siblyback', url: 'https://www.swlakestrust.org.uk/siblyback' },
      ]}
      note="Closures, prices and opening times were right when we checked. The path at Siblyback could reopen at any time. Legends are told as legends.">

      <div className="mx-auto mt-16 max-w-[43rem]"><Callout tone="warn" title="Mist comes in fast">Much of the high moor has no clear path, no shelter and patchy phone signal. Take an OS map (Explorer 109), a compass and full waterproofs. If you can’t see the tops when you arrive, choose the woods.</Callout></div>

      <Stop p={picks[0]} n={1} layout="wide" title="Rough Tor and Brown Willy" deck="Yes, that’s really its name. No, you’re not the first" caption="The granite on top of Rough Tor."
        know={[['Distance', '5.2 miles (8.4 km)'], ['Effort', 'Moderate to strenuous'], ['Parking', 'Free, at the end of the lane'], ['Underfoot', 'Boggy even in summer'], ['Shorter', 'Up Rough Tor and back, 3 to 4 miles'], ['Dogs', 'Need lifting over a stile on Brown Willy']]} more={[picks[0].href, 'Camelford, the nearest town']}>
        <p>Get the sniggering done in the car park. The highest hill in Cornwall is called Brown Willy, and it has been defended. When a campaign in 2012 tried to swap it for the Cornish original, Bronn Wennili, on the grounds that it would be “slightly more attractive to residents and tourists”, residents objected. They liked it as it was.</p>
        <p>The Cornish may mean “hill of swallows”. An older reading says it means “highest hill”, which is accurate but does seem a waste.</p>
        <p>You reach it by way of its neighbour. Rough Tor is said “row-tor”, to rhyme with cow, and it’s the more beautiful of the two: great stacks of granite like piles of plates that someone’s left to soak. A chapel to St Michael once stood in the cairn on the summit, perhaps with a light for travellers. Then you drop to the stream, cross the wet ground, and climb again.</p>
        <p>On top of Brown Willy you may notice that it’s raining somewhere else. This hill is famous among meteorologists. In the right wind it can set off a shower, then another behind it, until there’s a line of rain trailing downwind. One was tracked for 145 miles, all the way to Oxfordshire.</p>
        <p>Before you leave, look for the granite memorial by the ford near the car park. Charlotte Dymond was a servant of 18 when she was killed here in April 1844. Matthew Weeks, a farmhand, was hanged for it in Bodmin, though people have doubted his guilt since. The public paid for the stone. That was a rare thing to do for a servant.</p>
        <p><Out href={`${IW}roughtor_and_brown_willy`}>Follow the full route on iWalk Cornwall</Out>.</p>
      </Stop>

      <Stop p={picks[1]} n={2} title="Minions and the Cheesewring" deck="Sunday sportsmen, a cave-dwelling mathematician and a very expensive pot of studs" caption="The Cheesewring, still up."
        know={[['Distance', '4.1 miles (6.6 km)'], ['Effort', 'Moderate, rocky near the top'], ['Parking', 'Free, a quarter of a mile from the stones'], ['Entry', 'Free, in daylight'], ['Stiles', 'None'], ['Dogs', 'On leads at the circles'], ['Food', 'Bring a flask. The village pub burned down in 2021 and hadn’t been rebuilt when we checked']]} more={['/things-to-do/hurlers-stone-circles/', 'More about the Hurlers']}>
        <p>The Hurlers are three circles of standing stones in a row, and they’re men. They were playing hurling on a Sunday and were turned to granite where they stood. Richard Carew was already telling that story in 1602. When Wilkie Collins came by in 1850 he studied one with a lump on its head, decided it was a nightcap, and concluded that the man “was possibly a sluggard as well as a Sabbath-breaker”.</p>
        <p>These days their chief enemy is the cow. English Heritage says cattle use the stones as scratching posts and wear away the ground around them. So there they stand, four thousand years on, being leaned against.</p>
        <p>A little further on is a grassy hump called Rillaton Barrow. In 1837, workmen looking for stone broke into it and found a skeleton, a dagger and a ribbed gold cup from the Bronze Age. It went to King William IV as treasure, and then, more or less, it was lost in the house. It turned up years later in the royal apartments. The story goes that George V had been keeping his collar studs in it.</p>
        <p>The cup’s in the British Museum now. But kneel at the opening of the barrow and look into the dark, and you may see something glowing. It’s a moss, and it’s called goblin gold.</p>
        <Note title="Mr Gumb at home">
          <p>In the eighteenth century a stonecutter named Daniel Gumb raised a family up here in a house made from one enormous slab. He watched the stars from the roof and carved Euclid’s theorems into the rock beside his door. Quarrying destroyed the original. What you’ll find near the quarry is a rebuilt version, with some of the carving.</p>
        </Note>
        <p>Then the Cheesewring, a stack of flat granite boulders that gets wider as it goes up, like a stone in the middle of falling over for the last few hundred thousand years. It’s named after the pile of pulp in a cider press. The quarry beside it came close to having it down, and it was saved by people making a fuss.</p>
        <p><Out href={`${IW}minions_and_cheesewring`}>Follow the full route on iWalk Cornwall</Out>.</p>
      </Stop>
      <Quote by={<>Wilkie Collins, <em>Rambles Beyond Railways</em>, 1851</>}>If a man dreamt of a great pile of stones in a nightmare, he would dream of such a pile as the Cheese-Wring.</Quote>

      <Stop p={picks[2]} n={3} layout="flip" title="Stannon Moor" deck="A calendar, if you’re patient" caption="Stannon stone circle."
        know={[['Distance', '3.9 miles'], ['Effort', 'Easy to moderate'], ['Underfoot', 'Open ground, hard to read in mist'], ['Company', 'Ponies, probably']]} more={[picks[2].href, 'Camelford, the nearest town']}>
        <p>There are more than seventy stones in the circle at Stannon, and most would barely reach your knee. You could walk past and take it for a badly kept field. Go inside it, though, and look east. Rough Tor fills the skyline with its two tops and a dip between.</p>
        <p>Around May Day, it’s said, the sun comes up through that dip. At the equinoxes it rises over Brown Willy. Nobody can prove that’s why the circle is here. Still, if you had no clock and a great deal of weather, you might well drag seventy stones into place to be sure when spring was.</p>
        <p>Behind you are the old china clay workings, so it isn’t untouched. It is quiet. The ponies you’ll see aren’t exactly wild: they belong to commoners with grazing rights, and get rounded up now and then for their paperwork. In 2016 more than 160 were given passports, which is more than some of us can find on the morning of a holiday.</p>
        <p><Out href="https://www.iwalkcornwall.co.uk/walks/near/bodmin_moor">Find the route on iWalk Cornwall</Out>.</p>
      </Stop>

      <Prose title="The inn, the horses and the pool with no bottom">
        <p>In November 1930, Daphne du Maurier and her friend Foy Quiller-Couch went out riding on the moor and got lost. It grew dark and it poured. In the end they gave up steering and let the horses decide, and the horses walked them to the lights of Jamaica Inn.</p>
        <p>You know what came of that. The inn is still there beside the A30, much enlarged, with a museum, and it’s the most obvious place on the moor for lunch. The name has nothing to do with rum. It’s said to come from the Trelawnys, a local family who governed Jamaica. As for wreckers luring ships on to the rocks with false lights, there’s no clear evidence that anyone ever did.</p>
        <p>A mile or two south is Dozmary Pool, which was known to be bottomless until 1899, when it dried up. In 1602 Carew reported that a bundle of sticks thrown into it would come out at Fowey. Some gentlemen tested this with a boat and nets, and caught “none, saue a fewe Eeles”. The ghost of a wicked steward called Tregeagle is still said to be out there, emptying the pool with a limpet shell. If you hear howling, it’s probably the wind.</p>
      </Prose>

      <Stop p={picks[3]} n={4} layout="wide" title="Golitha Falls" deck="An old wood with a river running through it, loudly" caption="The Fowey, in no hurry to get to the sea."
        know={[['Distance', 'As far as you like; 6.1 miles for the full loop'], ['Effort', 'Easy to moderate'], ['Underfoot', 'Muddy, rooty, slippery on the rocks'], ['Best', 'After rain'], ['Dogs', 'Short lead from March to July'], ['Closed', 'Part of the full loop, at Siblyback']]}>
        <p>Say “Goleetha”. It comes from a Cornish word for an obstruction, and the obstruction is the point: the young River Fowey arrives at a gorge full of boulders and has to throw itself down it.</p>
        <p>Don’t come expecting Niagara. It’s a string of cascades, best after a wet week, in a wood so old that part of it is in the Domesday Book. More than 120 kinds of moss and liverwort grow here, on the rocks, the trees and anything that stands still. In spring it’s a green you don’t see anywhere else. There are otters and dormice, neither of whom will be introducing themselves.</p>
        <p>Beyond the falls are the remains of a copper mine. The longer walk goes on to Siblyback, but part of that path is closed at the moment, so stay with the river. <Out href="https://www.iwalkcornwall.co.uk/w/289">iWalk Cornwall has the route</Out>.</p>
        <p>On the way home, stop at a lay-by for <Link href="/things-to-do/king-donierts-stone/">King Doniert’s Stone</Link>. It’s the carved stump of a ninth-century cross, asking you in Latin to pray for the soul of Doniert. He was probably Dungarth, king of Cornwall, who drowned around 875. There’s a chamber cut in the rock below it, and nobody has worked out why.</p>
      </Stop>

      <Stop p={picks[4]} n={5} title="Cardinham Woods" deck="Easy paths, a café and a mine that was mostly chimney" caption="On the trails at Cardinham."
        know={[['Trails', 'Five, all marked'], ['Effort', 'Easy upwards; Lady Vale is nearly flat'], ['Parking', 'Paid, card only'], ['Café', 'Yes, at the start'], ['Good for', 'Buggies, bikes, dogs, grey days']]}>
        <p>There comes a day in every holiday when no one wants to read a map. This is where to spend it. The paths are surfaced and waymarked, a stream runs alongside, and the café’s at the end where you left it.</p>
        <p>The gentle one is Lady Vale, named after a chapel that stood by the water in the twelfth century. If you’ve energy to burn, climb to Wheal Glynn, a lead mine with a remarkably handsome chimney. That was deliberate. In the 1850s lead was fashionable, and what a mine needed most was investors. The chimney may even have been whitewashed so that they could admire it from further off.</p>
        <p>They’d have done better to look down the shaft. The only output on record is 18 tons of lead ore. It closed in 1859, having lost a fortune. The trade called them “bubble mines”.</p>
      </Stop>

      <Stop p={picks[5]} n={6} layout="flip" title="Siblyback Lake" deck="Half a walk, for now" caption="Siblyback, up on the moor."
        know={[['Distance', '3 miles (5 km) when it’s open'], ['Effort', 'Easy, good for wheels'], ['Parking', '£2 for an hour, £3 for three, £6 all day'], ['On site', 'Café, toilets, play area'], ['Closed', 'Between the dam and the north bridge, since 6 November 2026']]} more={[picks[5].href, 'Liskeard, the nearest town']}>
        <p>We’ve kept this one in because it’s among the few places up here where a wheelchair or a pushchair can get right out beside the water. But you can’t go all the way round. There’s been no access between the dam and the bridge at the north end since 6 November 2026, so go as far as you fancy and come back. <Out href="https://www.swlakestrust.org.uk/siblyback">Check for updates</Out> first.</p>
        <p>It’s a reservoir, finished at the end of the 1960s. An earlier plan would have dammed the Fowey above Golitha and drowned the farms in the valley, so the falls you’ve just been to had a narrow escape.</p>
        <p>Stay late if the sky’s clear. The moor is an International Dark Sky Landscape, and there’s very little up here to spoil it. In January, look for the first snowdrops.</p>
      </Stop>

      <Notebook title="Before you go up">
        <ArticleTable caption="Choose by the weather as much as by the distance." head={['Walk', 'Distance', 'Effort', 'Best for']} rows={[
          ['Rough Tor and Brown Willy', '5.2 miles', 'Moderate to strenuous', 'The highest point in Cornwall'],
          ['Minions and the Cheesewring', '4.1 miles', 'Moderate', 'The most to see'],
          ['Stannon Moor', '3.9 miles', 'Easy to moderate', 'Peace and quiet'],
          ['Golitha Falls', 'Short, or 6.1 miles', 'Easy to moderate', 'Shade and waterfalls'],
          ['Cardinham Woods', 'Five trails', 'Easy upwards', 'Buggies, bikes and bad weather'],
          ['Siblyback Lake', '3 miles when open', 'Easy', 'Pushchairs and wheelchairs'],
        ]} />
        <h3>What to wear</h3>
        <p>Waterproof boots, whatever the month. The low ground between the tors holds water even in a dry summer. It’s windier and colder on top than on the coast, so take one more layer than you think you’ll need.</p>
        <h3>With a dog</h3>
        <p>Sheep, cattle and ponies graze all over the moor. From 1 March to 31 July, dogs must be on a lead of no more than two metres on open access land, to protect birds nesting on the ground. Near livestock use a lead all year, but let go if cattle chase you.</p>
        <h3>How we chose</h3>
        <p>We wanted something to walk to on every route, a published route with a clear distance and grade, and a mix of open moor and sheltered paths. The distances and grades come from iWalk Cornwall and the places themselves. We haven’t given turn-by-turn directions, because the moor is easy to get lost on and you should have a map. We haven’t walked all of these ourselves.</p>
        <p>If it rains, <Link href="/things-to-do/carnglaze-caverns/">Carnglaze Caverns</Link> near St Neot is partly under cover. For walks with the sea in them, see <Link href="/guides/best-walks/">the best coastal walks</Link>.</p>
      </Notebook>
    </Feature>
  );
}
