import Link from 'next/link';
import ArticlePage, { ArticleTable } from '../../../components/ArticlePage';
import { Callout } from '../../../components/Blocks';
import { beachPick, beachPhoto, offshore, an, dogShort, isLifeguarded } from '../../../lib/articles';
import { imgSrc } from '../../../lib/data';

const hero = beachPhoto('constantine-bay');
const title = 'The best places to surf in Cornwall, by level';
export const metadata = { title, description: 'The best surf beaches in Cornwall for beginners, improvers and experienced surfers, with lifeguards, dog rules and the wind each one likes.', alternates: { canonical: '/guides/best-surf-beaches/' }, openGraph: { images: [imgSrc(hero)] } };

const pick = (slug, text, extra = []) => { const p = beachPick(slug, { text }); const o = offshore(p.b); return { ...p, name: slug === 'widemouth-sands' ? 'Widemouth Bay' : p.name, facts: [...extra, isLifeguarded(p.b) ? 'Lifeguards in season' : 'Lifeguards not confirmed', o && `Offshore in ${an(o)} wind`] }; };
const GROUPS = [
  {
    title: 'For your first lessons',
    intro: 'Sandy, with lifeguards in season and somewhere to learn or hire close by. Go on a small day, whatever the beach.',
    picks: [
      pick('hayle-bay', <p>A wide, flat beach right in front of a surfing village, with some shelter from the wind. It’s lively in summer. Much of the sand goes under at high water, so book your lesson around the tide.</p>, ['Surf school in the village']),
      pick('harlyn-bay', <p>A family beach that suits people learning to surf. It faces roughly north, not straight into the Atlantic, so it’s worth looking at when the west-facing beaches nearby are too much.</p>, ['Good for learners']),
      pick('widemouth-sands', <p>There are several surf schools here and plenty of room, even in August. It takes the swell head on, so on a big day ask your school whether to wait.</p>, ['Several surf schools']),
      pick('summerleaze-beach', <p>Bude’s town beach is used by beginners and experts alike, and can be a fallback when other beaches are too big. There’s a strong rip by the river, so stay where the lifeguards tell you.</p>, ['Walk from town']),
    ],
  },
  {
    title: 'When you’re finding your feet',
    intro: 'You can paddle out, stand up and turn, and you know what a rip looks like.',
    picks: [
      pick('sennen-cove', <p>A long sweep of sand near Land’s End, a little more sheltered than Gwynver next door. It works at most stages of the tide except the very top, and you can hire gear right by the beach.</p>, ['Board hire']),
      pick('porthmeor-beach', <p>The surf beach in St Ives, with steady waves, some of them hollow, and the Tate behind you when you’ve had enough. Lessons and hire are available in town.</p>, ['Lessons and hire']),
      pick('holywell-beach', <p>Big, sandy and backed by enormous dunes, three miles from Newquay. Try it when Fistral’s crowded.</p>, ['Lots of space']),
      pick('praa-sands', <p>The south coast’s answer. It picks up bigger waves than most of Mount’s Bay, and because it faces the other way it can be clean when a northerly is ruining the north coast. It needs enough swell to reach it.</p>, ['South coast']),
    ],
  },
  {
    title: 'For experienced surfers',
    intro: 'Powerful waves, stronger currents, or both. If you aren’t sure you’re ready, you’re not.',
    picks: [
      pick('fistral-beach', <p>Newquay’s famous surf beach, facing straight into the Atlantic, with powerful, consistent beach breaks. Learners do come here, but with a school. The reef off the north end, the Cribbar, is for big-wave specialists only.</p>, ['Hosts competitions']),
      pick('constantine-bay', <p>A big west-facing beach that picks up plenty of swell. The dunes behind are protected and eroding, so keep to the marked paths.</p>, ['Picks up swell']),
      pick('chapel-porth-beach', <p>Surfers rate it when everything lines up. It’s all about the tide: near high water there’s hardly any beach, just rocks, so know when you need to be out.</p>, ['Tide matters most']),
      pick('gwynver-beach', <p>The wild end of Whitesand Bay. Waves are rarely small, the walk down is steep, and most people in the water know it well. Talk to the lifeguards first.</p>, ['Steep walk in']),
    ],
  },
];
const all = GROUPS.flatMap((g) => g.picks);

export default function Page() {
  return (
    <ArticlePage slug="best-surf-beaches" title={title} image={hero} standfirst="The right beach depends on your level, the swell and the wind. Here’s how to match them up."
      answer={<><p>Beginners should start at Polzeath, Harlyn or Widemouth Bay, with a lesson.</p><p>Improvers have a good choice at Sennen Cove and Porthmeor. Fistral is the famous one, and it’s better once you can already surf.</p></>}
      criteria={<>
        <p>Every beach here is known for surfing in Visit Cornwall’s or the RNLI’s own descriptions. We sorted them by how powerful the waves are said to be, whether lessons or hire are close by, how sheltered they are, and how the tide changes them.</p>
        <p>We left out reefs and beaches with serious hazards. Levels are guidance for an ordinary day: a big swell can make any of them unsafe. No surf school has paid to be mentioned.</p>
      </>}
      groups={GROUPS}
      before={<Callout tone="warn" title="Before you go in">Surf where there are lifeguards, between the black and white flags. Always wear your leash. If you’re caught in a rip, stay with your board, and don’t paddle against it. See <Link href="/guides/beach-safety/">our beach safety guide</Link>.</Callout>}
      sources={[{ label: 'Visit Cornwall: beaches', url: 'https://www.visitcornwall.com/things-to-do/beaches' }, { label: 'RNLI: find a lifeguarded beach', url: 'https://rnli.org/find-my-nearest/lifeguarded-beaches' }, { label: 'RNLI: surfing safety', url: 'https://rnli.org/safety/choose-your-activity/surfing' }, { label: 'Cornwall Council: dogs on beaches', url: 'https://www.cornwall.gov.uk/dogsonbeaches' }]}
      note="The sources for each beach are on its own page. We worked out wind directions from the way each beach faces, so cliffs and headlands can change what you find.">
      <h2>Which beach in which wind?</h2>
      <p>Waves are usually cleanest when the wind is light, or blowing off the land and out to sea. Surfers call that offshore. Find today’s wind, then look for a beach that matches.</p>
      <ArticleTable caption="Wind named by where it blows from. A dash means the shoreline curves too much to say." head={['Beach', 'Cleanest in a wind from the', 'Lifeguards in season', 'Can the dog come?']} rows={all.map((p) => { const o = offshore(p.b); return [<Link key={p.href} href={p.href}>{p.name}</Link>, o || '–', isLifeguarded(p.b) ? 'Yes' : 'Not confirmed', dogShort(p.b)]; })} />
      <p>An offshore wind that makes tidy waves can also carry you out. If you’re on a bodyboard, inflatable or paddleboard, treat it as a reason to stay in. The <Link href="/#today">map on our homepage</Link> shows today’s wind.</p>
      <h2>When to come</h2>
      <p>Summer waves are smaller on the whole, which suits learners, but the beaches are at their busiest. September and October are a good compromise: the sea is still holding its summer warmth, and there’s more swell about. Winter is for experienced surfers with thick wetsuits, and most beaches have no lifeguards then.</p>
      <h2>Lessons and hire</h2>
      <p>Two hours with an instructor will save you days of falling off. Our <Link href="/guides/surf-lessons/">guide to surf lessons</Link> lists schools and what to ask them. In the school holidays, book before you travel.</p>
      <h2>Not surfing?</h2>
      <p>You’ll want a beach that’s fun to sit on as well. Polzeath and Summerleaze have cafés and shops close by, and Porthmeor has a whole town behind it.</p>
    </ArticlePage>
  );
}
