import Link from 'next/link';
import Feature, { Stop, Prose, Quote, Note, Notebook } from '../../../components/Feature';
import { ArticleTable } from '../../../components/ArticlePage';
import { Callout } from '../../../components/Blocks';
import { sightPick, beachPick, beachShot, photo } from '../../../lib/articles';
import { coverOf } from '../../../lib/features';
import { imgSrc } from '../../../lib/data';

const SLUG = 'places-to-visit';
const hero = coverOf(SLUG);
export const metadata = { title: 'The best places to visit in Cornwall: 12 big names, honestly', description: 'The best places to visit in Cornwall on a first trip, from the Eden Project to Land’s End: what each is really like, 2027 prices and closures, and a cheaper swap.', alternates: { canonical: '/guides/places-to-visit/' }, openGraph: { images: [imgSrc(hero)] } };

const picks = [
  sightPick('st-michaels-mount', { img: photo('mount-crossing') }), sightPick('the-minack-theatre', { img: photo('minack-stage') }), sightPick('eden-project', { img: photo('eden-biomes') }),
  sightPick('the-lost-gardens-of-heligan', { img: photo('heligan-giant') }), sightPick('tintagel-castle', { img: photo('tintagel-bridge') }), beachPick('kynance-cove', { img: beachShot('kynance-cove', 2) }),
  sightPick('lands-end', { img: photo('lands-end-queue') }), sightPick('tate-st-ives', { name: 'St Ives: Tate and the Hepworth', img: photo('st-ives-water') }), sightPick('geevor-tin-mine-museum', { name: 'Geevor and Botallack', img: photo('botallack-chimney') }),
  sightPick('national-trust-lanhydrock-house-and-garden', { name: 'Lanhydrock', img: photo('lanhydrock-dining') }), sightPick('national-maritime-museum-cornwall', { name: 'Falmouth: the Maritime Museum and Pendennis', img: photo('pendennis-guns') }), { name: 'Trebah', lat: 50.104, lng: -5.12, img: photo('trebah-garden') },
];

export default function Page() {
  return (
    <Feature slug={SLUG} title="The best places to visit in Cornwall, and how to do them properly" image={hero} picks={picks} mapTitle="The twelve, on a map"
      deck="You’ve heard of them all. Here’s which ones earn it, what they cost, and when to turn up."
      lede={<>
        <p>There’s a kind of traveller who comes to Cornwall and refuses to see anything famous. They’ll tell you about it. They’ve found a lay-by with a marvellous view of a wall.</p>
        <p>We’re not like that. Most of the big names are big because they’re extraordinary: a theatre cut into a cliff, a castle you walk to across the seabed, a rainforest in a hole. What spoils them isn’t the place. It’s arriving at half past eleven in August with everyone else, having paid full price at the door.</p>
        <p>So this is a list of the obvious ones, with the unobvious bits filled in. There’s a good story for each, the honest drawback, what it costs this winter, and somewhere cheaper if you’d sooner spend the money on lunch.</p>
      </>}
      quick={<>
        <p><strong>If you only do three:</strong> <a href="#pick-1">St Michael’s Mount</a>, <a href="#pick-2">the Minack</a> and <a href="#pick-6">Kynance Cove</a>. One afternoon each, and nothing like them anywhere else.</p>
        <p><strong>If it’s raining:</strong> <a href="#pick-3">Eden</a>, <a href="#pick-10">Lanhydrock</a> or the <a href="#pick-11">Maritime Museum</a>.</p>
        <p><strong>If you’d rather not pay:</strong> <a href="#pick-6">Kynance</a>, the cliffs at <a href="#pick-7">Land’s End</a>, and <a href="#pick-9">Botallack</a>.</p>
        <p><strong>If you’re here in January:</strong> read the closures box first. Several of these are shut.</p>
      </>}
      sources={[
        { label: 'Eden Project: tickets', url: 'https://www.edenproject.com/book' },
        { label: 'Eden Project: opening times', url: 'https://www.edenproject.com/visit/opening-times' },
        { label: 'Wikipedia: Eden Project', url: 'https://en.wikipedia.org/wiki/Eden_Project' },
        { label: 'St Michael’s Mount: opening times 2026/27', url: 'https://stmichaelsmount.co.uk/opening-times-2026-27/' },
        { label: 'St Michael’s Mount: taking stock after the storm', url: 'https://stmichaelsmount.co.uk/news/taking-stock-after-the-storm/' },
        { label: 'St Michael’s Mount: walking the causeway', url: 'https://stmichaelsmount.co.uk/getting-here/walking/' },
        { label: 'Wikipedia: St Michael’s Mount', url: 'https://en.wikipedia.org/wiki/St_Michael%27s_Mount' },
        { label: 'English Heritage: Tintagel Castle', url: 'https://www.english-heritage.org.uk/visit/places/tintagel-castle/' },
        { label: 'CBC: the row over Merlin’s face', url: 'https://www.cbc.ca/radio/asithappens/as-it-happens-thursday-edition-1.3505830/local-residents-complain-after-disneyfication-of-king-arthur-site-1.3505834' },
        { label: 'Wikipedia: Tintagel Castle', url: 'https://en.wikipedia.org/wiki/Tintagel_Castle' },
        { label: 'Wikipedia: Rowena Cade', url: 'https://en.wikipedia.org/wiki/Rowena_Cade' },
        { label: 'Minack Theatre: opening times and prices', url: 'https://minack.com/visit/opening-times-prices/' },
        { label: 'Heligan: ticket prices', url: 'https://www.heligan.com/plan-your-visit/before-you-visit/ticket-prices/' },
        { label: 'The Big Note: Heligan and the Thunderbox Room', url: 'https://thebignote.com/2017/03/15/heligan-the-thunderbox-room/' },
        { label: 'Country Life: Heligan remembers the Somme', url: 'https://www.countrylife.co.uk/country-life/heligan-gardens-remember-the-somme-90963' },
        { label: 'Land’s End: what’s open', url: 'https://landsend-landmark.co.uk/' },
        { label: 'Wikipedia: Land’s End', url: 'https://en.wikipedia.org/wiki/Land%27s_End' },
        { label: 'Tate St Ives', url: 'https://www.tate.org.uk/visit/tate-st-ives' },
        { label: 'Barbara Hepworth Museum and Sculpture Garden', url: 'https://www.tate.org.uk/visit/tate-st-ives/barbara-hepworth-museum-and-sculpture-garden' },
        { label: 'National Trust: Lanhydrock', url: 'https://www.nationaltrust.org.uk/visit/cornwall/lanhydrock' },
        { label: 'Geevor: opening times and prices', url: 'https://geevor.com/visit-us/opening-times-and-prices/' },
        { label: 'National Trust: Botallack', url: 'https://www.nationaltrust.org.uk/visit/cornwall/botallack' },
        { label: 'Wikipedia: Botallack Mine', url: 'https://en.wikipedia.org/wiki/Botallack_Mine' },
        { label: 'National Trust: Levant', url: 'https://www.nationaltrust.org.uk/visit/cornwall/levant-mine-and-beam-engine' },
        { label: 'National Trust: Kynance Cove', url: 'https://www.nationaltrust.org.uk/visit/cornwall/kynance-cove' },
        { label: 'National Maritime Museum Cornwall: visitor questions', url: 'https://nmmc.co.uk/visit/faqs/' },
        { label: 'English Heritage: Pendennis Castle', url: 'https://www.english-heritage.org.uk/visit/places/pendennis-castle/' },
        { label: 'Trebah Garden: visiting', url: 'https://www.trebahgarden.co.uk/visit-trebah/' },
        { label: 'Wikipedia: Trebah', url: 'https://en.wikipedia.org/wiki/Trebah' },
        { label: 'Wikipedia: Charlestown Shipwreck and Heritage Centre', url: 'https://en.wikipedia.org/wiki/Charlestown_Shipwreck_%26_Heritage_Centre' },
      ]}
      note="Prices and dates come from each place’s own site, read on 31 December 2026, except the Minack’s, which we could only see in search results. Check before you set off.">

      <Callout title="Shut this winter">
        <p><strong>St Michael’s Mount</strong> until 5 February, and its castle until 19 March. <strong>Land’s End’s</strong> attractions and shops until spring. <strong>Levant mine</strong>, damaged by Storm Austen, with no date given. <strong>Tate St Ives</strong> is closing galleries in turn into early 2027. The <strong>Shipwreck museum</strong> at Charlestown has gone for good, whatever older guides tell you.</p>
      </Callout>

      <Prose title="Worth every bit of the fuss"><p>If somebody gave us one week and a first-timer, these six would be in it.</p></Prose>

      <Stop p={picks[0]} n={1} title="St Michael’s Mount" deck="Where the drive floods twice a day" caption="Walking over to the Mount."
        know={[['Costs', 'Village free in winter. 2027 castle price not out yet; it was £21 on the day in 2026'], ['Boat', '£3.20 each way, National Trust members too'], ['Go', 'As the causeway opens'], ['Catch', 'Garden shut until 2 May 2027'], ['For nothing', 'The view from Marazion beach']]}>
        <p>For about four hours a day there’s a cobbled path across the seabed. Then the sea comes back and there isn’t. If you time it right you can walk out to a castle and be rowed home, more or less, and that’s hard to beat before tea.</p>
        <p>The St Aubyns gave the Mount to the National Trust in 1954 but kept a lease on the castle so they could go on living there. It runs for 999 years. They’re not in a hurry.</p>
        <p>You may notice it looks a little bald. In January 2026 Storm Goretti came through and the head gardener went out and counted 70 or 80 trees down. By the time it was safe to look properly the number was 119. It’ll be a while growing back, and it’s worth seeing now for exactly that reason: nobody alive has had this view of the rock.</p>
        <p><strong>Do it properly:</strong> walk one way and take the boat the other. Check the causeway times the night before, not from the car park.</p>
      </Stop>

      <Stop p={picks[1]} n={2} layout="flip" title="The Minack" deck="The best back garden in Britain" caption="The stage, and the scenery."
        know={[['Costs', 'About £12 ahead or £14 on the door. Check: their site wouldn’t open for us'], ['Plays', 'Easter to the end of October'], ['Book', 'Always'], ['Catch', 'Very steep. Only the upper levels suit wheelchairs'], ['For nothing', <Link key="p" href="/beaches/porthcurno/">Porthcurno beach</Link>]]}>
        <p>Rowena Cade had a cliff at the bottom of her garden and the local players needed somewhere to do <em>The Tempest</em>. So she and her gardener, Billy Rawlings, made them a stage. The first night was in 1932. The lighting was batteries and car headlamps, and the sea did its own effects.</p>
        <p>Then she kept going. You’ll read that she built it single-handed, which would’ve been news to Billy. But she was still at it, working on her theatre, well into her eighties, and there’s nothing on the page that prepares you for looking down on it.</p>
        <p><strong>Do it properly:</strong> see a play if there’s one on. Take a cushion, a coat and another coat. In the day, book the earliest slot and then go down to the beach.</p>
      </Stop>

      <Stop p={picks[2]} n={3} layout="wide" title="The Eden Project" deck="Paradise, held together with sticky tape" caption="The biomes in their pit." img={photo('eden-biomes')}
        know={[['Costs', '£35.50 online, £39.50 at the door. Child £12.50 or £15. Lasts a year'], ['Go', 'As it opens, or in the rain'], ['Shut', '12–13 and 26–28 January, 10–12 March 2027'], ['Catch', 'The price, if you only come once'], ['For less', 'Luxulyan Valley, a walk away']]}>
        <p>For 160 years men dug china clay out of this hole. In 1981 the BBC borrowed it to play an alien planet in <em>The Hitchhiker’s Guide to the Galaxy</em>: Magrathea, whose people built luxury worlds to order. Twenty years later somebody put a rainforest in it. You can’t say there wasn’t a hint.</p>
        <p>The famous bubbles aren’t glass. They’re a sort of cling film, blown up like cushions, and when one gets a hole they mend it with tape. Inside the big one it’s hot, wet, enormous and smells of soil. Glasses steam up. Children go quiet, for about a minute.</p>
        <p><strong>Do it properly:</strong> buy online, and come twice, because the ticket lasts a year. If you’re without a car, the train to Luxulyan and a two-and-a-half-mile walk is a good way in, and Eden rewards you for it.</p>
      </Stop>

      <Stop p={picks[3]} n={4} title="The Lost Gardens of Heligan" deck="It’s the lavatory you’ll remember" caption="The Giant’s Head, in the woods."
        know={[['Costs', '£28.20, child £10. Not National Trust'], ['Winter', '10 to 3, last entry 1.30'], ['Dogs', 'On leads, all year'], ['Catch', 'Hills, and half a day at least'], ['For less', <Link key="g" href="/things-to-do/free/">Free things to do</Link>]]}>
        <p>In 1990 some people pushed through brambles into a garden nobody had looked after for a lifetime, and in a ruined privy behind the wall they found the gardeners’ names, pencilled on the plaster. There was a joke with them. “Don’t come here to sleep or slumber,” it begins, and we’ll let you guess roughly where it goes.</p>
        <p>One of the names was read as Barron. A John George Barron had worked here from April to July 1914. He was killed at Delville Wood in 1916. Thirteen went from these gardens, by one account, and three came back.</p>
        <p>There are jungles and giants and a pit where they grew pineapples over warm manure. All of it’s wonderful. But it’s the pencil you take home.</p>
        <p><strong>Do it properly:</strong> in winter be here by eleven. Half past one is later than it sounds when you’re still looking for your other boot.</p>
      </Stop>

      <Stop p={picks[4]} n={5} layout="flip" title="Tintagel Castle" deck="King Arthur probably wasn’t here. Everyone else has been" caption="The footbridge, opened in 2019."
        know={[['Costs', 'We couldn’t read the price. Up to 15% off if you book early'], ['Winter', '10 to 4, last entry 3'], ['Tide', 'Low, for Merlin’s Cave'], ['Catch', 'Steps, and it shuts in high wind'], ['For less', <Link key="b" href="/towns/boscastle/">Boscastle</Link>]]}>
        <p>A ruin on a rock that’s nearly an island, with the Atlantic working away underneath. In 2019 they joined it back to the land with a bridge so thin it looks drawn on. If you’re not good with heights, look at Wales.</p>
        <p>They do like an argument here. In 2016 a craftsman carved the face of Merlin into the rock on the beach. About a hundred local historians objected, and one councillor asked “how long before they carve a druid face in Stonehenge?” Some years before that, three men were ordered to pay £4,500 for taking away the signs, on the grounds that they said “English”. Don’t get involved.</p>
        <p>What’s real is better. In 2017 diggers found a window ledge from the seventh century, with someone’s writing practice scratched on it in Latin and Greek. This was a rich place, full of clever people, with wine coming in by sea. It didn’t need a wizard.</p>
        <p><strong>Do it properly:</strong> ring or look online before you go if it’s windy. It was shut on the day we checked.</p>
      </Stop>

      <Stop p={picks[5]} n={6} layout="wide" title="Kynance Cove" deck="As good as the photograph, twice a day" caption="Kynance Cove." img={beachShot('kynance-cove', 2)}
        know={[['Costs', 'Nothing. Parking £2 an hour, £5 for four, £10 all day'], ['Go', 'Low tide, before ten'], ['Catch', 'July to September. The National Trust says so itself'], ['Getting down', 'Ten minutes, steep, with steps'], ['Dogs', 'Not 10 to 6 in July and August']]}>
        <p>The rock is dark red and green and polished like a banister. The sand’s white. The sea’s a colour you’d send back if it came in a tin of paint. There are caves and arches and islands, and at high tide there’s barely any beach at all, and people stand on the steps looking at their phones and then at the water.</p>
        <p>So look at the tide first. Low water, early, in May or late September, and you’ll wonder how you ever get to have a place like this for the price of the parking. In August, the Trust’s own page describes it as “extremely busy with limited parking”, and they’re not people who exaggerate.</p>
        <p><strong>Do it properly:</strong> walk from the Lizard along the cliffs. It’s in our <Link href="/guides/best-walks/">best walks</Link>. And don’t get cut off.</p>
      </Stop>

      <Quote by={<>What the gardener found on the wall at Heligan</>}>“Don’t come here to sleep or slumber”</Quote>

      <Prose title="Famous, with a but"><p>All six are worth your time. They just need a bit more steering.</p></Prose>

      <Stop p={picks[6]} n={7} title="Land’s End" deck="Isn’t, quite" caption="The famous signpost, and the queue for it."
        know={[['Costs', 'Cliffs free on foot. The attractions were £21.50, child £16.50'], ['Shut', 'Shops and attractions, until spring 2027'], ['Go', 'Late, for the light'], ['Catch', 'You may feel you’ve walked into a shopping centre'], ['For less', <Link key="s" href="/beaches/sennen-cove/">Walk from Sennen Cove</Link>]]}>
        <p>Let’s clear some things up. The hotel and the shops aren’t at Land’s End. They’re two hundred yards south of it. It isn’t the westernmost point of mainland Britain either: that’s in Scotland, and hasn’t got a gift shop. And the signpost with the names on it is a business. You pay to have your picture taken.</p>
        <p>In 1987 the National Trust tried to buy the place and was outbid by a businessman, at nearly seven million pounds. You’re walking about in the result.</p>
        <p>And yet. Go past all that to the edge. There’s nothing out there but a lighthouse on a rock, and then America. It gets you, even when you’ve decided it won’t.</p>
        <p><strong>Do it properly:</strong> leave the car at Sennen and walk in along the cliffs. You arrive at the end of the land, instead of the back of a car park.</p>
      </Stop>

      <Stop p={picks[7]} n={8} layout="flip" title="Tate St Ives and the Hepworth" deck="A gasworks, and a garden" caption="The water at St Ives: what the painters came for."
        know={[['Costs', 'Tate £14, Hepworth £10, or a bit more with a donation'], ['Book', 'The Hepworth. Numbers are limited'], ['Catch', 'Tate’s galleries closing in turn until early 2027'], ['Get there', 'The train from St Erth. Really'], ['For nothing', 'The light. It’s why they all came']]}>
        <p>The Tate is a round white building on the site of the old gasworks, and it was designed to look like it. This is the kind of joke architects make. Inside there’s a great curl of window with the surf in it, and the pictures have to compete with that all day.</p>
        <p>But if there’s only time for one, make it Barbara Hepworth’s place up the hill. It’s her own house and garden, left as it was, with the big bronzes standing about among the palms as though they’d come out for some air. She planned the planting with a friend who wrote music. You can tell.</p>
        <p>St Ives in August is a lot. It’s also the town that people love most: 77% in <em>Which?</em> magazine’s seaside survey for 2026. They can’t all be wrong, but they can all be there at once.</p>
        <p><strong>Do it properly:</strong> don’t drive. The branch line runs round the edge of the bay and is one of the best few minutes on any railway. <Link href="/towns/st-ives/">More about St Ives</Link>.</p>
      </Stop>

      <Stop p={picks[8]} n={9} layout="wide" title="Geevor and Botallack" deck="Underneath the sea, and paid by the hour" caption="Old workings at Botallack." img={photo('botallack-chimney')}
        know={[['Costs', 'Geevor £23. Botallack nothing'], ['Shut', 'Geevor on Fridays and Saturdays, November to March'], ['Allow', 'Two hours at least'], ['Catch', 'Low ceilings. And at Botallack, unguarded drops'], ['No car', 'The 4 and 4A buses get you 10% off at Geevor']]}
        more={['/things-to-do/the-count-house-botallack-mine/', 'More about Botallack']}>
        <p>The postcard is Botallack, the engine houses hanging off the cliff. The workings went out for half a mile under the seabed. In 1865 the Prince and Princess of Wales went down for a look, and afterwards so many of the fashionable wanted to do the same that the mine began charging them a guinea each. It was possibly the best seam they ever struck.</p>
        <p>Geevor, just up the road, was a working tin mine until 1990. That’s its point. It isn’t olde anything. It closed on people who are still about, and it feels like they’ve gone to lunch.</p>
        <p>Levant, between them, is shut after storm damage. In October 1919 the machine that carried the men up and down broke, and thirty-one of them were killed. When it’s open, their relatives still don’t pay to come in.</p>
        <p><strong>Do it properly:</strong> Geevor first, so you know what you’re looking at. Then walk to Botallack for the evening light.</p>
      </Stop>

      <Stop p={picks[9]} n={10} title="Lanhydrock" deck="Come for the kitchens" caption="Dinner is about to be served, and has been for rather a long time."
        know={[['Costs', '£24. Free for National Trust members'], ['Go', 'Before 11 or after 2: they say so themselves'], ['Best for', 'A wet day'], ['Dogs', 'Gardens and cafés, not the house'], ['For less', 'The estate’s woods and river']]}>
        <p>It looks about four hundred years old, but don’t be fooled. In April 1881 there was a fire in the kitchen and a gale to help it along, and most of the house went. What you see is largely what the Victorians put back.</p>
        <p>They put back the lot. This is a house with every modern convenience of its day, and the best part is downstairs, where it was all actually done. You come away knowing a great deal about jelly moulds.</p>
        <p><strong>Do it properly:</strong> come by train. From Bodmin Parkway station it’s about a mile and three-quarters along the old carriage drive, and for that long at least you’re a guest.</p>
      </Stop>

      <Stop p={picks[10]} n={11} layout="flip" title="Falmouth: boats and guns" deck="One for the wet day, one for the dry" caption="The guns at Pendennis."
        know={[['Costs', 'Museum £19, lasts a year. £14 for one visit after 3pm'], ['Allow', 'Three hours'], ['Catch', 'The museum’s tower lift is broken: stairs only for the lookout and the underwater windows'], ['Save', '20% off the castle if you come by bus, train or bike'], ['For nothing', <Link key="p" href="/things-to-do/pendennis-point/">Pendennis Point</Link>]]}
        more={['/things-to-do/pendennis-castle/', 'More about Pendennis Castle']}>
        <p>The Maritime Museum has boats hanging from the ceiling like a very expensive mobile. It started with 103 small ones handed over from London, and you find yourself with opinions about dinghies.</p>
        <p>At the other end of town is Pendennis, built for Henry VIII. In 1646 Sir John Arundell was told to surrender it. He said he’d sooner die. He was a man of his word up to a point, and the point was the middle of August, when about nine hundred starving people walked out with their heads up. Its twin across the water had given in at once. They’re still both there, looking at each other.</p>
        <p><strong>Do it properly:</strong> take the train to Falmouth and the ferry to <Link href="/towns/st-mawes/">St Mawes</Link>, and do the castle in between.</p>
      </Stop>

      <Stop p={picks[11]} n={12} title="Trebah" deck="A garden that kept two people alive" caption="Down the valley at Trebah."
        know={[['Costs', '£17.50, until 28 February 2027'], ['Allow', 'Two to four hours'], ['Dogs', 'Very much so. They get a treat at the gate'], ['Catch', 'It’s all downhill, and then it isn’t'], ['Near', <Link key="g" href="/things-to-do/glendurgan/">Glendurgan</Link>]]}>
        <p>Tony and Eira Hibbert bought Trebah as somewhere to retire. Then they were talked into giving its overgrown garden three years. They gave it nearly twenty-five. Without it, Tony wrote, “we’d have been dead long ago of gin poisoning and boredom”.</p>
        <p>It drops down a steep valley, under tree ferns and through a tunnel of giant rhubarb, or what looks like it, to its own small beach. In June 1944 American soldiers left from there for Omaha. There’s ice cream on it now, and it’s a good place to sit and think about both.</p>
        <p><strong>Do it properly:</strong> with a dog. If you haven’t one, <Link href="/guides/dog-friendly-days-out/">read about other people’s</Link>.</p>
      </Stop>

      <Notebook title="The reckoning">
        <ArticleTable caption="What it costs one adult, and when to be there. Winter 2026/27 prices." head={['Place', 'One adult', 'Best moment', 'Lasts']} rows={[
          ['2027 price to come', 'As the causeway opens', 'Half a day'], ['About £12', 'First slot, or a play', '1–2 hours'], ['£35.50 online', 'As it opens, or in rain', 'A day'], ['£28.20', 'As it opens', 'Half a day'], ['Check online', 'Low tide, calm day', '2–3 hours'], ['Parking only', 'Low tide, early', 'Half a day'], ['Free on foot', 'Evening', '1–2 hours'], ['£14 and £10', 'Early, by train', 'Half a day'], ['£23 and free', 'Afternoon into evening', 'Half a day'], ['£24', 'Before 11 or after 2', 'Half a day'], ['£19', 'A wet morning', '3 hours'], ['£17.50', 'Spring', '2–4 hours'],
        ].map(([c, w, l], i) => [picks[i].href ? <Link key={i} href={picks[i].href}>{picks[i].name}</Link> : picks[i].name, c, w, l])} />
        <h3>How many in a week?</h3>
        <p>Three. Four if it rains. Put one big thing in a day and leave the rest of the day alone. <Link href="/my-week/">My week</Link> will help you spread them out, and tell you if the one you’ve picked is closed.</p>
        <Note title="Tickets that last a year"><p>Eden and the Maritime Museum both give you twelve months on one ticket, and so does the National Lobster Hatchery in Padstow (£9). If you’re the sort who comes back, and you will be, do those early. And if you’re planning two or more National Trust places, work out what a membership costs before you pay at the first.</p></Note>
        <h3>What we left out</h3>
        <p>Bodmin Jail, which looked after the Domesday Book in the First World War and is very good if your children like being frightened. <Link href="/things-to-do/newquay-zoo/">Newquay Zoo</Link>, which has new Dutch owners and big plans. The <Link href="/guides/doc-martin-locations/">Doc Martin village</Link>, which has its own feature. And <Link href="/guides/prettiest-villages/">the villages</Link>, which aren’t attractions, although some days they could be forgiven for forgetting.</p>
        <h3>How we chose</h3>
        <p>We took the places that nearly every first-timer asks about, and kept the ones that offer something you can’t get elsewhere. Then we checked price, opening and access on each place’s own website, and looked for the drawback. Nobody paid to be here. We haven’t been to all twelve for this piece, so where we’re describing rather than reporting, that’s from research and photographs.</p>
      </Notebook>
    </Feature>
  );
}
