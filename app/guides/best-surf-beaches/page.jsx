import Link from 'next/link';
import Feature, { Stop, Prose, Note, Notebook } from '../../../components/Feature';
import WindPick from '../../../components/WindPick';
import { ArticleTable } from '../../../components/ArticlePage';
import { Callout } from '../../../components/Blocks';
import { beachPick, offshore, an, dogShort, isLifeguarded } from '../../../lib/articles';
import { coverOf } from '../../../lib/features';
import { imgSrc } from '../../../lib/data';

const SLUG = 'best-surf-beaches';
const hero = coverOf(SLUG);
export const metadata = { title: 'The best places to surf in Cornwall, by level', description: 'The best surf beaches in Cornwall for beginners, improvers and experienced surfers, with a live wind picker, lifeguards, dog rules and how it all began.', alternates: { canonical: '/guides/best-surf-beaches/' }, openGraph: { images: [imgSrc(hero)] } };

const LEVEL = ['First lessons', 'First lessons', 'First lessons', 'First lessons', 'Improvers', 'Improvers', 'Improvers', 'Improvers', 'Experienced', 'Experienced', 'Experienced', 'Experienced'];
const picks = [
  beachPick('hayle-bay', { name: 'Polzeath' }), beachPick('harlyn-bay'), beachPick('widemouth-sands', { name: 'Widemouth Bay' }), beachPick('summerleaze-beach', { name: 'Summerleaze, Bude' }),
  beachPick('sennen-cove'), beachPick('porthmeor-beach', { name: 'Porthmeor, St Ives' }), beachPick('holywell-beach', { name: 'Holywell Bay' }), beachPick('praa-sands'),
  beachPick('fistral-beach', { name: 'Fistral' }), beachPick('constantine-bay'), beachPick('chapel-porth-beach', { name: 'Chapel Porth' }), beachPick('gwynver-beach', { name: 'Gwynver' }),
];
const rows = picks.map((p, i) => ({ n: i + 1, name: p.name, bearing: p.b.facing?.bearing, lat: p.lat, lng: p.lng })).filter((r) => r.bearing != null);
const Surf = ({ i, know = [], ...rest }) => {
  const p = picks[i], o = offshore(p.b);
  return <Stop p={p} n={i + 1} know={[['Level', LEVEL[i]], ['Lifeguards', isLifeguarded(p.b) ? 'In season' : 'Not confirmed'], ['Cleanest in', o && `${an(o)[0].toUpperCase()}${an(o).slice(1)} wind`], ...know, ['Dogs', dogShort(p.b)]]} {...rest} />;
};

export default function Page() {
  return (
    <Feature slug={SLUG} title="The best places to surf in Cornwall, by level" image={hero} picks={picks} mapTitle="Twelve beaches, gentlest first"
      deck="It started with an undertaker and an ice-cream man. A hundred years on, here’s where to fall off a board, and where to stop falling off."
      lede={<>
        <p>British surfing began with coffin lids. Just after the First World War, people on the beach at Perranporth started lying down on lengths of wood and letting the waves push them in. The wood came from Tom Tremewan, who was the local undertaker and had plenty to hand.</p>
        <p>It’s still the best place in the country to get it wrong. The waves arrive from storms so far out that you’ll never feel the wind that made them. They’ve been sorting themselves out for days, the long fast ones pulling ahead of the rest, until they turn up at a beach in Cornwall in neat rows, in the sunshine, as though somebody had ordered them.</p>
        <p>Which beach you should be on when they do depends on three things: how good you are, how big it is, and where the wind’s coming from. We can help with two of those.</p>
      </>}
      quick={<>
        <p><strong>Never done it?</strong> <a href="#pick-1">Polzeath</a>, <a href="#pick-2">Harlyn</a> or <a href="#pick-3">Widemouth Bay</a>, with a lesson.</p>
        <p><strong>Can already stand up?</strong> <a href="#pick-5">Sennen</a> or <a href="#pick-6">Porthmeor</a>. <a href="#pick-9">Fistral</a> is the famous one, and it’s more fun once you can surf.</p>
        <p><a href="#wind">See which beaches suit today’s wind</a>.</p>
      </>}
      sources={[
        { label: 'Museum of British Surfing: coffin-lid boards', url: 'https://www.museumofbritishsurfing.org.uk/timeline/a-group-of-surf-riders-are-pictured-on-a-beach-in-cornwall-with-their-primitive-boards/' },
        { label: 'Museum of British Surfing: Pip Staffieri', url: 'https://www.museumofbritishsurfing.org.uk/cornwall-ice-cream-seller-surfs-newquay-in-1929/' },
        { label: 'The First Wave: Newquay', url: 'https://thefirstwave.co.uk/surf-spots/newquay/' },
        { label: 'Pittwater Online News: Bob Head', url: 'https://pittwateronlinenews.com/bob-head-profile.php' },
        { label: 'Wavelength: Skewjack and Gwynver', url: 'https://wavelengthmag.com/?p=53557' },
        { label: 'Wikipedia: Skewjack', url: 'https://en.wikipedia.org/wiki/Skewjack' },
        { label: 'Wikipedia: Cribbar', url: 'https://en.wikipedia.org/wiki/Cribbar' },
        { label: 'Carve: the first ride at the Cribbar', url: 'https://www.carvemag.com/?p=30803' },
        { label: 'National Trust: Chapel Porth', url: 'https://www.nationaltrust.org.uk/visit/cornwall/chapel-porth/things-to-do-at-chapel-porth-beach' },
        { label: 'iWalk Cornwall: beaches', url: 'https://www.iwalkcornwall.co.uk/walks/beach/polzeath' },
        { label: 'Visit Cornwall: beaches', url: 'https://www.visitcornwall.com/things-to-do/beaches' },
        { label: 'RNLI: find a lifeguarded beach', url: 'https://rnli.org/find-my-nearest/lifeguarded-beaches' },
        { label: 'RNLI: surfing safety', url: 'https://rnli.org/safety/choose-your-activity/surfing' },
        { label: 'Cornwall Council: dogs on beaches', url: 'https://www.cornwall.gov.uk/dogsonbeaches' },
      ]}
      note="The sources for each beach are on its own page. We worked out wind directions from the way each beach faces, so cliffs and headlands can change what you find.">

      <div className="mx-auto mt-16 max-w-[43rem]"><Callout tone="warn" title="Before you go in">Surf where there are lifeguards, between the black and white flags. Always wear your leash. If you’re caught in a rip, stay with your board and don’t paddle against it. See <Link href="/guides/beach-safety/">our beach safety guide</Link>.</Callout></div>

      <Prose title="The ice-cream man">
        <p>For a while everyone rode lying down. Then there was Pip Staffieri, who sold ice cream in Newquay. He’d seen a photograph of Hawaiians standing up on their boards, and that was that. Some time around the end of the 1930s he built one himself, thirteen feet long and hollow, and so heavy that he had to wheel it down to the sea on a pram.</p>
        <p>He did it after work. On summer evenings, once the last cornet was sold, he’d push the pram down to Great Western Beach and surf on his own until the light went.</p>
        <p>The crowd came later. In the spring of 1962 a few Australians and Americans turned up with modern fibreglass boards. There’d been a run of drownings the summer before, so four of the Australians were hired as lifeguards on the beaches north of Newquay, and made scores of rescues. One of them stayed on to shape surfboards in a chicken shed. Some of his customers claimed that it was rare to get a board without a few feathers in it.</p>
      </Prose>

      <section id="wind" className="mt-24 scroll-mt-20 sm:mt-32">
        <div className="mb-8 max-w-[43rem]"><h2 className="text-[2.5rem] sm:text-[3.4rem]">Where’s the wind?</h2><p className="mt-4 text-[1.12rem] leading-relaxed">Waves are cleanest when it’s nearly still, or when the wind’s blowing off the land and holding them up. Surfers call that offshore. Turn the compass to see who’s getting it.</p></div>
        <WindPick rows={rows} />
      </section>

      <Prose title="For your first lessons"><p>Sandy, lifeguarded in season, with somewhere to learn or hire a board close by. Go on a small day, whatever the person with the van tells you.</p></Prose>

      <Surf i={0} layout="wide" deck="Long, slow and forgiving" caption="Polzeath at low water. There’s a lot less of it later." know={[['Learn', 'Surf school in the village'], ['Tide', 'Much of the beach goes under at high water']]}>
        <p>The waves at Polzeath take their time. They break a long way out and roll in for what feels like minutes, which is exactly what you want when you’re trying to remember which foot goes at the front. There’s some shelter from the wind, the sand’s flat, and the whole village faces the sea with a coffee in its hand.</p>
        <p>The tide covers the ground just as patiently and rather faster. iWalk Cornwall’s advice is to bear it in mind “to avoid floating picnics”.</p>
        <p>Even the church has gone in with the surfers. The 1933 Methodist chapel is called the Tubestation now, with a café and a place to leave your board.</p>
      </Surf>
      <Surf i={1} deck="The understudy" caption="Harlyn Bay." know={[['Good when', 'The beaches facing west are too big']]}>
        <p>Harlyn faces north, which sounds like a drawback and is really its whole career. When the wind’s in the south-west and everywhere else is a mess, surfers turn up here looking pleased with themselves. On an ordinary day it’s small and friendly, and good for learning.</p>
        <p>People have liked it for a long time. In 1865 a labourer digging nearby found two crescents of beaten gold, thin as paper and four thousand years old. Later, somebody building a house came across an Iron Age cemetery with more than 130 graves. You’re unlikely to match either, but you’ll certainly find sand in places you didn’t know you had.</p>
      </Surf>
      <Surf i={2} layout="flip" deck="Room for everybody" caption="Widemouth Bay, south of Bude." know={[['Learn', 'Several surf schools'], ['Watch', 'Takes big swell head-on']]}>
        <p>It’s said “Widmouth”, and it’s big enough that even in August you can fall off without landing on anyone. There are several surf schools to choose from. On a small day it’s ideal. On a big one, says iWalk Cornwall, it “can make you wonder why going surfing seemed like a good idea at the time”.</p>
        <p>Under the sand, other things are arriving from America. The transatlantic cables come ashore here, and the station they ran to was built in the early 1960s to survive a nuclear attack. So if you’re watching surf videos on your phone in the car park, they may have come up the beach before you did.</p>
      </Surf>
      <Surf i={3} deck="When everywhere else has gone too far" caption="Summerleaze, with room to spare." know={[['Learn', 'Schools in Bude'], ['Watch', 'A strong rip by the river'], ['Also', 'A free sea pool under the cliff']]}>
        <p>Bude’s town beach has something for beginners and something for people who’ve looked at the bigger beaches that morning and thought better of it. Keep away from the river, where there’s a strong rip, and go where the lifeguards put you.</p>
        <p>They know what they’re about here. Bude’s surf life saving club was formed in August 1953, with a squad of twelve who were mostly from the youth club, and it’s claimed as the first in the country. (Brighton has also claimed it. We’re not getting involved.)</p>
        <p>If it’s flat, or you’ve had enough, there’s <Link href="/guides/sea-pools/#pick-1">a sea pool</Link> at the end of the beach that asks nothing of you at all.</p>
      </Surf>

      <Prose title="When you’re finding your feet"><p>You can paddle out, stand up and turn, and you know what a rip looks like.</p></Prose>

      <Surf i={4} layout="wide" deck="The last beach in England" caption="Sennen from the air, with Gwynver beyond." know={[['Hire', 'By the beach'], ['Tide', 'Most stages, except the very top']]}>
        <p>There’s nothing west of Sennen but weather. It’s a long curve of sand so pale it looks bleached, because it’s mostly ground-up shell. It’s a little softer than Gwynver next door, and it works at almost any state of the tide.</p>
        <p>In the 1970s and early 80s this was the coolest place in Britain, and it was run from some old RAF huts. Skewjack Surf Village slept its guests in the huts and drove them down to the waves in a retired ambulance called Amy. Its advertisements offered, among other things, free entry for nurses. The people who worked there had a trick for getting a surf in themselves. They lent out all the boards and waited. “They’d be in for half an hour, freezing cold, then they’d get out and we could go in and surf!” one of them said later.</p>
        <p>Wetsuits are better now.</p>
      </Surf>
      <Surf i={5} deck="Surf, then sculpture" caption="Porthmeor, with the town behind it." know={[['Hire', 'Lessons and boards in town'], ['Waves', 'Short, sometimes hollow']]}>
        <p>Tate St Ives stands right above this beach, on the site of the old gasworks. So you can catch a wave, dry off, and be frowning thoughtfully at a Barbara Hepworth within twenty minutes. There aren’t many places where that’s true.</p>
        <p>The rides are short but have some shape to them. Twins from the town, Charlie and James Williams, taught themselves here in the 1960s. The BFI has film of Charlie at it in 1966, and he went on to be a British champion and open one of the country’s first surf shops.</p>
      </Surf>
      <Surf i={6} layout="flip" deck="As seen in North Korea" caption="Holywell Bay and its two rocks." know={[['Tide', 'Low to mid'], ['Shelter', 'South end, in a south-westerly'], ['Closed', 'The holy well cave, after a cliff fall in August 2026']]}>
        <p>If Holywell looks familiar, you may have seen it being somewhere else. It’s been California, in <em>Top Secret!</em>, and North Korea, in a James Bond. It takes the work calmly. It’s a huge flat beach with enormous dunes behind and a pair of pointed rocks out in the bay, three miles from Newquay and much roomier than Fistral.</p>
        <p>For centuries people brought their sick to a spring in a sea cave at the north end, where the water had left steps of red and blue and white. Sadly you can’t. The cliff came down on it at the end of August 2026, and more may follow, so stay well away from that end.</p>
      </Surf>
      <Surf i={7} deck="Facing the other way, on purpose" caption="Praa Sands, on the south coast." know={[['Needs', 'Enough swell to reach round'], ['Coast', 'South']]}>
        <p>When a northerly’s ruining the whole of the north coast, those who know get in the car and drive to Praa. It’s got a reputation as the best surf on the south coast, though it needs a decent swell to bend round and find it. Say “Pray”, which is also what you do on the way there.</p>
        <p>The old name, Polwragh, may mean witch’s cove. Or it may mean a cove with wrasse in it. Storms sometimes scour away the sand by the café and show a black shelf of peat, all that’s left of a wood that stood here before the sea did.</p>
      </Surf>

      <Prose title="If you know what you’re doing"><p>Powerful waves, stronger currents, or both. If you aren’t sure you’re ready, you’re not. All of these are very good to watch from a dune.</p></Prose>

      <Surf i={8} layout="wide" deck="The famous one" caption="Fistral, facing the Atlantic." know={[['Learn', 'With a school, on a small day'], ['Known for', 'Competitions'], ['Watch', 'Powerful, busy']]}>
        <p>Every sport has its centre court. Fistral sits between two headlands that gather up the swell and squeeze it, and the result is one of the most consistent beaches in Europe. Learners do come, with a school, on the right day. Everyone else is there because it’s Fistral.</p>
        <p>Off the north end, on a few days a year, something else gets up. The Cribbar is a reef, its name comes from the Cornish for reefs, and its nickname is the Widow Maker. By one account it was first ridden in September 1965 by three men in shorts, on ten-foot boards with no leashes. Jack Lydgate lost his on the rocks and had to come in sharing somebody else’s.</p>
        <p>If you hear it’s breaking, take a flask up to Towan Head and be glad you’re not out there.</p>
      </Surf>
      <Surf i={9} deck="Big, handsome, not for beginners" caption="Constantine Bay." know={[['Watch', 'Hidden rocks and strong rips'], ['Dunes', 'Protected, so keep to the paths']]}>
        <p>It looks perfect: a wide white crescent with dunes behind it and hardly a building on the beach. Under the water it’s got rocks where you wouldn’t expect them, and rips to take you there. Visit Cornwall says experienced surfers only, and it isn’t an organisation that likes putting people off.</p>
        <p>Margaret Thatcher used to come here on holiday when she was prime minister. There’s no record of her surfing. It’s hard to imagine the wave that would have dared.</p>
      </Surf>
      <Surf i={10} layout="flip" deck="A slot at high tide, a mile at low" caption="Chapel Porth, below Wheal Coates." know={[['Tide', 'Everything. Know when to get out'], ['Café', 'National Trust, in the car park']]}>
        <p>For part of the day, Chapel Porth is a gap in the cliffs with the sea in it. Then the tide goes out and there’s a mile of sand. When it all lines up, surfers love it. Get the time wrong and you’re up against rock, or cut off round the corner.</p>
        <p>For years it was home to the World Bellyboarding Championships. It began as a memorial to a man called Arthur Traveller, a Londoner who came down every year with his old wooden board. The rules were firm. No wetsuits, no leashes, no fins. It outgrew the cove after 2015, but wooden boards still turn up.</p>
        <p>The café does a hedgehog: ice cream, covered in clotted cream, rolled in hazelnuts. It isn’t athletic. You’ve earned it, or you will.</p>
      </Surf>
      <Surf i={11} deck="Steep path, serious water" caption="Gwynver, the wild end of Whitesand Bay." know={[['Walk in', 'Steep, through the dunes'], ['Watch', 'Rarely small. Talk to the lifeguards first']]}>
        <p>Follow the sand north from Sennen and it stops being a family beach. Gwynver catches more of everything, and getting there means a long scramble down through the dunes. You think about that on the way down. You think about it more on the way up.</p>
        <p>The name’s supposed to come from Guinevere, which is probably the Victorians’ doing. It may mean “white sea”, and most days that fits.</p>
        <p>In the 1970s the council made people register their surfboards. The lifeguard at Gwynver, Mike, was in charge of enforcing it, and he could reportedly spot an unregistered board from the door of his hut. We like to think of the ones who tried it.</p>
      </Surf>

      <Notebook title="The small print">
        <ArticleTable caption="Wind named by where it blows from. A dash means the shoreline curves too much to say." head={['Beach', 'Level', 'Cleanest in a wind from the', 'Lifeguards in season', 'Can the dog come?']} rows={picks.map((p, i) => [<Link key={p.href} href={p.href}>{p.name}</Link>, LEVEL[i], offshore(p.b) || '–', isLifeguarded(p.b) ? 'Yes' : 'Not confirmed', dogShort(p.b)])} />
        <p>An offshore wind that makes tidy waves can also carry you out. If you’re on a bodyboard, inflatable or paddleboard, treat it as a reason to stay in.</p>
        <h3>When to come</h3>
        <p>Summer waves are smaller on the whole, which suits learners, but it’s when the beaches are busiest. September and October are a good compromise: the sea’s still holding its summer warmth and there’s more swell about. Winter is for experienced surfers with thick wetsuits, and most beaches have no lifeguards then.</p>
        <Note title="A surfer’s forecast"><p>Look for a deep area of low pressure far out in the Atlantic: the lower the pressure, the bigger the swell. Then work out when it’ll get here and, says one local forecasting guide, it’ll take “longer than you expect and then add a day or two for good measure”.</p></Note>
        <h3>Lessons and hire</h3>
        <p>Two hours with an instructor will save you days of falling off. Our <Link href="/guides/surf-lessons/">guide to surf lessons</Link> lists schools and what to ask them. In the school holidays, book before you travel.</p>
        <h3>How we chose</h3>
        <p>Every beach here is known for surfing in Visit Cornwall’s or the RNLI’s own descriptions. We sorted them by how powerful the waves are said to be, whether lessons or hire are close by, how sheltered they are, and what the tide does. Levels are for an ordinary day: a big swell can make any of them unsafe. We haven’t surfed them all ourselves, and no surf school has paid to be mentioned.</p>
      </Notebook>
    </Feature>
  );
}
