import Link from 'next/link';
import Feature, { Stop, Prose, Quote, Note, Notebook, Strip } from '../../../components/Feature';
import DogClock from '../../../components/DogClock';
import { ArticleTable } from '../../../components/ArticlePage';
import { Callout } from '../../../components/Blocks';
import { sightPick, sightPhoto, beachPick, photo } from '../../../lib/articles';
import { mapRows } from '../../../lib/mapRows';
import { coverOf } from '../../../lib/features';
import { imgSrc } from '../../../lib/data';

const SLUG = 'dog-friendly-days-out';
const hero = coverOf(SLUG);
export const metadata = { title: 'Dog-friendly days out in Cornwall: a guide for the dog', description: 'Dog-friendly days out in Cornwall, addressed to the dog: gardens, trains, a museum and a swan pedalo, plus exact rules for 20 attractions, beaches by the hour and vets.', alternates: { canonical: '/guides/dog-friendly-days-out/' }, openGraph: { images: [imgSrc(hero)] } };

const picks = [
  { name: 'Trebah', lat: 50.104, lng: -5.12, img: photo('trebah-beach') }, sightPick('lappa-valley', { img: sightPhoto('lappa-valley', 3) }), sightPick('bodmin-and-wenford-railway-boscarne-junction', { name: 'Bodmin and its railway', img: photo('dog-memorial') }),
  sightPick('pencarrow-house-and-garden', { name: 'Pencarrow' }), sightPick('pk-porthcurno', { name: 'PK Porthcurno', img: sightPhoto('pk-porthcurno', 0) }), sightPick('cornish-seal-sanctuary', { name: 'The Cornish Seal Sanctuary' }),
  sightPick('cardinham-woods', { img: sightPhoto('cardinham-woods', 1) }), sightPick('mount-edgcumbe-house-and-country-park', { name: 'Mount Edgcumbe' }), beachPick('sennen-cove', { img: photo('dog-sennen') }),
];
const vets = [
  ['Bude and Camelford', 'Penbode Vets', '01288 359500', 'https://www.penbodevets.co.uk/emergency'], ['St Columb, for Newquay', 'Penmellyn Vets', '01637 880307', 'https://ivc.co.uk/find-a-vet/penmellyn-vets-st-columb-hospital'],
  ['Summercourt, mid-Cornwall', 'Beacon VetCare', '01872 890100', 'https://beaconvetcare.co.uk/'], ['Chiverton Cross, for Truro', 'CVets, nights and weekends', '01872 560952', 'https://www.cvetscornwall.co.uk/'],
  ['Falmouth', 'Rosemullion Veterinary Hospital', '01326 313991', 'https://www.cvsvets.com/south-west/rosemullion-veterinary-hospital-falmouth'], ['Penzance', 'Rosevean Vets', '01736 362215', 'https://www.roseveanvets.co.uk/'],
];
const A = (s, n) => <Link key={s} href={`/things-to-do/${s}/`}>{n}</Link>;
const F = (s, n) => <Link href={`/food-and-drink/${s}/`}>{n}</Link>;

export default function Page() {
  const rows = mapRows().filter((r) => !r.no).map(({ s, n, x, y, dog }) => ({ s, n, x, y, dog }));
  return (
    <Feature slug={SLUG} title="Dog-friendly days out in Cornwall: a guide for the dog" image={hero} picks={picks} mapTitle="Nine good walks, one of them on rails"
      deck="Read this aloud to them. They’ll pretend they aren’t listening."
      lede={<>
        <p>Dear dog,</p>
        <p>They’re planning a holiday. You’ll have noticed the bags. You’ve been told that you’re going too, and that it’s “dog friendly”, and you’re right to be suspicious, because that can mean anything from a fortnight of unlimited sausages to being tied to a drainpipe outside a tea room.</p>
        <p>So we’ve gone through the small print on your behalf. We read what every place says about you on its own website: where you can go, what you can’t, whether there’s a biscuit. The rules for the humans are down the side in small type. The stories are for you.</p>
      </>}
      quick={<>
        <p><strong>Best all-round day:</strong> <a href="#pick-1">Trebah</a>. Garden, beach, ice cream, and a treat for walking through the gate.</p>
        <p><strong>If it’s wet:</strong> <a href="#pick-5">PK Porthcurno</a>, a museum that lets you in, or <a href="#pick-3">a steam train</a>.</p>
        <p><strong>If you’re covered in it:</strong> <a href="#pick-7">Cardinham Woods</a> has a dog wash that takes cards.</p>
        <p><strong>Beaches in summer:</strong> before ten or after six. The <a href="#clock">clock below</a> does the sums.</p>
      </>}
      sources={[
        { label: 'Cornwall Council: dogs on beaches', url: 'https://www.cornwall.gov.uk/environment/animal-welfare-and-enforcement/dogs-on-beaches/' },
        { label: 'Cornwall Council: Dogs on Leads Order 2026 (PDF)', url: 'https://www.cornwall.gov.uk/media/arflfbb5/pspo-dogs-on-leads-order-2026.pdf' },
        { label: 'Trebah: dogs', url: 'https://www.trebahgarden.co.uk/dog-friendly/' },
        { label: 'Lappa Valley: dogs', url: 'https://www.lappavalley.co.uk/visit-us/dog-friendly-lappa-valley/' },
        { label: 'Bodmin Railway: dogs and bicycles', url: 'https://bodminrailway.co.uk/plan-your-visit/dogs-bicycles/' },
        { label: 'KernowWiki: Bodmin', url: 'https://sites.google.com/view/kernowwiki/towns-villages/bodmin' },
        { label: 'Lois Elsden: Prince Chula of Siam', url: 'https://loiselsden.com/2012/10/17/prince-chula-of-siam' },
        { label: 'Pencarrow: opening times and prices', url: 'https://www.pencarrow.co.uk/opening-times-prices/' },
        { label: 'PK Porthcurno: dogs', url: 'https://pkporthcurno.com/visit/dog-friendly/' },
        { label: 'Cornish Seal Sanctuary: visitor questions', url: 'https://sealsanctuary.sealifetrust.org/en/visiting-us/faq/' },
        { label: 'Forestry England: Cardinham Woods', url: 'https://www.forestryengland.uk/cardinham-woods' },
        { label: 'Mount Edgcumbe: the gardens', url: 'https://www.mountedgcumbe.gov.uk/visit/the-gardens/' },
        { label: 'BBC News, archived: Bilbo reinstated', url: 'https://www.newssniffer.co.uk/articles/208920/versions/367993' },
        { label: 'The Valley: Bilbo dies', url: 'https://www.thevalleycornwall.co.uk/news/famous-cornish-lifesaving-dog-bilbo-dies/' },
        { label: 'S. Baring-Gould, The Vicar of Morwenstow, 1876', url: 'https://www.gutenberg.org/files/56899/56899-h/56899-h.htm' },
        { label: 'Cornish Bird: the Dog King of Jericho Valley', url: 'https://cornishbirdblog.com/the-dog-king-the-truth-about-the-cult-of-jericho-valley-st-agnes/' },
        { label: 'Cornish Story: the demon huntsman and his dandy dogs', url: 'https://cornishstory.com/2026/07/02/the-dondu-the-demon-huntsman-and-his-dandy-dogs/' },
        { label: 'Robert Hunt, Popular Romances of the West of England', url: 'https://archive.org/stream/popularromanceso00huntuoft/popularromanceso00huntuoft_djvu.txt' },
        { label: 'The Wreck of the Week: our four-legged friends', url: 'https://thewreckoftheweek.com/2012/11/09/no-5-our-four-legged-friends/' },
        { label: 'South West Coast Path: dogs and safety', url: 'https://www.southwestcoastpath.org.uk/walk-coast-path/south-west-coast-path-national-trail/dogs-coastpath/safety/' },
        { label: 'GOV.UK: dogs on open access land', url: 'https://www.gov.uk/right-of-way-open-access-land/use-your-right-to-roam' },
        { label: 'RSPCA: dogs in hot cars', url: 'https://www.rspca.org.uk/adviceandwelfare/pets/dogs/health/dogsinhotcars' },
        { label: 'PDSA: blue-green algae', url: 'https://www.pdsa.org.uk/pet-help-and-advice/pet-health-hub/conditions/blue-green-algae-poisoning-in-dogs' },
        { label: 'Falmouth Nub News: palm oil on beaches', url: 'https://falmouth.nub.news/news/local-news/council-issue-warning-after-reports-of-palm-oil-on-beaches' },
        { label: 'Great Western Railway: travelling with animals', url: 'https://www.gwr.com/travelling-with-us/on-our-trains/travelling-with-animals' },
      ]}
      note="Every rule comes from the place’s own website, or the Council’s, read on 31 December 2026. They change, so check before you promise anyone a train ride.">

      <Prose title="First, the beach">
        <p>Somebody will tell them that dogs are banned from the beaches in summer. It isn’t true. You’re banned from <em>some</em> of the beaches, on <em>some</em> days, between ten and six. The rest of the time it’s all yours, and frankly the rest of the time is better: the sand’s cool, and there are fewer sandwiches but they’re less well guarded.</p>
        <p>Pick a month and drag the clock.</p>
      </Prose>
      <div id="clock" className="mt-10 scroll-mt-24"><DogClock rows={rows} /></div>
      <Prose>
        <p>That’s the Council’s list, plus a handful of beaches where Visit Cornwall reports a rule of its own. Private beaches can add rules of their own, so have someone read the sign. Three places are out of bounds to you at any time, all round Hayle: the estuary, Carnsew Pool and Copperhouse Pool. They’re for the birds. Getting it wrong costs your human £100.</p>
      </Prose>

      <Strip shots={[
        { image: photo('dog-marazion'), alt: 'A shaggy dog trotting along wet sand with St Michael’s Mount behind', caption: 'Marazion, with somebody’s castle.' },
        { image: photo('dog-driftwood'), alt: 'A curly pale dog standing at the top of wooden steps', caption: 'Reception, at the Driftwood Hotel, Portscatho.' },
        { image: photo('dog-looe'), alt: 'A small terrier in a red harness sniffing the harbour edge', caption: 'East Looe. The lead goes all the way back into a shop.' },
      ]} />

      <Prose title="Nine days out, with your name on"><p>In no order except how much we think you’d like them.</p></Prose>

      <Stop p={picks[0]} n={1} title="Trebah" deck="They count you. There were nine thousand" caption="The beach at the bottom of the garden."
        know={[['You', 'Free, all year. Short lead, paddling included'], ['Them', '£17.50, until 28 February 2027'], ['Snacks', 'A treat at the entrance, dog ice cream at the beach café'], ['Not allowed', 'Nothing much'], ['Bags', 'Provided. For them to carry']]}>
        <p>“We welcome over 9000 dogs to Trebah each year,” says this garden near Falmouth, and it has gone about it properly. There are bowls. There are tables with a sign on for people who’ve come with you. You’re given something nice for turning up, which is all any of us want.</p>
        <p>After that it’s a jungle, going steeply downhill, with a stream in it, and at the bottom there’s a beach. You have to stay on the lead even in the sea. We’d call that a detail.</p>
      </Stop>

      <Stop p={picks[1]} n={2} layout="flip" title="Lappa Valley" deck="You can go on the swans" caption="One of the little trains."
        know={[['You', '£1.75, or £1.85 from 26 March. A biscuit’s included'], ['Off the lead', 'In a field with a stream, in the main season'], ['Not allowed', 'Soft play and the trampolines'], ['Snacks', 'The biscuit, and dog ice cream'], ['Check', 'It keeps short weeks out of season']]}>
        <p>Most places let you in free, and you’re treated accordingly. Here you’ve a ticket. You’re a customer. It entitles you to several very small trains, a field where you’re allowed off, and, in the words of the management, “if you’re brave enough”, the pedalos shaped like swans.</p>
        <p>We’d like to be clear that these aren’t real swans. Please don’t find that out for yourself.</p>
      </Stop>

      <Stop p={picks[2]} n={3} title="Bodmin and its railway" deck="Where a prince built you a drinking bowl" caption="The dogs’ drinking trough in Bodmin, given by Prince Chula."
        know={[['You', '£2.50 on the train'], ['Manners', 'Short lead. Paws on the floor, not on the seat, not even on a blanket'], ['Not allowed', 'Christmas trains, murder mysteries, and near the bar'], ['Water', 'On the platform at Bodmin General'], ['Also', 'The trough is by the Priory car park']]}>
        <p>The steam trains call it “paws-on-the-floor travel”. You’ll get smuts on your nose and a great many smells going past at a very satisfactory speed.</p>
        <p>But go and see the trough. Prince Chula of Siam lived near here, and was so fond of his dogs that when they died he put up drinking places in their memory for the use of everybody else’s. There’s one in Cambridge, for Tony, “a dog who gave him friendship and happiness”. This one’s granite, and dates from the 1940s. As far as we know it’s the only royal monument in Cornwall you’re encouraged to lick.</p>
      </Stop>

      <Stop p={picks[3]} n={4} layout="plain" title="Pencarrow" deck="Old sock flavour"
        know={[['You', 'Off the lead in the grounds, away from the house and café'], ['On the lead', 'Near the house. There are chickens. And peacocks'], ['Not allowed', 'The house and the shop'], ['Snacks', '“old sock flavour is very popular!”'], ['Check', 'Opening dates, before you go']]}>
        <p>A big old house outside Bodmin with woods all round it, where you’re let off to run about. The café’s ice cream for dogs comes in old sock. We don’t know who tested it. We think it was you.</p>
        <p>You can’t go in the shop, and they’ve been honest about why. The word they use is “pee-mails”. Somebody before you left a message, and somebody after him replied.</p>
      </Stop>

      <Stop p={picks[4]} n={5} title="PK Porthcurno" deck="A museum. Indoors. With you in it" caption="The museum at Porthcurno."
        know={[['You', 'In the museum and the café, all year'], ['Not allowed', 'The wartime tunnels'], ['Pair it with', <Link key="b" href="/beaches/porthcurno/">Porthcurno beach</Link>], ['The beach', 'Not 10 to 6 in July and August'], ['Check', 'It opens only a few days a week in winter']]}>
        <p>Nearly every museum in the county leaves you outside looking noble. This one, about the undersea telegraph cables that came ashore here, will have you in. It’s about messages sent over huge distances that only the right person could read. You’ve been doing that against lamp-posts for years.</p>
        <p>The beach just below is one of the loveliest in Cornwall. Have it to yourselves at seven in the evening.</p>
      </Stop>

      <Stop p={picks[5]} n={6} layout="plain" title="The Cornish Seal Sanctuary" deck="They look like you, but they’ve been in the bath"
        know={[['You', 'Welcome, on a lead'], ['Not allowed', 'The seal hospital'], ['Compare', 'Camel Creek and the Screech Owl Sanctuary can’t have you: zoo licence'], ['Wild ones', <Link key="s" href="/guides/where-to-see-seals/">Where to see seals</Link>]]}>
        <p>You’d expect a place full of animals to say no, and two of the others do. The seal sanctuary at Gweek says yes. You’ll be looked at by something with your eyes, your whiskers and your views on fish, and no legs at all to speak of.</p>
        <p>Be nice. They’re not well. That’s why they’re there.</p>
      </Stop>

      <Stop p={picks[6]} n={7} layout="flip" title="Cardinham Woods" deck="Get as dirty as you like" caption="One of the tracks at Cardinham."
        know={[['You', 'Free. The car isn’t'], ['Hours', 'Trails from 6am to 9pm'], ['The wash', 'Every day, by card'], ['Bins', 'For you. The humans take their litter home'], ['Watch for', 'Bicycles, coming downhill']]}>
        <p>A deep green wood with a river along the bottom of it. There’s mud. There’s better mud further on. And here, in what we consider the most civilised piece of public works in Cornwall, there’s a machine that washes dogs and takes cards.</p>
        <p>You won’t like that bit. They’ll like it very much.</p>
      </Stop>

      <Stop p={picks[7]} n={8} layout="plain" title="Mount Edgcumbe" deck="Where the best-loved ones are"
        know={[['You', 'Free. On a lead: the Council’s 2026 order says all year'], ['Getting there', 'The Cremyll ferry from Plymouth: “Well behaved dogs sail for FREE!”'], ['Look for', 'The pets’ graves, in the fern dell'], ['Hours', 'The park’s open every day']]}>
        <p>This was somebody’s great estate, and now it’s everybody’s, eight hundred acres and more of it hanging over Plymouth Sound. You arrive by boat, at the front of it, with your ears blowing back.</p>
        <p>In a dell among the tree ferns are some small headstones. The family buried their pets there. The park’s own description is that it “now houses some of their faithful friends”. Take a moment. Then find a stick.</p>
      </Stop>

      <Stop p={picks[8]} n={9} title="Sennen Cove" deck="The beach that banned a lifeguard" caption="Sennen, and someone being walked."
        know={[['You', 'Not 10 to 6, 15 May to 30 September'], ['Otherwise', 'A mile of it'], ['Then', <Link key="l" href="/things-to-do/lands-end/">Walk to Land’s End</Link>]]}>
        <p>Bilbo was a Newfoundland. He weighed fourteen stone, wore a yellow jacket and worked here with his human, Steve Jamieson, who was the lifeguard. Dogs weren’t allowed on the sand. Bilbo had thought of that. He sat on the quad bike.</p>
        <p>Then the RNLI took over the beach. No passengers on the quad bikes, they said, and he was grounded. Fifteen hundred people signed a petition, he was officially classed as a working dog, and he went back to work.</p>
        <p>He died in May 2015. “My lovely boy slipped his moorings yesterday afternoon,” Steve wrote, “and sailed off without me.”</p>
        <p>It’s still ten till six. He’d want you to go in the evening.</p>
      </Stop>

      <Quote by={<>Parson Hawker of Morwenstow, when asked to put his dog out of church</>}>“Turn the dog out of the ark!”</Quote>

      <Prose title="Dogs of Cornwall you should know about">
        <p><strong>The one in church.</strong> R. S. Hawker, vicar of Morwenstow, let his dog sit by the altar during the service. Someone thought it should leave. The ark, he told them, had room for clean and unclean. The man who wrote this down was fond of a story, so put a pinch of salt on it. His cats came as well. One was excommunicated, for catching a mouse on a Sunday.</p>
        <p><strong>The king.</strong> In 1969, near St Agnes, a small religious group buried a Samoyed they called their King Dog, in a white and gold coffin, with robes and a chalice and a white rose. It was on <em>News at Ten</em>. The gravedigger was asked not to look, and looked. “The best pay day I ever had,” he said.</p>
        <p><strong>The one who walked home.</strong> In November 1807 a ship called the <em>Charles</em> was lost off Portreath. The first that anyone in St Ives knew of it was when her dog came trotting back along the road, alone. She was, says the historian who found the story, “the sole survivor and the sole witness”.</p>
        <p><strong>The ones to avoid.</strong> Dando was a priest at St Germans who went hunting on Sundays. One day a dark gentleman on a dark horse joined in, and helped himself to the game, and then to Dando, and the whole lot of them, horse, hounds and all, went into the river in a sheet of flame. Early on Sunday mornings, it’s said, you can still hear the pack. In the church there’s an old carved seat with a huntsman and his dogs on it. If you hear anything, don’t join in.</p>
      </Prose>

      <Notebook title="For the human">
        <p>Put the dog down for a minute. This part’s for you.</p>
        <ArticleTable caption="What the big attractions say about dogs, in their own small print." head={['Place', 'Dogs?', 'Where they can’t go']} rows={[
          [A('eden-project', 'Eden Project'), 'Yes, free, on a lead', 'The Biomes and play areas. Take turns'],
          [A('the-lost-gardens-of-heligan', 'Heligan'), 'Yes, on a lead, all year', 'No shaded parking'],
          [A('tintagel-castle', 'Tintagel Castle'), 'Yes, everywhere, on a lead', 'Mind the edges'],
          [A('st-michaels-mount', 'St Michael’s Mount'), 'Harbour and village only', 'Castle and garden. Not at all 26–29 March or 2 May–12 September 2027'],
          [A('national-trust-lanhydrock-house-and-garden', 'Lanhydrock'), 'Gardens, park and cafés', 'The house, shop and Herbaceous Circle'],
          [A('national-trust-trelissick-garden', 'Trelissick'), 'Most of the garden, on a short lead', 'The house, the main lawns, and over the bridge'],
          [A('national-trust-cotehele', 'Cotehele'), 'Off the lead on estate paths', 'The house, mill and orchards'],
          [A('glendurgan', 'Glendurgan'), 'Garden, on a short lead', 'The maze, which is a pity'],
          [A('national-trust-trengwainton-garden', 'Trengwainton'), 'Garden and shop, on a short lead', 'Inside the café'],
          [A('geevor-tin-mine-museum', 'Geevor'), 'All over the site', 'Underground'],
          [A('launceston-steam-railway', 'Launceston Steam Railway'), 'Site and train', 'The café. There’s cover outside'],
          [A('helston-railway', 'Helston Railway'), 'Everywhere, train included', '–'],
          [A('tremenheere-sculpture-gardens', 'Tremenheere'), 'Gardens and outside tables', 'Indoors'],
          [A('trewithen', 'Trewithen'), 'Gardens and Tea Shed', '–'],
          [A('the-minack-theatre', 'The Minack'), 'Daytime visits, limited places: ring first', 'Performances'],
          [A('bodmin-jail-museum', 'Bodmin Jail'), 'Courtyard, café and shop', 'The jail. Whoever waits gets a free drink'],
          [A('national-maritime-museum-cornwall', 'Maritime Museum'), 'Gift shop', 'Everything else'],
          [A('carnglaze-caverns', 'Carnglaze Caverns'), 'Outside', 'The caverns'],
          [A('camel-creek-family-adventure-park', 'Camel Creek'), 'No', 'Zoo licence'],
          [A('screech-owl-sanctuary-and-animal-park', 'Screech Owl Sanctuary'), 'No', 'Zoo licence'],
        ]} />
        <p>Assistance dogs have wider rights than this. Ask the place.</p>

        <h3>Lunch</h3>
        <p>Say when you book. The {F('polgooth-inn', 'Polgooth Inn')} near St Austell has blankets, toys and a dog menu. The {F('the-castle-inn', 'Castle Inn')} in St Ives promises “dog biscuits, water and plenty of love”. {F('roskillys', 'Roskilly’s')} on the Lizard is an ice-cream farm where dogs on leads can go everywhere, the restaurant included. For a proper dinner, {F('the-seafood-restaurant', 'The Seafood Restaurant')} in Padstow keeps two dog-friendly tables in the conservatory. And the {F('admiral-benbow', 'Admiral Benbow')} in Penzance has the best house rule: “All we ever ask is that all dogs keep a human on a lead at all times.” There are more on our <Link href="/food-and-drink/dog-friendly/">dog-friendly food page</Link>.</p>

        <h3>Boats and trains</h3>
        <p>Two dogs each go free on Great Western trains, but not in the dining car. The St Mawes, Flushing and Padstow to Rock ferries all say yes. For buses, we couldn’t find Transport for Cornwall’s rule on pet dogs, so ring them first on 0808 196 2632.</p>

        <Callout tone="warn" title="The serious bit">
          <p><strong>Cliffs.</strong> The edges are loose and full of rabbits. Use a lead. Old mine shafts near the path aren’t all capped.</p>
          <p><strong>Cows.</strong> If they come at you, let go of the lead and get clear separately.</p>
          <p><strong>White waxy lumps on the beach</strong> may be palm oil. Dogs have been very ill after eating it. Ring a vet.</p>
          <p><strong>Still water with scum or paint-like streaks</strong> may be blue-green algae, which can kill. Don’t let them drink or swim.</p>
          <p><strong>Hot cars.</strong> At 22°C outside, a car can reach 47°C within an hour, sea breeze or not. If you see a dog in trouble, ring 999.</p>
          <p><strong>Moorland.</strong> On open access land, a lead of no more than two metres from 1 March to 31 July.</p>
        </Callout>

        <ArticleTable caption="Vets who say on their own sites that they cover nights or emergencies. Always ring first." head={['Where', 'Who', 'Ring']} rows={vets.map(([w, n, t, u]) => [w, <a key="u" href={u}>{n}</a>, <a key="t" href={`tel:${t.replace(/ /g, '')}`}>{t}</a>])} />
        <p>We couldn’t confirm one for Looe, Liskeard or Saltash. If you’re staying that side, ask your host for a number on the first night. To report a lost dog, ring the Council on <a href="tel:03001234212">0300 1234 212</a>.</p>

        <Note title="A field of your own"><p>If yours can’t be trusted off the lead, hire a fenced field by the half-hour. RSPCA Cornwall has one at St Columb for £5, and the money goes to the animals. There’s one at Wadebridge by the Camel Trail, from £6. At Presingoll Farm, St Agnes, the booking for a dog on its own is called a Lone Wolf.</p></Note>

        <h3>How we chose</h3>
        <p>We looked for places that do something for a dog instead of putting up with one, and that say so in writing. We read each one’s own rules rather than other people’s lists. We haven’t taken a dog to all nine, and if yours has notes, <Link href="/corrections/">send them in</Link>. For a full seven days, see <Link href="/weeks/with-a-dog/">a week with a dog</Link>. For sand, see <Link href="/beaches/dog-friendly/">dog-friendly beaches</Link>.</p>
      </Notebook>
    </Feature>
  );
}
