import Link from 'next/link';
import ArticlePage, { ArticleTable } from '../../../components/ArticlePage';
import { walkPick, beachPhoto, sightPhoto, back, hm, LEVELS } from '../../../lib/articles';
import { imgSrc } from '../../../lib/data';
import { WALK_SOURCES } from '../../walks/sources';

const hero = sightPhoto('wheal-coates', 2);
const title = 'The best walks in Cornwall, by length and effort';
export const metadata = { title, description: 'Eleven of the best coastal walks in Cornwall, from a gentle hour to a hard day out, with distance, climb, time, what you pass and how to get back.', alternates: { canonical: '/guides/best-walks/' }, openGraph: { images: [imgSrc(hero)] } };

const GROUPS = [
  {
    title: 'Short and gentler',
    intro: 'Up to about three miles one way, with the smallest climbs. Good for a first morning, or with children who can manage a few hills.',
    picks: [
      walkPick('lelant-to-st-ives', beachPhoto('porth-kidney-sands'), { text: <><p>Our first choice if you’d rather not think about the way home. You follow the sea past the huge low-tide sands of Porth Kidney and round to Carbis Bay, then drop into St Ives for lunch.</p><p>The branch line stops at Lelant, Carbis Bay and St Ives, so you can give up halfway or ride back at the end. Look up the times first, because not every train stops at Lelant.</p></> }),
      walkPick('polzeath-pentire-and-the-rumps', beachPhoto('hayle-bay'), { text: <><p>A walk out to a headland with sea on both sides, starting from the sand at Polzeath. The coast path passes the smaller beaches at the north end of the bay on the way.</p><p>Dolphins are sometimes spotted in the bay, and puffins occasionally nest on the islands offshore. Take binoculars.</p></> }),
      walkPick('tintagel-to-trebarwith-strand', sightPhoto('tintagel-castle'), { text: <><p>Short, high and dramatic. It starts by the castle and ends at a pub above a beach that only appears when the tide’s out.</p><p>Time it to arrive around low water: there are caves and up to 800 metres of sand, and at high tide none of it.</p></> }),
      walkPick('swanpool-to-maenporth', beachPhoto('swanpool-beach'), { text: <p>The one to do from Falmouth. It joins two easy beaches on the sheltered south coast, with a view across the bay to Pendennis Castle and a café near the sand at Maenporth. It’s short enough to walk both ways.</p> }),
    ],
  },
  {
    title: 'Half a day',
    intro: 'Four to five miles one way. Take lunch, and sort out the way back before you start.',
    picks: [
      walkPick('st-agnes-to-porthtowan', sightPhoto('wheal-coates'), { text: <><p>This is the one for mining history. The engine houses of Wheal Coates stand right on the cliff, with Chapel Porth tucked below them.</p><p>Chapel Porth’s beach café is a good halfway stop, and at low tide the cove opens into a long stretch of sand.</p></> }),
      walkPick('mullion-cove-to-kynance-cove', beachPhoto('kynance-cove'), { text: <><p>Cliff-top walking down the west side of the Lizard, from a little stone harbour to the best-known cove on the peninsula. There’s no pub on the way, so carry water.</p><p>Aim to reach Kynance near low tide. Much of the sand, and the paths between the rocks, disappear at high water.</p></> }),
      walkPick('looe-to-polperro', beachPhoto('talland-sand'), { text: <><p>Two fishing harbours with a quiet bay between them. Talland has a café and some sand left even at high tide, so it breaks the walk nicely.</p><p>There’s plenty to eat at both ends, which makes this the easiest half day to do without a packed lunch.</p></> }),
    ],
  },
  {
    title: 'A proper day out',
    intro: 'Long, or steep, or both. These are for people who already enjoy hills. Start early and check the forecast.',
    picks: [
      walkPick('sennen-cove-to-porthcurno', beachPhoto('porthcurno'), { text: <><p>If you only do one long walk, we’d make it this. It goes round the end of the country: Land’s End, the rock arch at Nanjizal, the tiny cove at Porthgwarra, and pale sand at Porthcurno with the Minack Theatre above.</p><p>Stay out of the water at the headlands, where the currents are dangerous. There’s a café at Porthgwarra.</p></> }),
      walkPick('st-ives-to-zennor', beachPhoto('porthmeor-beach'), { text: <><p>It starts behind Porthmeor beach and soon leaves the crowds behind. After that it’s rock, heather and sea until you turn inland for Zennor.</p><p>The climb looks modest on paper, but the ground is rocky and slow. Allow longer than our time suggests.</p></> }),
      walkPick('polruan-to-polperro', beachPhoto('lantic-bay'), { text: <><p>The south coast at its hilliest. You look down on Lantic Bay early on, and after that there’s very little except cliffs until Polperro.</p><p>Going down to Lantic Bay adds a steep climb back up, and there can be a strong rip current in the bay, so admire it from above unless you’ve time to spare.</p></> }),
      walkPick('crackington-haven-to-boscastle', beachPhoto('crackington-haven'), { text: <><p>The hardest walk here. It has the most climbing, on a stretch with long drops and almost nowhere to stop. The folded cliffs at Crackington are the reward at the start, and a harbour with pubs is the reward at the end.</p><p>Save it for a clear, still day.</p></> }),
    ],
  },
];
const all = GROUPS.flatMap((g) => g.picks);

export default function Page() {
  return (
    <ArticlePage slug="best-walks" title={title} image={hero} standfirst="Eleven walks with the sea beside you, from an hour or so to most of a day."
      answer={<><p>For most people, start with Lelant to St Ives: it’s short, it has beaches all the way, and a train takes you back.</p><p>For one big day, walk from Sennen Cove to Porthcurno by way of Land’s End.</p></>}
      criteria={<>
        <p>We measured 32 stretches of the coast path, then picked the ones that give you something to aim for: a cove, a castle, an engine house or a good lunch. We wanted a spread of lengths and coasts, so they aren’t in order of merit.</p>
        <p>“Easier” means up to 5.5 km with no more than 130 m of climbing. We chose from maps, measurements and published guides. We haven’t walked every route ourselves.</p>
      </>}
      groups={GROUPS}
      sources={[...WALK_SOURCES, { label: 'National Rail: train times for Lelant and St Ives', url: 'https://www.nationalrail.co.uk/' }, { label: 'National Trust: Lizard and Kynance', url: 'https://www.nationaltrust.org.uk/visit/cornwall/kynance-cove' }]}
      note="Distances follow the mapped path. Climbs come from a 50 m height grid that smooths out small dips and steps, so expect a bit more than we show. Facts about each beach are sourced on its own page.">
      <h2>All eleven compared</h2>
      <ArticleTable caption="Distances are one way. Road times are between the nearest towns or villages, without traffic." head={['Walk', 'Miles', 'Climb', 'Walking time', 'Effort', 'Getting back']} rows={all.map(({ w }) => [<Link key={w.slug} href={`/walks/${w.slug}/`}>{w.name}</Link>, w.miles, `${w.up} m`, hm(w.mins), LEVELS[w.level], w.slug === 'lelant-to-st-ives' ? 'Train' : back(w).replace(/^w/, 'W')])} />
      <h2>Which one should you pick?</h2>
      <ul>
        <li><strong>With children:</strong> Swanpool to Maenporth, or Lelant to St Ives. Both have beaches to stop at.</li>
        <li><strong>Without a car:</strong> Lelant to St Ives by train. For the others, check the bus before you go, because many coastal services thin out in winter.</li>
        <li><strong>With a dog:</strong> any of them, on a lead near cliffs and livestock. Some beaches on the way ban dogs in summer, so check <Link href="/beaches/dog-friendly/">the beach rules</Link>.</li>
        <li><strong>For a pub at the end:</strong> Tintagel to Trebarwith Strand, or Crackington Haven to Boscastle.</li>
        <li><strong>Away from the sea:</strong> try <Link href="/guides/bodmin-moor-walks/">Bodmin Moor</Link>.</li>
      </ul>
      <h2>Before you set off</h2>
      <p>Paths are moved after cliff falls, so look at the <a href="https://www.southwestcoastpath.org.uk/walk-coast-path/south-west-coast-path-national-trail/route-changes/" rel="noopener" target="_blank">coast path’s current route changes</a> on the day. Wear shoes with grip, keep back from the edge, and tell somebody where you’re going, because phone signal comes and goes.</p>
      <p>None of these quite right? <Link href="/walks/">All 32 walks</Link> can be sorted by distance and climb.</p>
    </ArticlePage>
  );
}
