import Link from 'next/link';
import Feature, { Stop, Prose, Quote, Note, Notebook } from '../../../components/Feature';
import SealYear from '../../../components/SealYear';
import { Callout } from '../../../components/Blocks';
import { sightPick, beachPhoto, photo, townPhoto } from '../../../lib/articles';
import { coverOf } from '../../../lib/features';
import { imgSrc } from '../../../lib/data';

const SLUG = 'where-to-see-seals';
const hero = coverOf(SLUG);
export const metadata = { title: 'Seals in Cornwall: where, when and how to see them', description: 'Where to see seals in Cornwall, from Godrevy to the Lizard, by boat or at the rescue centre, with the best months, what they’re up to and how not to disturb them.', alternates: { canonical: '/guides/where-to-see-seals/' }, openGraph: { images: [imgSrc(hero)] } };

const picks = [
  sightPick('national-trust-godrevy', { name: 'Mutton Cove, Godrevy', lat: 50.2401, lng: -5.3899, img: photo('mutton-cove') }),
  { name: 'Seal Island, from St Ives', lat: 50.219, lng: -5.542, img: photo('seal-water'), href: '/towns/st-ives/' },
  { name: 'Newquay harbour', lat: 50.4166, lng: -5.085, img: beachPhoto('towan-beach'), href: '/towns/newquay/' },
  sightPick('national-trust-lizard-point', { name: 'Lizard Point' }),
  sightPick('mullion-cove', { name: 'Mullion Cove' }),
  sightPick('cornish-seal-sanctuary', { name: 'Cornish Seal Sanctuary, Gweek' }),
];

export default function Page() {
  return (
    <Feature slug={SLUG} title="Where to see seals in Cornwall" image={hero} picks={picks} mapTitle="Six places to look"
      deck="They sleep standing up, commute to the Isle of Man and have a Latin name that means hook-nosed sea pig. Here’s how to meet them politely."
      lede={<>
        <p>You usually hear them first. You’re on a cliff path, admiring the view and thinking about lunch, and from somewhere below comes a long, mournful, slightly rude noise, like someone blowing across a bottle in a bad mood.</p>
        <p>Look over, carefully, and the rocks move. What you took for a beach of boulders is forty grey seals, lying about in every possible position, complaining about each other.</p>
        <p>Cornwall’s a very good place for this. But a seal on a beach isn’t there for us. It’s come ashore to rest, digest, moult or have a baby, and the best thing you can do for it is leave no sign that you came. That’s the art of seal watching: being the most boring thing on the coast.</p>
      </>}
      quick={<>
        <p><strong>Wild seals:</strong> walk out to <a href="#pick-1">Mutton Cove at Godrevy</a> in winter, near low tide, and look down from the cliff.</p>
        <p><strong>Promised a small child a seal?</strong> Go to the <a href="#pick-6">Cornish Seal Sanctuary</a> at Gweek, where you’re certain to see one.</p>
      </>}
      sources={[
        { label: 'South West Coast Path: seal watching in Cornwall and Devon', url: 'https://blog.southwestcoastpath.org.uk/2025/02/20/seal-watching-in-cornwall-and-devon/' },
        { label: 'Seal Research Trust', url: 'https://www.sealresearchtrust.com/amazing-seals' },
        { label: 'Cornwall Mammal Group: grey seal', url: 'https://www.cornwallmammalgroup.org/grey-seal' },
        { label: 'Visit Cornwall: seal pup season', url: 'https://www.visitcornwall.com/things-to-do/insider-recommendations/seal-pup-season-in-cornwall-what-you-should-know' },
        { label: 'National Trust: seal-spotting guidance', url: 'https://www.nationaltrust.org.uk/discover/nature/wildlife/seal-spotting-guidance' },
        { label: 'National Trust: Godrevy', url: 'https://www.nationaltrust.org.uk/visit/cornwall/godrevy' },
        { label: 'National Trust: Lizard Point', url: 'https://www.nationaltrust.org.uk/visit/cornwall/lizard-point' },
        { label: 'Wildlife Insight: Godrevy Point', url: 'https://www.wildlifeinsight.com/seawatching-in-cornwall/godrevy-point-cornwall-guide-to-watching-dolphins-seals-basking-sharks-and-seabirds/' },
        { label: 'Trinity House: Godrevy lighthouse', url: 'https://trinityhouse.co.uk/lighthouses-and-lightvessels/godrevy-lighthouse' },
        { label: 'Wikipedia: Godrevy lighthouse', url: 'https://en.wikipedia.org/wiki/Godrevy_Lighthouse' },
        { label: 'Manx Radio: the commuting seal', url: 'https://www.manxradio.com/news/isle-of-man-news/shes-a-real-commuter-between-cornwall-and-the-isle-of-man' },
        { label: 'Akademi Kernewek: place names with reun', url: 'https://www.akademikernewek.org.uk/place-names/etymology/reun' },
        { label: 'Visit Newquay: Newquay harbour', url: 'https://www.visitnewquay.org/things-to-do/newquay-harbour-p472393' },
        { label: 'St Ives Boats', url: 'https://www.stivesboats.co.uk/' },
        { label: 'Cornish Seal Sanctuary', url: 'https://sealsanctuary.sealifetrust.org/' },
        { label: 'GOV.UK: protected marine species, seals', url: 'https://www.gov.uk/government/publications/protected-marine-species/seals' },
      ]}
      note="Boat prices are from the operator’s website when we checked, and can change.">

      <div className="mx-auto mt-16 max-w-[43rem]"><Callout tone="warn" title="Stay at least 100 metres away">If a seal lifts its head and looks at you, you’re too close, so back away slowly. Whisper, keep dogs on a short lead, and never get between a seal and the sea.</Callout></div>

      <Stop p={picks[0]} n={1} layout="wide" title="Mutton Cove, Godrevy" deck="The big one, and it’s free" caption="Mutton Cove, from the only place you should see it: above."
        know={[['Best months', 'December to March'], ['Tide', 'Low. At high water the beach disappears'], ['Walk', 'Short, along the headland'], ['Parking', 'National Trust'], ['Cost', 'Free, apart from parking'], ['Take', 'Binoculars and a warm hat'], ['Watch', 'The cliff edge isn’t fenced']]} more={['/things-to-do/national-trust-godrevy/', 'More about Godrevy']}>
        <p>In the middle of winter there can be more than a hundred seals on this one small beach. They come in to loaf. From the cliff you see all of it: the big scarred bulls, the smaller females with their pale, blotchy bellies, and the one who’s chosen the best spot and is being shouted at for it.</p>
        <p>There’s no way down, and please don’t look for one. Signs ask you to keep your voice low, because it takes only one barking dog to send the whole lot stampeding into the sea. That’s the worst thing you can do to a seal, and it’s usually done by somebody who was having a lovely time.</p>
        <p>Then look up, because there’s a lighthouse too. It was built after the steamer <em>Nile</em> hit the reef in 1854 and was lost with everyone aboard. In September 1892 a girl of ten called Virginia Stephen came out in a boat and signed the visitors’ book. She grew up to be Virginia Woolf. She did set <em>To the Lighthouse</em> in the Hebrides, but nobody at Godrevy believes a word of it.</p>
      </Stop>

      <Prose title="What they’re actually doing">
        <p>Mostly, nothing. If you see one upright in the water with just its nose out, like a bottle that’s lost its message, it’s asleep. That’s called bottling.</p>
        <p>When they do go to work it’s impressive. A diving seal breathes <em>out</em> before it goes, which seems reckless. Its nostrils close by themselves and need a muscle to open. Its heart drops from around 120 beats a minute to just a few. Then it goes to look for its dinner on the bottom, in the dark.</p>
        <p>Pups are born from late summer, in white fur, on a milk that’s 60 per cent fat and is said to look like mayonnaise. They put on about two kilos a day. It has to be fast, because their mothers leave after a few weeks, and roughly half of all pups don’t see their first birthday. That’s why it matters so much not to frighten one.</p>
        <SealYear rows={[
          { name: 'Pups', when: 'August to January', text: 'Stay well out of sight. A mother may not come back if she sees or smells people', color: '#ff8d74', spans: [[7, 11], [0, 0]] },
          { name: 'Big winter gatherings', when: 'December to March', text: 'The best time for Mutton Cove', color: '#ffd166', spans: [[11, 11], [0, 2]] },
          { name: 'Moulting', when: 'Winter into spring', text: 'They grow a new coat, itch, and lie ashore for longer', color: '#8fdcd2', spans: [[11, 11], [0, 3]] },
          { name: 'Out on the rocks', when: 'Summer', text: 'The best months for a boat trip', color: '#7fb6e6', spans: [[4, 7]] },
        ]} />
      </Prose>

      <Stop p={picks[1]} n={2} title="Seal Island, from St Ives" deck="By boat, with the wind in your sandwiches" caption="A grey seal off Godrevy, wondering what you’re doing."
        know={[['Trip', 'About an hour'], ['Cost', 'From £30 adult, £15 child'], ['Season', 'Calm days, mostly spring to autumn'], ['Book', 'At the harbour or online'], ['Ask', 'How close they go']]} more={['/towns/st-ives/', 'More about St Ives']}>
        <p>Three and a half miles west of the harbour is a scatter of rocks the maps call The Carracks and everyone else calls Seal Island. In summer, when the beaches are ours, this is where a good many of them are.</p>
        <p>The boat ride is half the fun. You bounce along under the cliffs that make <Link href="/guides/best-walks/#pick-6">the walk to Zennor</Link> so hard, feeling smug. Then the engine drops, and round grey heads come up one at a time to have a look at you.</p>
        <p>Before you pay, ask the skipper how they approach. The good ones keep their distance, switch to a whisper and leave if the seals start to shuffle. That’s who you want to go with.</p>
      </Stop>

      <Stop p={picks[2]} n={3} layout="flip" title="Newquay harbour" deck="The professionals" caption="Towan Beach, beside the harbour."
        know={[['Cost', 'Free'], ['When', 'As the boats come in, towards evening'], ['Good for', 'Children and chips'], ['Rule', 'Don’t feed them, chips included']]} more={['/towns/newquay/', 'More about Newquay']}>
        <p>A couple of seals have made a career of this harbour. According to the town’s own guide, they follow the fishing boats in at the end of the day, on the very sound principle that fish come off fishing boats.</p>
        <p>Watch from the wall. Don’t throw them anything, however much they look at you. A seal that’s learned people mean food can get pushy, and it’s a large animal with a dog’s teeth.</p>
        <p>There’s a tradition of this. If you go to Looe, there’s a bronze of a one-eyed bull seal called Nelson beside the harbour, put there after 25 years of the same arrangement.</p>
      </Stop>

      <Prose title="Some seals we’d like to meet">
        <p>Every grey seal has its own pattern of spots and blotches, and it keeps it for life. For more than twenty years volunteers around Cornwall have been photographing them and matching the pictures, one smudge at a time. So a grey lump on a rock turns out to have a name and a past.</p>
        <p>There’s Chairlift, who has one on his fur. There’s Ghost, who had 20 pups in 21 years. There’s Sate, who swam the whole Cornish coast in four days, presumably for a reason.</p>
        <p>And there’s Tulip Belle. She spends her time in Cornwall, but when she’s ready to have a pup she swims to the Isle of Man, has it, and swims back: a round trip of about 900 kilometres. Somebody worked that out by going through hundreds of photographs until the same spots turned up in both places.</p>
        <Note title="A word of Cornish"><p>A seal is <em>reun</em>. It’s on the map if you know where to look. Black Rock, in the mouth of Falmouth harbour, was <em>An Garrek Reun</em>, the seal rock, and the village of Cargreen on the Tamar has the same word in it.</p></Note>
      </Prose>

      <Stop p={picks[3]} n={4} title="Lizard Point" deck="As far south as you can get, with someone to ask" caption="The old lifeboat station at Lizard Point."
        know={[['Cost', 'Free to visit; pay to park'], ['Watchpoint', 'Volunteers from 1 April'], ['Also look for', 'Dolphins, choughs'], ['Café', 'Yes, on the cliff']]}>
        <p>What you want, when you’ve been staring at a wet rock for ten minutes and it still might be a seal, is an expert. At the southern tip of Britain there’s one waiting. The National Trust’s Wildlife Watchpoint is staffed by volunteers from the start of April. They’ll lend you binoculars and tell you, kindly, that it’s a rock.</p>
        <p>There are usually seals below somewhere, hanging about in the swirl between the reefs. While you’re looking, you may get a chough or a passing dolphin thrown in.</p>
      </Stop>

      <Stop p={picks[4]} n={5} layout="flip" title="Mullion Cove" deck="No promises, very nice harbour" caption="Mullion’s harbour walls."
        know={[['Cost', 'Free'], ['Odds', 'Decent, not guaranteed'], ['Bring', 'Time'], ['Pair with', 'The cliff walk to Kynance']]}>
        <p>The National Trust lists seals among the locals at this little harbour on the west side of the Lizard. It’s a place to sit on a wall in the sun and let one turn up. If it doesn’t, you’ve still sat on a wall at Mullion Cove, and the afternoon has gone very well.</p>
      </Stop>

      <Stop p={picks[5]} n={6} img={townPhoto('gweek', 1)} title="Cornish Seal Sanctuary" deck="It began with one pup and a man who lived near the beach" caption="The Helford River at Gweek. The sanctuary’s on the bank a little way down."
        know={[['Certainty', 'Total'], ['Cost', 'Paid entry; book online'], ['Pups', 'Most come in over autumn and winter'], ['Check', 'The day’s feeding times'], ['Good for', 'Children, rain, both']]}>
        <p>In the winter of 1958 a newborn seal washed up on the beach at St Agnes, still with its cord. Ken Jones lived about a hundred yards away. He picked it up, took it home and put it in his garden. Word got round, as it does, and people began bringing him more.</p>
        <p>By 1975 there were too many for one small pool, and the whole operation moved to Gweek, at the top of the Helford River, where it still is. Injured and orphaned pups are patched up, fattened and put back in the sea. The ones who’d never manage out there stay for good.</p>
        <p>It’s the only place on this page where you can get a proper look at one. After an hour here, the shapes you see from the cliffs make a lot more sense.</p>
      </Stop>
      <Quote by={<>The Seal Research Trust’s way of putting how rare they are</>}>“Still fewer grey seals in the UK than red squirrels.”</Quote>

      <Notebook title="Seal manners">
        <h3>If you find a pup on its own</h3>
        <p>Leave it where it is. It may be waiting for its mother, or resting. Keep people and dogs well back, and don’t put it in the water: it may not be ready to swim.</p>
        <p>If it looks hurt or thin, or has been alone for more than 24 hours, ring the Cornish Seal Sanctuary on <a href="tel:01326221361">01326 221361</a> or British Divers Marine Life Rescue on <a href="tel:01825765546">01825 765546</a>. They’ll tell you what to do.</p>
        <h3>In the water with one</h3>
        <p>Swimming or paddling, don’t go towards it. If it comes to look at you, stay calm, keep your hands to yourself and move off slowly. Never feed one. Taking a board out? Read <Link href="/guides/paddleboarding/">where to paddleboard</Link> first.</p>
        <h3>The law</h3>
        <p>It’s an offence to kill, injure or take a seal, on purpose or through recklessness. More than a third of the world’s grey seals live around the UK, so ours matter.</p>
        <h3>How we chose</h3>
        <p>We’ve only listed places that the National Trust, a tourist board, a boat operator or the sanctuary already tells the public about, where you can watch without getting close. Seals rest on other beaches too. We’ve left those out on purpose, because more visitors would drive them away.</p>
      </Notebook>
    </Feature>
  );
}
