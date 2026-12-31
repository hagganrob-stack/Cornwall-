import Link from 'next/link';
import Feature, { Stop, Prose, Quote, Note, Notebook } from '../../../components/Feature';
import SpotMap from '../../../components/SpotMap';
import { ArticleTable } from '../../../components/ArticlePage';
import { photo, townPhoto } from '../../../lib/articles';
import { coverOf } from '../../../lib/features';
import { imgSrc } from '../../../lib/data';

const SLUG = 'doc-martin-locations';
const hero = coverOf(SLUG);
export const metadata = { title: 'Where is Doc Martin filmed? A walk round Port Isaac', description: 'A walk round Port Isaac’s Doc Martin locations: the surgery, the school, the pub and the pharmacy, with a map, parking, and other things to do in Port Isaac.', alternates: { canonical: '/guides/doc-martin-locations/' }, openGraph: { images: [imgSrc(hero)] } };

const picks = [
  { name: 'New Road car park', lat: 50.5941, lng: -4.8286, img: townPhoto('port-isaac', 3) },
  { name: 'The school', lat: 50.5933, lng: -4.83224, img: photo('pi-old-school') },
  { name: 'The Platt', lat: 50.5926, lng: -4.8313, img: photo('pi-harbour') },
  { name: 'The Crab & Lobster', lat: 50.59236, lng: -4.83171, img: photo('pi-street'), href: '/food-and-drink/the-golden-lion-port-isaac/' },
  { name: 'The pharmacy, probably', lat: 50.59185, lng: -4.8318, img: photo('pi-forest') },
  { name: 'Squeezy Belly Alley', lat: 50.59209, lng: -4.83147 },
  { name: 'The surgery', lat: 50.59221, lng: -4.83362, img: photo('pi-roscarrock') },
];
const numbered = picks.map((p, i) => ({ ...p, n: i + 1 }));
const title = 'Where Doc Martin was filmed: a walk round Port Isaac';

export default function Page() {
  return (
    <Feature slug={SLUG} title={title} image={hero} picks={picks} mapTitle="The walk, in order"
      map={<SpotMap picks={numbered.map(({ n, name, lat, lng }) => ({ n, name, lat, lng }))} title={title} />}
      deck="The surgery’s a holiday cottage, the pharmacy may be a sweet shop, and the last scene was shot on a different beach. Mind the step."
      lede={<>
        <p>If you’re going to be taken ill on holiday, it may as well be here. You come down a hill so steep that the houses seem to be holding on to each other, and at the bottom is a harbour with a few boats, a lot of slate, and a gull. You know it at once. You’ve seen that man walk up that hill, furious, in that suit.</p>
        <p>For eighteen years Port Isaac was Portwenn, home of the rudest doctor in Britain. ITV made ten series and a Christmas special, usually every other year, and people have been coming to look for him ever since.</p>
        <p>They’re right to come. But the village had been getting on with things for several hundred years before anybody shouted at a receptionist in it, and some of the real stories are better. This walk does both. Allow an hour, or a morning with lunch.</p>
      </>}
      quick={<>
        <p><strong>Where was it filmed?</strong> Mostly in Port Isaac, on the north coast. Doc Martin’s surgery is Fern Cottage on Roscarrock Hill.</p>
        <p><strong>Can you go in?</strong> Not the surgery: it’s private, and the rooms on screen were sets in a barn. The <a href="#pick-2">school</a> and the <a href="#pick-4">pub</a> are both real places to eat.</p>
        <p><strong>Where do you park?</strong> At the top. Then walk down.</p>
      </>}
      sources={[
        { label: 'Visit Cornwall: Doc Martin locations to visit', url: 'https://www.visitcornwall.com/things-to-do/film-and-tv/doc-martin-locations-to-visit' },
        { label: 'British Comedy Guide: a day on the set', url: 'https://www.comedy.co.uk/tv/doc_martin/features/filming_report_full_day/' },
        { label: 'British Comedy Guide: filming report', url: 'https://www.comedy.co.uk/tv/doc_martin/features/filming_report/' },
        { label: 'Wikipedia: Doc Martin', url: 'https://en.wikipedia.org/wiki/Doc_Martin' },
        { label: 'Wikipedia: Saving Grace', url: 'https://en.wikipedia.org/wiki/Saving_Grace_(2000_film)' },
        { label: 'The Old School Hotel', url: 'https://www.theoldschoolhotel.co.uk/' },
        { label: 'The Post: the final scene', url: 'https://www.thepost.uk.com/news/cut-called-for-final-time-558250' },
        { label: 'Time Out: the Golden Lion reopens', url: 'https://www.timeout.com/uk/news/cornwalls-famous-doc-martin-pub-is-due-to-reopen-031126' },
        { label: 'Wikipedia: Fisherman’s Friends', url: 'https://en.wikipedia.org/wiki/Fisherman%27s_Friends' },
        { label: 'Wikipedia: Port Isaac', url: 'https://en.wikipedia.org/wiki/Port_Isaac' },
        { label: 'Wikipedia: Port Quin', url: 'https://en.wikipedia.org/wiki/Port_Quin' },
        { label: 'Visit Cornwall: Port Isaac', url: 'https://www.visitcornwall.com/destinations/port-isaac' },
        { label: 'National Trust: Doyden Castle', url: 'https://www.nationaltrust.org.uk/holidays/cornwall/doyden-castle' },
        { label: 'Breaks in Cornwall: Doc Martin', url: 'https://www.breaksincornwall.com/about-cornwall/explore/doc-martin/' },
        { label: 'The Post: second homes', url: 'https://www.thepost.uk.com/property/more-than-ps24-million-raised-from-second-home-premium-council-tax-904702' },
        { label: 'Cornwall Council: New Road car park', url: 'https://www.cornwall.gov.uk/transport-parking-and-streets/parking/cornwall-council-car-parks/new-road-port-isaac-pl29-3sb/' },
      ]}
      note="Positions on the map are close rather than exact. Parking prices were right when we checked.">

      <Stop p={picks[0]} n={1} layout="wide" title="Start at the top" deck="With the car, and leave it there" caption="Port Isaac Bay, from the cliffs."
        know={[['Park', 'New Road (99 spaces) or the Main Car Park'], ['Summer', '£2.50 an hour, £5.10 for two, £7.50 for four'], ['Winter', '£1.30 to £7'], ['Walk down', 'About ten minutes'], ['Walk up', 'Longer'], ['Motorhomes', 'Not allowed at New Road']]} more={['/towns/port-isaac/', 'More about Port Isaac']}>
        <p>There’s a car park on the cliff with one of the best views in the parish, and you should be very glad of it. The streets below were laid out for donkeys. If your sat nav suggests otherwise, it hasn’t been.</p>
        <p>You may be told that you can park on the beach. The beach is the harbour, and the tide comes in. There’s a local account of a man who watched his own roof being lapped by the waves.</p>
        <p>So walk. The path drops towards the village with the sea on your right, and you get to arrive slowly, which is the proper way.</p>
      </Stop>

      <Stop p={picks[1]} n={2} title="The school" deck="Louisa’s, and now a hotel" caption="The Old School, on Fore Street."
        know={[['On screen', 'Portwenn Primary School'], ['Really', 'The Old School Hotel'], ['Go in?', 'Yes. The restaurant’s open to everyone']]}>
        <p>Slate walls, pointed windows, a certain air of being told to sit still. It really was the village school, and it’s a hotel with a restaurant now. So you can have a glass of wine where generations of children did their sums.</p>
        <p>This was Louisa’s school, though according to one fan guide some of the classroom scenes were shot in the primary school at Delabole. That happens a lot on this walk. The outside is where you think it is, and the inside’s in another parish.</p>
      </Stop>

      <Stop p={picks[2]} n={3} layout="flip" title="The Platt" deck="Where everything happens, on screen and off" caption="The harbour. The Platt is the open space above the slip."
        know={[['On screen', 'Everybody, crossing it, needing something'], ['Really', 'The working heart of the village'], ['Listen for', 'The Fisherman’s Friends, some summers'], ['Watch', 'Vans. It’s still in use']]}>
        <p>The road runs out at an open patch of concrete above the beach. It’s where fish are landed, boats are mended and, from the very first episode, where the doctor gets waylaid. The Liberal Club, close by, was the village shop.</p>
        <p>It’s also where a group of friends started singing. The Fisherman’s Friends had been at it since 1995, for fun, when a DJ on holiday called Johnnie Walker came across their home-made CDs in 2009. His manager drove down, and there was a contract for a million pounds. Most of them had grown up within half a mile of the harbour. The film about it is mostly made up. They still sing here for charity now and then.</p>
        <Note title="Before the cameras"><p>In 1850 there were 49 fishing boats here. Delabole slate went out by sea from this beach, and the women of the village are remembered for loading it. When the first lifeboat came in 1869 it was kept up on Fore Street, and had to be dragged down through the lanes on a carriage every time somebody was drowning.</p></Note>
      </Stop>

      <Stop p={picks[3]} n={4} title="The Crab & Lobster" deck="Known to the postman as the Golden Lion" caption="Down through the village."
        know={[['On screen', 'The pub'], ['Really', 'The Golden Lion'], ['Clue', 'The balcony over the harbour'], ['Ring first', 'It closed suddenly in February 2026 and has reopened since']]} more={['/food-and-drink/the-golden-lion-port-isaac/', 'More about the Golden Lion']}>
        <p>You’ll know it by the balcony. The gun outside is off the SS <em>Milly</em>, which was sunk by a U-boat in 1918. Down below is a bar called the Bloody Bones, with a tunnel to the beach that’s said to have been used by smugglers. We’d be more surprised if it weren’t said.</p>
        <p>One night in February 2026 it shut without warning, along with three other pubs run by the same company. It was open again in the spring. It’s worth remembering that even the most famous pub on television had trouble getting through a Cornish winter. Buy a drink.</p>
      </Stop>

      <Stop p={picks[4]} n={5} layout="flip" title="The pharmacy, probably" deck="A diagnosis with a second opinion" caption="Fore Street, on the way down."
        know={[['On screen', 'Mrs Tishell’s'], ['Really', 'Accounts differ'], ['Likely', 'A sweet shop near the Slipway'], ['Or', 'A private house in Middle Street']]}>
        <p>Here the experts disagree. A reporter who spent a day on set found the pharmacy opposite the Slipway hotel, in a confectioner’s. Visit Cornwall says it’s a private house round the corner. It may have moved between series, and it may be that Mrs Tishell simply wants it kept quiet.</p>
        <p>We’d go with the sweet shop, purely on the grounds of what you can come out with.</p>
      </Stop>

      <Stop p={picks[5]} n={6} layout="plain" title="Squeezy Belly Alley" deck="Eighteen inches, and it’s a public highway"
        know={[['Width', '18 inches at the narrowest'], ['Status', 'A public right of way'], ['Rucksacks', 'Off'], ['After lunch', 'Consider it carefully']]}>
        <p>Between two of the cottages is a gap you’d take for a mistake. It’s a street. It’s eighteen inches wide, everyone calls it Squeezy Belly Alley, and in law you’ve as much right to travel along it as on the A30.</p>
        <p>People do live on either side. If you’ve got the giggles, have them at the end.</p>
      </Stop>

      <Stop p={picks[6]} n={7} layout="wide" title="The surgery" deck="No appointments. Really, none" caption="From Roscarrock Hill, back across the harbour." aspect="aspect-[4/3] sm:aspect-[2/1]"
        know={[['On screen', 'The surgery and the doctor’s house'], ['Really', 'Fern Cottage'], ['Go in?', 'No. It’s private'], ['Photos', 'From the lane, please'], ['Don’t', 'Sit on the step']]}>
        <p>Cross the bottom of the village and climb a hundred metres up Roscarrock Hill. It’s the small stone cottage looking out over the harbour, and there’ll be somebody taking a picture of it.</p>
        <p>There’s nothing to see inside. The waiting room, the kitchen and the clock he was always mending were built in a barn on a farm nearby. People still sat on the step for photographs, so many of them that during the filming years the owners put up posts and a barrier. Take yours from the lane. Think how he’d look at you.</p>
        <p>Then turn round, because the thing you want is behind you: the whole harbour, laid out like a set. The coast path carries on up the hill from here to Port Quin. It’s a wonderful walk, and a hard one.</p>
      </Stop>

      <Prose title="How a stoner became a surgeon">
        <p>The doctor started out cheerful. He first turned up in <em>Saving Grace</em>, a film comedy from 2000 about a widow who grows cannabis, shot here and in Boscastle. Martin Clunes played the local GP, a relaxed sort of man called Martin Bamford. Two television films followed.</p>
        <p>When ITV took it on they wanted somebody darker. So out went Bamford and in came Martin Ellingham, who couldn’t stand blood, people or dogs. The surname’s an anagram of Minghella, after Dominic, who wrote it.</p>
        <p>And it’s catching. There’s an American version now, called <em>Best Medicine</em>, and Clunes has popped up in it as the doctor’s father.</p>
      </Prose>

      <Quote by={<>Visit Cornwall, on the village’s narrowest street</>}>“Measuring only 18 inches wide. It is a public highway.”</Quote>

      <Prose title="Out of the village">
        <p>If you’ve got a car and the bug, there’s more. The church where Martin and Louisa didn’t get married, and then did, is St Nonna’s at Altarnun, on the edge of Bodmin Moor. They call it the Cathedral of the Moor, and it swallowed 150 extras with room to spare.</p>
        <p>The little castle where Mrs Tishell took the baby is Doyden, on the headland at Port Quin. A man called Samuel Symons had it about 1830, and used it for parties. The National Trust lets it to holidaymakers, with the original wine bins. You can walk past outside.</p>
        <p>Port Quin has a story of its own. For years people said that all the men of the village were drowned in one storm and the women left. The records are sadder and more ordinary: the fishing failed, the mines shut, and families went to Canada. It’s said that its old name was Portwenn.</p>
        <p>As for the ending, you won’t find it here. The very last scene was filmed in July 2022, on the beach at <Link href="/beaches/treyarnon-beach/">Treyarnon Bay</Link>.</p>
      </Prose>

      <Notebook title="Visiting nicely">
        <ArticleTable caption="What you saw, and what it is." head={['In Portwenn', 'In real life', 'Can you go in?']} rows={[
          ['The surgery', 'Fern Cottage, Roscarrock Hill', 'No, private'], ['The school', 'The Old School Hotel, Fore Street', 'Yes'], ['The Crab & Lobster', 'The Golden Lion', 'Yes, ring first'], ['The pharmacy', 'A sweet shop or a house: accounts differ', 'The shop, yes'], ['The village shop', 'The Liberal Club', 'Look from outside'], ['Louisa’s house', 'Fore Street', 'No, private'], ['Aunt Joan’s farm', 'Dinnabroad, near St Teath', 'No, a working farm'], ['The church', 'St Nonna’s, Altarnun', 'Usually, unless there’s a service'], ['Mrs Tishell’s castle', 'Doyden, Port Quin', 'Only if you’ve rented it'], ['The last scene', 'Treyarnon Bay', 'It’s a beach. Go on'],
        ]} />
        <h3>What it’s like to live in</h3>
        <p>More than a quarter of the homes in the parish are second homes, and in winter only a few dozen people are said to live at the bottom of the village. Some older residents won’t go down to the harbour in season. On the other hand, Martin Clunes has said that the Co-op nearly closed until fans started coming in winter. So come out of season if you can, spend something while you’re here, and don’t look in the windows.</p>
        <h3>Other things to do in Port Isaac</h3>
        <ul>
          <li>Walk over the hill to <Link href="/beaches/port-gaverne-beach/">Port Gaverne</Link>, a quieter cove with rock pools, about ten minutes away.</li>
          <li>Book a proper seafood dinner. The village is known for it. See <Link href="/towns/port-isaac/">where to eat in Port Isaac</Link>.</li>
          <li>Look at the tide first. At low water there’s a beach in the harbour. At high water there isn’t.</li>
          <li>Go on to <Link href="/towns/tintagel/">Tintagel</Link> or <Link href="/towns/boscastle/">Boscastle</Link>, both on our <Link href="/guides/cornwall-road-trip/">Cornwall road trip</Link>.</li>
        </ul>
        <h3>How we put this together</h3>
        <p>We used Visit Cornwall’s list, reports by people who were on set, and the local paper, and said so where they disagree. A few private houses that appeared on screen are left off the map on purpose.</p>
      </Notebook>
    </Feature>
  );
}
