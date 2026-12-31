import Link from 'next/link';
import ArticlePage, { ArticleTable } from '../../../components/ArticlePage';
import { Callout } from '../../../components/Blocks';
import { sightPick, beachPhoto, sightPhoto, photo } from '../../../lib/articles';
import { imgSrc } from '../../../lib/data';

const hero = beachPhoto('godrevy-beach');
const title = 'Where to see seals in Cornwall';
export const metadata = { title: 'Seals in Cornwall: where and when to see them', description: 'The best places to see seals in Cornwall, from Godrevy to the Lizard, by boat or at the rescue centre, when to go, and how not to disturb them.', alternates: { canonical: '/guides/where-to-see-seals/' }, openGraph: { images: [imgSrc(hero)] } };

const GROUPS = [
  {
    title: 'From the cliffs',
    intro: 'Free, and the kindest way to watch, as long as you’re quiet. Bring binoculars.',
    picks: [
      sightPick('national-trust-godrevy', { name: 'Mutton Cove, Godrevy', lat: 50.2401, lng: -5.3899, img: photo('mutton-cove'), alt: 'Grey seals on the sand at Mutton Cove, seen from the cliff', facts: ['Free', 'Short cliff walk', 'National Trust parking'], more: ['/things-to-do/national-trust-godrevy/', 'More about Godrevy'], text: <><p>The best-known place in Cornwall to see seals on land. They haul out on a cove far below the headland, sometimes dozens at a time, and you look down from the cliff path.</p><p>Don’t look for a way down. Signs ask you to keep quiet, because a loud voice or a barking dog can send the whole group into the sea. Keep back from the edge, which is unfenced.</p></> }),
      sightPick('national-trust-lizard-point', { name: 'Lizard Point', facts: ['Free to visit', 'Volunteers from 1 April'], text: <><p>Britain’s most southerly point has a Wildlife Watchpoint run by volunteers, open from 1 April. They’ll tell you what’s about and lend you binoculars.</p><p>Seals bob around the rocks below. You might also see dolphins, or choughs, the red-billed crows on Cornwall’s coat of arms.</p></> }),
      sightPick('mullion-cove', { name: 'Mullion Cove', facts: ['Free', 'Harbour views'], text: <p>The National Trust lists seals among the wildlife at this small stone harbour on the west side of the Lizard. Sightings aren’t guaranteed, but it’s a lovely spot to sit and look.</p> }),
    ],
  },
  {
    title: 'In a harbour or by boat',
    intro: 'Closer views, if the skipper’s careful. Trips depend on the weather, so keep your day flexible.',
    picks: [
      { name: 'Newquay harbour', lat: 50.4166, lng: -5.0850, img: beachPhoto('towan-beach'), alt: 'Towan Beach, beside Newquay harbour', facts: ['Free', 'Easy with children'], href: '/towns/newquay/', more: ['/towns/newquay/', 'More about Newquay'], text: <p>Visit Newquay says two seals live around the harbour and follow the fishing boats in at the end of the day. Watch from the harbour wall and don’t feed them: seals that expect food can become aggressive. Wildlife trips leave from here too.</p> },
      { name: 'Seal Island, by boat from St Ives', lat: 50.2190, lng: -5.5420, img: photo('seal-water'), alt: 'A seal’s head among the waves near Godrevy', facts: ['About an hour', 'From £30 adult, £15 child', 'Weather permitting'], href: '/towns/st-ives/', more: ['/towns/st-ives/', 'More about St Ives'], text: <><p>Boats run from the harbour to a group of rocks three and a half miles west of town, where grey seals rest and feed. St Ives Boats also runs trips towards Godrevy Island.</p><p>Ask how close they go before you book. A good skipper keeps their distance and leaves if the seals start to move.</p></> },
    ],
  },
  {
    title: 'A sure thing',
    picks: [
      sightPick('cornish-seal-sanctuary', { name: 'Cornish Seal Sanctuary, Gweek', facts: ['Guaranteed seals', 'Paid entry', 'Good with children'], text: <><p>The only place on this page where you’re certain to see one. It’s a rescue centre that treats injured and orphaned pups before returning them to the sea, and gives a home to seals that can’t go back.</p><p>Autumn and winter are when the most pups come in. Book online and check the day’s feeding times.</p></> }),
    ],
  },
];

export default function Page() {
  return (
    <ArticlePage slug="where-to-see-seals" title={title} image={hero} standfirst="Six places to look, the best months to go, and how to leave them in peace."
      answer={<><p>For wild seals, walk out to the headland at Godrevy and look down into Mutton Cove, quietly.</p><p>If you’ve promised small children a seal, go to the Cornish Seal Sanctuary at Gweek.</p></>}
      criteria={<>
        <p>We’ve only listed places that the National Trust, a tourist board, a boat operator or the sanctuary itself already tells the public about, where you can watch without getting close.</p>
        <p>Seals rest on other beaches too. We’ve left those out on purpose, because more visitors would drive them away.</p>
      </>}
      groups={GROUPS}
      before={<Callout tone="warn" title="Stay at least 100 metres away">Seals come ashore to rest, digest and look after pups. If one lifts its head and looks at you, you’re too close, so back away slowly. Whisper, keep dogs on a short lead, and never get between a seal and the sea.</Callout>}
      sources={[
        { label: 'South West Coast Path: seal watching in Cornwall and Devon', url: 'https://blog.southwestcoastpath.org.uk/2025/02/20/seal-watching-in-cornwall-and-devon/' },
        { label: 'Visit Cornwall: seal pup season', url: 'https://www.visitcornwall.com/things-to-do/insider-recommendations/seal-pup-season-in-cornwall-what-you-should-know' },
        { label: 'National Trust: Godrevy', url: 'https://www.nationaltrust.org.uk/visit/cornwall/godrevy' },
        { label: 'National Trust: Lizard Point', url: 'https://www.nationaltrust.org.uk/visit/cornwall/lizard-point' },
        { label: 'National Trust: seal-spotting guidance', url: 'https://www.nationaltrust.org.uk/discover/nature/wildlife/seal-spotting-guidance' },
        { label: 'Visit Newquay: Newquay harbour', url: 'https://www.visitnewquay.org/things-to-do/newquay-harbour-p472393' },
        { label: 'St Ives Boats', url: 'https://www.stivesboats.co.uk/' },
        { label: 'Cornish Seal Sanctuary', url: 'https://sealsanctuary.sealifetrust.org/' },
        { label: 'GOV.UK: protected marine species, seals', url: 'https://www.gov.uk/government/publications/protected-marine-species/seals' },
      ]}
      note="Boat prices are from the operator’s website when we checked, and can change.">
      <h2>When to go</h2>
      <ArticleTable caption="Grey seals are here all year, but what they’re doing changes." head={['Season', 'What’s happening', 'What it means for you']} rows={[
        ['Autumn', 'Pupping season, which runs from August to January', 'Stay out of sight. Mothers may not come back to feed a pup if they see or smell people'],
        ['Winter', 'The last pups, and seals resting on mainland beaches', 'A good time for Mutton Cove, wrapped up warm'],
        ['Spring', 'Adults shed their coats and spend longer ashore', 'Good for watching from the cliffs'],
        ['Summer', 'More of them on offshore rocks', 'The best season for a boat trip'],
      ]} />
      <h2>If you find a pup on its own</h2>
      <p>Leave it where it is. Mothers go off for short spells, so a pup alone isn’t always in trouble. Keep people and dogs well back, and don’t put it in the water.</p>
      <p>If it looks hurt or thin, or it’s been alone for more than 24 hours, ring the Cornish Seal Sanctuary on <a href="tel:01326221361">01326 221361</a> or British Divers Marine Life Rescue on <a href="tel:01825765546">01825 765546</a>. They’ll tell you what to do.</p>
      <h2>Which seals live here?</h2>
      <p>Nearly all of them are grey seals, with the odd common seal. The South West Coast Path Association says that just over a third of the world’s grey seals live in UK waters, so Cornwall’s matter more than you’d guess from how relaxed they look. A big male can reach two and a half metres.</p>
      <p>They’re protected by law: it’s an offence to kill, injure or take one, on purpose or through recklessness.</p>
      <h2>In the water with a seal</h2>
      <p>Swimming or paddling, don’t go towards them. If one comes to look at you, stay calm, keep your hands to yourself and move off slowly. Never feed them. Planning to take a board out? Read <Link href="/guides/paddleboarding/">where to paddleboard</Link> first.</p>
    </ArticlePage>
  );
}
