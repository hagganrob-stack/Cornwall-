import Link from 'next/link';
import ArticlePage, { ArticleTable } from '../../../components/ArticlePage';
import { Callout } from '../../../components/Blocks';
import { sightPick, sightPhoto, photo } from '../../../lib/articles';
import { imgSrc } from '../../../lib/data';

const hero = sightPhoto('hurlers-stone-circles');
const title = 'Bodmin Moor walks: tors, stones and waterfalls';
export const metadata = { title: 'Bodmin Moor walks: six of the best, with distances', description: 'Six walks on and around Bodmin Moor, from Rough Tor and the Cheesewring to Golitha Falls, with distances, difficulty, parking and what to take.', alternates: { canonical: '/guides/bodmin-moor-walks/' }, openGraph: { images: [imgSrc(hero)] } };

const IW = 'https://www.iwalkcornwall.co.uk/walk/';
const Route = ({ href, children }) => <p><a href={href} rel="noopener" target="_blank" className="font-medium">{children}</a></p>;
const GROUPS = [
  {
    title: 'Out on the open moor',
    intro: 'Big skies, no shelter and very few signposts. Choose a clear day and carry a proper map.',
    picks: [
      { name: 'Rough Tor and Brown Willy', lat: 50.5972, lng: -4.6218, img: photo('rough-tor'), alt: 'Granite stacks on Rough Tor', facts: ['5.2 miles (8.4 km)', 'Moderate to strenuous', 'Free car park'], text: <><p>The big one. You climb through granite boulders to Rough Tor, then cross to Brown Willy, the highest point in Cornwall. The views go on for miles when it’s clear.</p><p>It’s boggy even in summer. There are two stiles on Brown Willy, and dogs need lifting over the higher one. For something shorter, go up Rough Tor and back: Forestry England describes a walk of three to four miles from its car park.</p><Route href={`${IW}roughtor_and_brown_willy`}>Full route on iWalk Cornwall</Route></> },
      sightPick('the-cheesewring', { name: 'Minions, the Hurlers and the Cheesewring', img: photo('cheesewring'), alt: 'The Cheesewring', facts: ['4.1 miles (6.6 km)', 'Moderate', 'No stiles'], more: ['/things-to-do/hurlers-stone-circles/', 'More about the Hurlers'], text: <><p>If you’ve time for one, make it this. You get three prehistoric stone circles in a line, old mine buildings, and a tower of balanced granite slabs with a wide view across the moor.</p><p>The circles are free to visit in daylight, with free parking about a quarter of a mile away. English Heritage asks for dogs to be on leads. The climb to the Cheesewring is rocky.</p><Route href={`${IW}minions_and_cheesewring`}>Full route on iWalk Cornwall</Route></> }),
      { name: 'Stannon Moor', lat: 50.5897, lng: -4.6496, img: photo('stannon'), alt: 'Stannon stone circle', facts: ['3.9 miles', 'Easy to moderate'], text: <><p>A quieter way to see the north of the moor, with a stone circle and Rough Tor on the skyline. There’s less climbing, but it’s still open ground that’s hard to read in mist.</p><Route href="https://www.iwalkcornwall.co.uk/walks/near/bodmin_moor">Find it on iWalk Cornwall</Route></> },
    ],
  },
  {
    title: 'Woods and water',
    intro: 'More shelter and clearer paths, so these are better on a grey day or with small children.',
    picks: [
      { name: 'Golitha Falls', lat: 50.4894, lng: -4.5037, img: photo('golitha'), alt: 'The River Fowey at Golitha Falls', facts: ['6.1 miles for the full route', 'Easy to moderate', 'Muddy'], text: <><p>The River Fowey tumbles through mossy oak woods in a string of small waterfalls. You can wander by the river for as long as you like, or follow the longer route up to Siblyback Lake.</p><p><strong>The full loop is broken at the moment.</strong> Part of the path at Siblyback is closed, so check before you set out, or stay with the falls.</p><Route href="https://www.iwalkcornwall.co.uk/w/289">Full route on iWalk Cornwall</Route></> },
      sightPick('cardinham-woods', { facts: ['Five marked trails', 'Easy access trail', 'Paid parking, card only'], text: <><p>The easiest to follow. Forestry England has five marked, well-surfaced trails here, including an easy access one, plus a café. It’s the place for buggies, bikes and anyone who doesn’t want to read a map.</p><p>It’s on the edge of the moor, near Bodmin.</p></> }),
      { name: 'Siblyback Lake', lat: 50.5106, lng: -4.4888, img: photo('siblyback'), facts: ['3 miles (5 km) when open', 'Good for wheels', 'Parking from £2'], text: <><p>Normally a circuit beside the water that suits pushchairs, wheelchairs and bikes.</p><p><strong>You can’t walk all the way round right now.</strong> Since 6 November 2026 there’s been no access between the dam and the bridge at the north end. The café, play area and toilets are open, so a there-and-back stroll still works. <a href="https://www.swlakestrust.org.uk/siblyback" rel="noopener" target="_blank">Check for updates</a>.</p></> },
    ],
  },
];

export default function Page() {
  return (
    <ArticlePage slug="bodmin-moor-walks" title={title} image={hero} standfirst="Six walks for a day away from the beach, from the top of Cornwall to a woodland path you can push a buggy along."
      answer={<><p>For one walk with the most to see, go to Minions: stone circles, mine buildings and the Cheesewring in about four miles.</p><p>For the highest point in Cornwall, climb Brown Willy by way of Rough Tor. With small children, choose Cardinham Woods.</p></>}
      criteria={<>
        <p>We wanted something to walk to on every route, a published route with a clear distance and grade, and a mix of open moor and sheltered paths. Distances and grades come from iWalk Cornwall and the places themselves, not from us.</p>
        <p>We haven’t given turn-by-turn directions. The moor is easy to get lost on, so follow the full route pages with a map. We haven’t walked all of these ourselves.</p>
      </>}
      groups={GROUPS}
      before={<Callout tone="warn" title="Mist comes in fast">Much of the high moor has no clear path, no shelter and patchy phone signal. Take an OS map (Explorer 109), a compass and a full set of waterproofs. If you can’t see the tops when you arrive, choose the woods instead.</Callout>}
      sources={[
        { label: 'iWalk Cornwall: Rough Tor and Brown Willy', url: `${IW}roughtor_and_brown_willy` },
        { label: 'iWalk Cornwall: Minions and the Cheesewring', url: `${IW}minions_and_cheesewring` },
        { label: 'iWalk Cornwall: Golitha Falls and Siblyback', url: 'https://www.iwalkcornwall.co.uk/w/289' },
        { label: 'iWalk Cornwall: walks on Bodmin Moor', url: 'https://www.iwalkcornwall.co.uk/walks/near/bodmin_moor' },
        { label: 'English Heritage: Hurlers Stone Circles', url: 'https://www.english-heritage.org.uk/visit/places/hurlers-stone-circles/' },
        { label: 'South West Lakes Trust: Siblyback', url: 'https://www.swlakestrust.org.uk/siblyback' },
        { label: 'Forestry England: Cardinham Woods', url: 'https://www.forestryengland.uk/cardinham-woods' },
      ]}
      note="Closures, prices and opening times were right when we checked. The path at Siblyback could reopen at any time.">
      <h2>All six compared</h2>
      <ArticleTable caption="Pick by the weather as much as by the distance." head={['Walk', 'Distance', 'Effort', 'Best for']} rows={[
        ['Rough Tor and Brown Willy', '5.2 miles', 'Moderate to strenuous', 'The highest point in Cornwall'],
        ['Minions and the Cheesewring', '4.1 miles', 'Moderate', 'The most to see'],
        ['Stannon Moor', '3.9 miles', 'Easy to moderate', 'Peace and quiet'],
        ['Golitha Falls', 'Short, or 6.1 miles', 'Easy to moderate', 'Shade and waterfalls'],
        ['Cardinham Woods', 'Five trails', 'Easy upwards', 'Buggies, bikes and bad weather'],
        ['Siblyback Lake', '3 miles when open', 'Easy', 'Pushchairs, wheelchairs and bikes'],
      ]} />
      <h2>Walking with a dog</h2>
      <p>Sheep, cattle and ponies graze all over the moor. Between 1 March and 31 July dogs must be on a lead of no more than two metres on open access land, to protect birds nesting on the ground. At Golitha Falls, use a short lead for the same months. Near livestock, keep to a lead all year, but let go if cattle chase you.</p>
      <h2>What to wear</h2>
      <p>Waterproof boots, whatever the month. The low ground between the tors holds water even in a dry summer. It’s also windier and colder on top than it is on the coast, so take one more layer than you think you’ll need.</p>
      <h2>Making a day of it</h2>
      <p>The moor is a good plan when the coast is windy or packed. <Link href="/things-to-do/king-donierts-stone/">King Doniert’s Stone</Link> is on the way between Minions and Golitha, and <Link href="/things-to-do/carnglaze-caverns/">Carnglaze Caverns</Link> near St Neot is partly under cover if it rains. <Link href="/towns/liskeard/">Liskeard</Link>, <Link href="/towns/bodmin/">Bodmin</Link> and <Link href="/towns/camelford/">Camelford</Link> are the handiest towns. Want sea views instead? See <Link href="/guides/best-walks/">the best coastal walks</Link>.</p>
    </ArticlePage>
  );
}
