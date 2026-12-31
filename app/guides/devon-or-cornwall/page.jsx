import Link from 'next/link';
import Feature, { Stop, Prose, Quote, Note, Notebook, Strip } from '../../../components/Feature';
import { ArticleTable } from '../../../components/ArticlePage';
import RoadOut from '../../../components/RoadOut';
import { beachShot, photo } from '../../../lib/articles';
import { coverOf } from '../../../lib/features';
import { imgSrc } from '../../../lib/data';

const SLUG = 'devon-or-cornwall';
const hero = coverOf(SLUG);
export const metadata = { title: 'Devon or Cornwall? An honest comparison', description: 'Devon or Cornwall for a holiday? We compare the drive, beaches, surf, moors, weather, cottage prices and family days out, and show how to see both in a week.', alternates: { canonical: '/guides/devon-or-cornwall/' }, openGraph: { images: [imgSrc(hero)] } };

const ROUNDS = [
  ['Getting there', 'Devon'], ['The sea', 'Cornwall'], ['Surf', 'Drawn'], ['High ground', 'Devon'], ['The weather', 'Drawn'], ['The money', 'Devon'], ['The children', 'Devon'], ['Tea', 'Abandoned'],
];
const picks = ROUNDS.map(([name]) => ({ name }));
const won = (n) => ['Round to', <strong key="w">{ROUNDS[n - 1][1]}</strong>];

export default function Page() {
  return (
    <Feature slug={SLUG} title="Devon or Cornwall? Eight rounds and a result" image={hero} picks={picks} mapTitle="Eight rounds" map={<RoadOut />}
      deck="We scored it as fairly as we could. This is a website about Cornwall, so you can imagine how that went."
      lede={<>
        <p>They’re next door to each other. They both have cliffs, cream, cottages with low beams, and lanes where you meet a tractor. From two hundred miles away they look like the same holiday with different tea towels.</p>
        <p>They aren’t, and people who live in either will be glad to explain why, at length. We should declare an interest. We’re called One Week in Cornwall, and it’d be awkward to change the sign. So we’ve gone by other people’s numbers wherever there were any, and scored it over eight rounds.</p>
        <p>We didn’t enjoy the result. We’re printing it anyway.</p>
      </>}
      quick={<>
        <p><strong>Pick Devon</strong> if you’ve only a long weekend, if you want moorland as much as sea, if the budget’s tight, or if the children count rides.</p>
        <p><strong>Pick Cornwall</strong> if you’ve a whole week and what you want is beaches, coast path, and the sense of having properly gone away.</p>
        <p><strong>Can’t pick?</strong> <a href="#both">Do both</a>. They’re only a river apart.</p>
      </>}
      sources={[
        { label: 'OSRM: driving times on OpenStreetMap roads', url: 'https://router.project-osrm.org' },
        { label: 'GWR timetable, 13 December 2026 to 15 May 2027 (PDF)', url: 'https://www.gwr.com/-/media/gwr-sc-website/files/timetables/december-26-may-27/K1-train-times-13-December-2026-to-15-May-2027.pdf' },
        { label: 'Great Scenic Railways: branch lines', url: 'https://greatscenicrailways.co.uk/' },
        { label: 'The Telegraph: Cornwall v Devon', url: 'https://www.yahoo.com/lifestyle/cornwall-vs-devon-better-holiday-070000200.html' },
        { label: 'Wikipedia: Devon', url: 'https://en.wikipedia.org/wiki/Devon' },
        { label: 'Wikipedia: River Tamar', url: 'https://en.wikipedia.org/wiki/River_Tamar' },
        { label: 'University of Plymouth: North Devon World Surfing Reserve', url: 'https://www.plymouth.ac.uk/news/enabling-north-devon-to-become-the-uks-first-world-surfing-reserve' },
        { label: 'National Landscapes: Cornwall', url: 'https://national-landscapes.org.uk/national-landscapes/cornwall' },
        { label: 'Met Office: climate averages, 1991 to 2020', url: 'https://www.metoffice.gov.uk/research/climate/maps-and-data/location-specific-long-term-averages/' },
        { label: 'Which?: what a UK cottage costs', url: 'https://www.which.co.uk/news/article/cheapest-holiday-destinations-in-the-uk-aZfrF1k2NGC8' },
        { label: 'Which?: how to book a cheap holiday cottage', url: 'https://www.which.co.uk/news/article/how-to-book-a-cheap-holiday-cottage-aUD2N0R6I5Mb' },
        { label: 'VisitBritain: overnight trips and day visits by county, 2025', url: 'https://www.visitbritain.org/media/5993/download?attachment' },
        { label: 'Tamar Crossings: tolls', url: 'https://www.tamarcrossings.org.uk/' },
        { label: 'The Post: Flambards closes', url: 'https://thepost.uk.com/news/flambards-theme-park-announces-permanent-closure-with-immediate-effect-735915' },
        { label: 'Crealy', url: 'https://www.crealy.co.uk/' },
        { label: 'HuffPost: the Lanhydrock scone affair', url: 'https://www.huffingtonpost.co.uk/entry/national-trust-in-cornwall-apologises-over-heinous-scone-faux-pas_uk_5aa64d0be4b01b9b0a3cf67a' },
        { label: 'Wikipedia: Cream tea', url: 'https://en.wikipedia.org/wiki/Cream_tea' },
        { label: 'Cornish Pasty Association: Devon pasties', url: 'https://www.cornishpasties.org.uk/otherpasties/devon-pasties.htm' },
        { label: 'GOV.UK: Cornish pasty, protected name', url: 'https://www.gov.uk/protected-food-drink-names/cornish-pasty' },
        { label: 'Yeo on Line: realignment of the border', url: 'https://yeoonline.net/realignment-of-the-border-between-cornwall-and-devon/' },
        { label: 'South West Coast Path: Kingsand and the Devon Corn marker', url: 'https://www.southwestcoastpath.org.uk/print-walk/674/' },
        { label: 'Wikipedia: Flag of Devon', url: 'https://en.wikipedia.org/wiki/Flag_of_Devon' },
        { label: 'Duchy of Cornwall: questions', url: 'https://duchyofcornwall.org/faqs/' },
        { label: 'Wikipedia: Duchy of Cornwall', url: 'https://en.wikipedia.org/wiki/Duchy_of_Cornwall' },
        { label: 'Cremyll Ferry', url: 'https://plymouthboattrips.co.uk/ferries/cremyll-ferry' },
      ]}
      note="Prices, tolls and train times were read on 31 December 2026.">

      <Stop p={picks[0]} n={1} title="Getting there" deck="It’s always further than you think" caption="The Tamar at Saltash. Cornwall’s on one side, and an argument’s on the other."  img={photo('tamar-both')} aspect="aspect-[2/1]"
        know={[['Devon', 'London to Exeter: 3h 40 by car, about 2 hours by train'], ['Cornwall', 'London to Penzance: 5h 40 by car, about 5 hours by train'], ['But', 'Ilfracombe saves you only 20 minutes on Bude'], won(1)]}>
        <p>People see the sign that says Welcome to Cornwall and think they’ve arrived. They’ve got to Launceston. From Exeter to Penzance is another two hours, whichever city you started from, and that’s with the road to yourself.</p>
        <p>It’s much the same by rail. The 10.03 from Paddington gets into Exeter just after noon. Stay in your seat, and it’s Penzance at three minutes past three. We’d argue that the second half is the better half, with the sea coming right up to the window and the great iron bridge over the Tamar. But that’s a point about scenery, and this is a round about getting there.</p>
      </Stop>

      <Stop p={picks[1]} n={2} layout="wide" title="The sea" deck="One has two coasts. The other’s nearly all coast" caption="Sennen Cove, from above." img={beachShot('sennen-cove', 0)}
        know={[['Devon', 'Two separate coasts, north and south'], ['Cornwall', 'One long one, round three sides'], ['We list', <Link key="b" href="/beaches/">199 beaches</Link>], won(2)]}>
        <p>Devon has two separate coasts, and no other county in England can say that. It’s a proper boast, with a catch in it: there’s a lot of Devon in between. You’ll have your holiday on one of them.</p>
        <p>Cornwall’s hardly attached. The Tamar rises less than four miles from the north coast and then, instead of doing the obvious thing, sets off south for sixty-one miles. Four miles more digging and it’d be an island, and there are people who’d lend you a spade.</p>
        <p>So wherever you stay there’s a beach, and if the wind’s wrong for that one there’s another facing the other way. The Telegraph makes it 1,086 km of coast to Devon’s 819, though nobody’s ever measured a coastline twice and got the same answer. In fairness, in 2024 Devon had thirteen Blue Flag beaches and Cornwall had nine.</p>
      </Stop>

      <Stop p={picks[2]} n={3} title="Surf" deck="This one hurt" caption="Croyde, in north Devon." img={photo('croyde')}
        know={[['Devon', 'Croyde, Saunton, Woolacombe'], ['Cornwall', <Link key="s" href="/guides/best-surf-beaches/">Fistral, Polzeath and plenty more</Link>], ['By train', 'Newquay has a station. Croyde hasn’t'], won(3)]}>
        <p>When the UK got its first World Surfing Reserve, in 2022, everybody in Cornwall naturally looked modest and got ready to say a few words. It went to north Devon.</p>
        <p>And you can see why. Croyde, Saunton and Woolacombe are magnificent, one after another. What Cornwall has is choice: beaches facing north, west and south, so that on most days one of them is working and another is flat enough for the four-year-old. We’re calling it a draw, and we’d like to be left alone for a minute.</p>
      </Stop>

      <Stop p={picks[3]} n={4} layout="flip" title="High ground" deck="Two National Parks to none" caption="The way up to Haytor, on Dartmoor." img={photo('haytor')} aspect="aspect-[3/4]"
        know={[['Devon', 'All of Dartmoor, and a share of Exmoor'], ['Cornwall', <Link key="m" href="/guides/bodmin-moor-walks/">Bodmin Moor</Link>], ['National Parks', 'Two, and none'], won(4)]}>
        <p>Dartmoor is 954 square kilometres of granite and weather, all of it in Devon, and Devon has a piece of Exmoor as well, in case of emergencies. Cornwall hasn’t a National Park to its name.</p>
        <p>It does have a protected National Landscape, in twelve scattered pieces, that comes to 958 square kilometres. That’s four more than Dartmoor. We’d like it written down somewhere.</p>
        <p>Bodmin Moor’s a fine wild place, and you may have it to yourself. But if you’re planning a week round hills, plan it in Devon.</p>
      </Stop>

      <Stop p={picks[4]} n={5} title="The weather" deck="Bring a coat to both" caption="The marina at Torquay, on one of the good days." img={photo('torquay')}
        know={[['Sun, hours a year', 'Teignmouth 1,737. Newquay 1,758'], ['Rain, mm a year', 'Exeter 829. Camborne 1,076'], ['July afternoon', 'Exeter 21.8°C. Camborne 18.7°C'], ['Frosty days', 'North Devon 21. Camborne 7'], won(5)]}>
        <p>Everyone’s sure about this and nearly everyone’s wrong. Cornwall isn’t the sunny one. The Met Office gives Newquay 1,758 hours a year and Teignmouth 1,737, which is a difference of twenty-one hours, and you’ll have spent those looking for your other sandal.</p>
        <p>South and east Devon is warmer on a summer afternoon, and drier. Cornwall sticks out into the Atlantic and takes what it’s given. But it hardly has a winter: seven frosty days a year at Camborne, against twenty-one on the north Devon coast. So it’s Devon for August, and Cornwall for February, and honours even. We’ve a guide to <Link href="/months/">Cornwall month by month</Link>.</p>
      </Stop>

      <Stop p={picks[5]} n={6} layout="plain" title="The money" deck="About £150, in Devon’s favour"
        know={[['Devon', '£1,304 for the week'], ['Cornwall', '£1,454 for the week'], ['Dorset', '£1,470, if it helps'], ['When', 'A week in August 2025'], won(6)]}>
        <p>Which? looked at more than 33,000 cottages for the same week in August 2025. The average was £1,454 in Cornwall and £1,304 in Devon. That’s £150, or a very serious number of pasties.</p>
        <p>There’s a stranger thing in the figures. In Devon, the cottages near a beach came out <em>cheaper</em> than the ones inland. We can’t explain it. We’d simply book one.</p>
        <p>It costs nothing to come into Cornwall over the Tamar Bridge, and £3 to leave. Read into that whatever you like.</p>
      </Stop>

      <Stop p={picks[6]} n={7} layout="flip" title="The children" deck="Rides, or rock pools" caption="The sea tractor at Burgh Island, in south Devon." img={photo('burgh-tractor')}
        know={[['Devon', 'Crealy, near Exeter. The aquarium at Plymouth'], ['Cornwall', <Link key="e" href="/things-to-do/eden-project/">The Eden Project</Link>], ['Lost', 'Flambards, shut in 2024'], ['If it’s wet', <Link key="r" href="/raining/">What’s open near you</Link>], won(7)]}>
        <p>Cornwall has a rainforest in a clay pit, and no child has ever been sorry to see it. But it lost its main theme park when Flambards shut for good in November 2024. Devon has Crealy, which claims over sixty rides and attractions, and a big aquarium in Plymouth. It also has a bus on stilts that drives through the sea.</p>
        <p>If your children measure a holiday in rides, it’s Devon. If they measure it in buckets, see round two, and have a look at <Link href="/things-to-do/with-kids/">days out with children in Cornwall</Link>.</p>
      </Stop>

      <Quote by="What became of whoever put the cream on first at Lanhydrock, according to Lanhydrock, March 2018">“reprimanded and marched back over the Tamar”</Quote>

      <Stop p={picks[7]} n={8} layout="plain" title="Tea" deck="Abandoned, after crowd trouble"
        know={[['Devon', 'Cream first, then jam'], ['Cornwall', 'Jam first, then cream'], ['Neither', 'Will be told'], ['Result', <strong key="r">Abandoned</strong>]]}>
        <p>In Cornwall the jam goes on first. In Devon it’s the cream. In March 2018 a National Trust house near Bodmin put out a picture of a Mother’s Day tea with the cream underneath, and had to issue an apology. It assured the public that “your mothers are safe here”.</p>
        <p>Devon will tell you that they were eating bread, cream and jam at Tavistock Abbey a thousand years ago. Perhaps so. The first cream tea that anyone’s found in print, though, is in a Cornish newspaper in 1931, and it’s a complaint about one.</p>
        <p>Then there’s the pasty. Cornwall has the name protected by law. Devon has a line in Plymouth’s accounts for 1510, paying for pasties to be made. The venison in them came from Mount Edgcumbe, over the water, in Cornwall. Except that its parish was counted in Devon until 1844. At this point the referee went home.</p>
      </Stop>

      <Prose title="The result">
        <p><strong>Devon 4, Cornwall 1.</strong> Two drawn, one abandoned.</p>
        <p>We’ve been over it twice. Devon’s nearer, it’s cheaper, it has the hills, and there’s more to do when the children turn on you.</p>
        <p>So here’s the odd thing. In 2025 the British made more overnight trips to Devon than to Cornwall, about 3.3 million to 2.9 million. But count the <em>nights</em>, and it’s the other way about: 11 million in Devon, nearly 14 million in Cornwall. People go to Devon for three nights or so. They go to Cornwall and stay for nearly five.</p>
        <p>We think it’s the last two hours that do it. Nobody’s passing through. You go on until the trees lean over and <Link href="/guides/cornish-place-names/">the road signs are in another language</Link> and there’s sea out of three windows, and by the time you’ve got there you’re not about to turn round on Sunday. It’s further away. That’s what’s wrong with it, and that’s what it’s for.</p>
      </Prose>

      <Prose title="Things to say in the pub, on either side">
        <p><strong>The border has moved.</strong> Kingsand was in Devon until 1844, while Cawsand, which is joined on to it, was in Cornwall. There’s still <Link href="/guides/prettiest-villages/#pick-8">a mark on a house</Link>. In 1966 the people of North Petherwin and Werrington became Cornish without leaving home.</p>
        <p><strong>The Duchy of Cornwall mostly isn’t.</strong> Only about thirteen per cent of it is in Cornwall. Half of it is on Dartmoor.</p>
        <p><strong>Devon’s flag came off the internet.</strong> The green one with the white cross was voted for on a BBC message board, and the County Council took it up in 2006. It honours St Petroc, who gave his name to Padstow. In Cornwall.</p>
      </Prose>

      <Strip shots={[
        { image: photo('clovelly'), alt: 'Boats on the shingle at Clovelly with white cottages climbing the wooded hill', caption: 'If it’s Devon: Clovelly, in the north.' },
        { image: photo('exeter-green'), alt: 'People walking past Exeter Cathedral under trees', caption: 'Exeter, and its cathedral.' },
        { image: photo('dartmouth-street'), alt: 'Timber-framed shops leaning over a street in Dartmouth', caption: 'Dartmouth, not entirely upright.' },
      ]} />

      <Notebook title="Making your mind up">
        <ArticleTable caption="What you want, and where we’d send you." head={['You want', 'Go to', 'Because']} rows={[
          ['A long weekend', 'Devon', 'You’ll be there by lunch'],
          ['A whole week by the sea', 'Cornwall', 'More coast, and more ways out of the wind'],
          ['Big hills and big skies', 'Devon', 'Dartmoor and Exmoor'],
          ['A holiday without a car', 'Either', 'Stay on a branch line: Exmouth or Torquay, St Ives or Falmouth'],
          ['Warm afternoons', 'South Devon', 'Two or three degrees, on average'],
          ['Somewhere mild in winter', 'West Cornwall', 'Hardly any frost'],
          ['To spend less', 'Devon', 'About £150 a week on the cottage in August'],
          ['To take the dog', 'Either', 'Cornwall has one list of beach rules. In Devon, check each beach'],
          ['To feel you’ve gone abroad', 'Cornwall', 'It has its own language'],
        ]} />
        <h3 id="both" className="scroll-mt-24">Both, in one week</h3>
        <p>You don’t have to choose. Do Devon first, because you’ll pass it anyway.</p>
        <ul>
          <li><strong>Three nights on the edge of Dartmoor,</strong> to break the journey and walk up something.</li>
          <li><strong>Cross the river in style.</strong> The train from Plymouth to <Link href="/guides/prettiest-villages/#pick-13">Calstock</Link> goes over on a viaduct 120 feet up. Or take the little Cremyll ferry to Mount Edgcumbe: every half hour, £3, and dogs go free.</li>
          <li><strong>Four nights in Cornwall.</strong> The south-east corner is nearest, and few people think of it: <Link href="/towns/looe/">Looe</Link>, <Link href="/towns/polperro/">Polperro</Link> or <Link href="/towns/fowey/">Fowey</Link>. Penzance is about an hour and a quarter beyond Plymouth.</li>
        </ul>
        <p>By train it’s easier still. Exeter, Plymouth and Penzance are all on the one line, with branches off to Torquay, Newquay, St Ives and Falmouth.</p>
        <Note title="If Cornwall’s won you over anyway"><p>Start with <Link href="/where-to-stay/">where to stay</Link>, or let us <Link href="/my-week/">draft you a week</Link>. If you’ve never been, here are <Link href="/guides/places-to-visit/">twelve famous places</Link>, and how to see them without the queue.</p></Note>
        <h3>How we scored it</h3>
        <p>One point a round, on published figures where there were any and our opinion where there weren’t. The drive times are for clear roads. The cottage prices are averages for one August week. The visitor numbers come from a national survey, so they’re estimates. A different judge would score it differently, and in Devon they undoubtedly have.</p>
      </Notebook>
    </Feature>
  );
}
