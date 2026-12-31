import Link from 'next/link';
import Feature, { Stop, Prose, Quote, Note, Notebook } from '../../../components/Feature';
import { ArticleTable } from '../../../components/ArticlePage';
import NameMap from '../../../components/NameMap';
import MEANINGS from '../../../data/place-names.json';
import { townPick, townPhoto, photo } from '../../../lib/articles';
import { coverOf } from '../../../lib/features';
import { imgSrc, townBySlug } from '../../../lib/data';

const SLUG = 'cornish-place-names';
const hero = coverOf(SLUG);
export const metadata = { title: 'Cornish place names and what they mean', description: 'What tre, pol and pen mean in Cornwall, with a map of 3,000 places, the meanings of 80 towns and villages, and the stories behind Mousehole and Marazion.', alternates: { canonical: '/guides/cornish-place-names/' }, openGraph: { images: [imgSrc(hero)] } };

const picks = [
  townPick('marazion', { img: townPhoto('marazion', 0) }), townPick('mousehole'), townPick('polruan', { img: townPhoto('polruan', 0) }),
  townPick('port-isaac', { img: townPhoto('port-isaac', 2) }), townPick('the-lizard', { img: townPhoto('the-lizard', 1) }),
  { name: 'Come-to-Good', lat: 50.2227, lng: -5.068, img: photo('come-to-good') }, { name: 'Indian Queens', lat: 50.3929, lng: -4.9315, img: photo('indian-queens') },
  townPick('gorran-haven'), townPick('lostwithiel', { img: townPhoto('lostwithiel', 0) }), { name: 'Praze-an-Beeble', lat: 50.172, lng: -5.312 },
];

const WORDS = [
  { k: 'tre', label: 'Tre', start: 'tre', count: 'places start with Tre:', means: 'a farm', line: 'The commonest word on the map. A farmstead first, and then whatever grew up round it. Trevone is the farm on the river.' },
  { k: 'pol', label: 'Pol', start: 'pol', count: 'places start with Pol:', means: 'a pool', line: 'Polzeath is the dry pool, which sounds like a complaint. But watch out for Polperro and Polruan. They’re coves in disguise.' },
  { k: 'pen', label: 'Pen', start: 'pen', count: 'places start with Pen:', means: 'a head, an end, a top', line: 'By the sea it’s a headland, and inland it’s the end of a hill. Penzance is the holy headland.' },
  { k: 'porth', label: 'Porth', start: 'port', count: 'places start with Porth or Port:', means: 'a cove, a harbour', line: 'Watch them cling to the edge. Portscatho is the cove of boats, and Par is simply a cove, worn down to three letters.' },
  { k: 'lan', label: 'Lan', start: 'lan', count: 'places start with Lan:', means: 'an enclosure, usually a holy one', line: 'Where you see a Lan there was probably a church, or somebody holy with a wall round them. A few of these are only English lanes.' },
  { k: 'ros', label: 'Ros', start: 'ros', count: 'places start with Ros:', means: 'a spur of land', line: 'Nothing to do with roses, in the Roseland or anywhere else. Though they’ve been happy to plant them.' },
  { k: 'bos', label: 'Bos, Bod', start: 'bos|bod', not: '^boscastle', count: 'places start with Bos or Bod:', means: 'a dwelling', line: 'Bod is the older spelling and Bos the newer. Not Boscastle, though: that was the castle of a Norman family called Bottereaux.' },
  { k: 'chy', label: 'Chy', start: 'chy', count: 'places start with Chy:', means: 'a house', line: 'Look how far west they are. Chynoweth is the new house. It isn’t any more.' },
  { k: 'nan', label: 'Nan', start: 'nan', count: 'places start with Nan:', means: 'a valley', line: 'Full spelling nans. It hides inside Lamorna and Trenance as well.' },
  { k: 'saint', label: 'Saint', start: 'st |saint ', count: 'places start with St:', means: 'a saint', line: 'Most are ones you won’t have met at school. St Ives is Ia, who was a woman. St Dennis isn’t a saint at all, but the Cornish for a hill fort.' },
  { k: 'eng', label: '-ton, -cott, -worthy', end: 'ton|cott|worthy|ham|stow|bury', count: 'places have an English ending', means: 'and look where they are', line: 'They crowd into the top right-hand corner, against Devon. English got there first and stayed.' },
];

const known = Object.fromEntries(Object.values(MEANINGS).map((m) => [m.dot, { kw: m.cornish, text: `${m.means}.` }]));
const AZ = Object.entries(MEANINGS).map(([slug, m]) => [townBySlug(slug).name, slug, m]).sort((a, b) => a[0].replace('The ', '').localeCompare(b[0].replace('The ', '')));
const kw = (s) => <span lang="kw">{s}</span>;

export default function Page() {
  return (
    <Feature slug={SLUG} title="Cornish place names: how to read the map" image={hero} picks={picks} mapTitle="Ten names with a story"
      deck="Learn six short words, and the road signs start talking."
      lede={<>
        <p>A little way past Launceston the road signs change language. Tregadillett. Trewint. Nobody warns you. The children in the back start reading them out in the voice they use for spells, and somebody asks if you’ve taken a wrong turn into Wales.</p>
        <p>You haven’t. This is Cornish, and it’s much less mysterious than it sounds. Most of it was farmers being practical. Farm on the river. Dry pool. Cove of boats. They weren’t naming places for the postcard. They were giving directions, and they’ve been left up for about a thousand years.</p>
        <p>So here’s how to read them. It’ll take you about ten minutes, and it’ll last you every wet car journey for the rest of the week.</p>
      </>}
      quick={<>
        <p><strong>Tre</strong> is a farm. <strong>Pol</strong> is a pool. <strong>Pen</strong> is a headland, or the end of something.</p>
        <p><strong>Porth</strong> is a cove, <strong>Lan</strong> is a holy enclosure, and <strong>Ros</strong> is a spur of land. By our count those six start more than a quarter of the names in Cornwall.</p>
        <p><strong>To say them:</strong> lean on the second bit. Tre-<em>vone</em>, Pol-<em>zeath</em>, Pen-<em>zance</em>.</p>
        <p><strong>Somewhere particular?</strong> <a href="#name-map">Look it up on the map</a>, or see <a href="#a-to-z">eighty towns and villages, A to Z</a>.</p>
      </>}
      sources={[
        { label: 'Akademi Kernewek: place names of Cornwall', url: 'https://akademikernewek.cornishdictionary.org.uk/place-names' },
        { label: 'Wikidata (CC0): the places on the map and their Cornish names', url: 'https://www.wikidata.org/' },
        { label: 'Richard Carew, The Survey of Cornwall, 1602', url: 'https://www.gutenberg.org/cache/epub/9878/pg9878.txt' },
        { label: 'Wikipedia: Tre, Pol and Pen', url: 'https://en.wikipedia.org/wiki/Tre,_Pol_and_Pen' },
        { label: 'Open Rivers: a fluid border, the River Tamar', url: 'https://openrivers.lib.umn.edu/article/a-fluid-border-the-river-tamar/' },
        { label: 'Bernard Deacon: where was Middle Cornish spoken?', url: 'https://bernarddeacon.com/recent-articles-on-cornwall/where-was-middle-cornish-spoken/' },
        { label: 'Wikipedia: Marazion', url: 'https://en.wikipedia.org/wiki/Marazion' },
        { label: 'Jewish Historical Society of England: the Jews of Cornwall in local tradition', url: 'https://www.jhse.org/pre-2015articles/miscellanies%3A-the-jews-of-cornwall-in-local-tradition' },
        { label: 'Wikipedia: Mousehole', url: 'https://en.wikipedia.org/wiki/Mousehole' },
        { label: 'Wikipedia: The Lizard', url: 'https://en.wikipedia.org/wiki/The_Lizard' },
        { label: 'Wikipedia: Come-to-Good', url: 'https://en.wikipedia.org/wiki/Come-to-Good' },
        { label: 'Wikipedia: Indian Queens', url: 'https://en.wikipedia.org/wiki/Indian_Queens' },
        { label: 'Wikipedia: Praze-an-Beeble', url: 'https://en.wikipedia.org/wiki/Praze-an-Beeble' },
        { label: 'Wikipedia: Prayer Book Rebellion', url: 'https://en.wikipedia.org/wiki/Prayer_Book_Rebellion' },
        { label: 'Wikipedia: Dolly Pentreath', url: 'https://en.wikipedia.org/wiki/Dolly_Pentreath' },
        { label: 'Wikipedia: Cornish language', url: 'https://en.wikipedia.org/wiki/Cornish_language' },
        { label: 'Cornish Times: census figures', url: 'https://www.cornish-times.co.uk/news/more-people-identifying-as-cornish-580588' },
        { label: 'Cornwall Council: street nameplates', url: 'https://www.cornwall.gov.uk/planning-and-building-control/property-and-street-naming-and-numbering/street-nameplates/' },
        { label: 'Nation.Cymru: Kernewek on road signs', url: 'https://nation.cymru/news/council-looks-to-add-kernewek-to-cornwalls-road-signs/' },
        { label: 'Wikipedia: Emmet (Cornish)', url: 'https://en.wikipedia.org/wiki/Emmet_(Cornish)' },
        { label: 'Cornish Times: tourists pranked by fake beach website', url: 'https://www.cornish-times.co.uk/news/tourists-pranked-by-fake-beach-website-551969' },
      ]}
      note="Meanings follow Akademi Kernewek, the official body for the Cornish language, unless we say otherwise.">

      <Prose title="The rhyme, and the mistake in it">
        <p>In 1602 a squire called Richard Carew wrote a book about Cornwall, and in it he set down a saying about people’s surnames: “By Tre, Pol, and Pen, You shall know the Cornishmen.” People still say it.</p>
        <p>He also explained it. Tre was a town, Pen was a head and Pol, he wrote, was a top. It isn’t. It’s a pool. So the man who gave us the rhyme got one in three of it wrong, and we take some comfort from that.</p>
      </Prose>

      <section id="name-map" className="mt-20 scroll-mt-20 sm:mt-28">
        <h2 className="text-[2.2rem] sm:text-[2.8rem]">Press a word, and watch Cornwall light up</h2>
        <p className="mt-4 mb-8 max-w-[60ch] text-[18px] leading-relaxed">Every speck is a named place: villages, farms, a few that are mostly a gate. There are just over three thousand.</p>
        <NameMap words={WORDS} known={known} />
        <p className="mt-4 max-w-[75ch] text-[14px] text-atlantic-950/70">Places and Cornish names from <a href="https://www.wikidata.org/">Wikidata</a> (CC0), meanings from Akademi Kernewek. The map goes by spelling alone, so a few impostors get in.</p>
      </section>

      <Prose title="The line you can’t see">
        <p>Press that last button and you’ve found an old frontier. The county boundary is the Tamar, but the language kept a different one. Up in the north-east, between the Tamar, the Ottery and the sea at Bude, it’s all <em>-stow</em> and <em>-cott</em> and <em>-worthy</em>, as English as a wet Tuesday. In the far west nearly every name is Cornish.</p>
        <p>Cornish seems to have gone from the east of the county by about 1300. It then spent nearly five hundred years backing slowly towards Land’s End.</p>
      </Prose>

      <Stop p={picks[0]} n={1} title="Marazion" deck="It’s Thursday" caption="The middle of Marazion, with directions."
        know={[['Cornish', kw('Marghasyow')], ['Means', 'Thursday market'], ['Say', 'marra-ZYE-un'], ['It isn’t', 'Anything to do with Zion']]}>
        <p>For years people looked at Marazion, and at its old spelling Marketjew, and decided there must have been a colony of Jewish merchants here in the Middle Ages. You’ll still be told it. It’s a good story, and when a historian went looking, “only a single Cornish Jew is on record throughout the entire Middle Ages”.</p>
        <p>It was the shopping. There was a <em>marghas</em>, a market. One name meant the little market and another meant the Thursday one, and between them they were mumbled into Marazion.</p>
      </Stop>

      <Stop p={picks[1]} n={2} layout="plain" title="Mousehole" deck="It means mouse hole"
        know={[['Cornish', kw('Porthenys')], ['Means', 'Mouse’s hole. Or, in Cornish, island cove'], ['Say', 'MOW-zul, to rhyme with how'], ['First seen', '1242']]}>
        <p>You’d expect this one to be a trick. Surely it’s some lovely old Cornish word that the English misheard. But in 1242 a clerk wrote it down in Latin, and what he wrote was <em lang="la">Pertusum Muris</em>. The hole of a mouse.</p>
        <p>The Cornish name is quite different. It means island cove, and in 1309 it’s described as being <em>next to</em> Mousehole, so there may have been two places once. Nobody has settled what the hole was. Some say a cave. Perhaps it was a very large mouse.</p>
      </Stop>

      <Stop p={picks[2]} n={3} title="Polruan and Polperro" deck="Two impostors" caption="Polruan, which is not a pool." more={['/towns/polruan/', 'More about Polruan']}
        know={[['Cornish', <span key="k" lang="kw">Porthruwon, Porthpyra</span>], ['Means', 'Ruan’s cove, Pyra’s cove'], ['First seen', 'Porruwan, early 1200s. Portpira, 1303'], ['Argued over', 'Whether Pyra was a person or a stream']]}>
        <p>You’ve learned that Pol is a pool, and you’re feeling pleased with yourself. So here are the two best-known Pols on the south coast, and neither of them is one.</p>
        <p>Both started out as <em>porth</em>, a cove, and went soft round the edges with use. You can’t tell by looking. You have to go back to the oldest spelling anybody wrote down, which is what the people who do this properly spend their lives on.</p>
      </Stop>

      <Stop p={picks[3]} n={4} layout="flip" title="Port Isaac" deck="There’s no Isaac" caption="Corn port, with van."
        know={[['Cornish', kw('Porthysek')], ['Means', 'Corn port'], ['First seen', 'Portusek, 1338'], ['Better known as', <Link key="d" href="/guides/doc-martin-locations/">Somewhere off the television</Link>]]}>
        <p><em>Ysek</em> is a word for corny, in the sense of having corn. So it’s the port the corn went out of, and Isaac is only what an English ear made of it.</p>
        <p>This happens a lot. English speakers couldn’t leave a Cornish word alone if it sounded like somebody they knew. Seaton looks as if it must be sea-town, and it’s the name of the river. And St Dennis was never named after a saint. It’s <em>dinas</em>, a hill fort. The spelling canonised him.</p>
      </Stop>

      <Stop p={picks[4]} n={5} title="The Lizard" deck="No reptiles" caption="The path from the village to the sea."
        know={[['Cornish', kw('Lysardh')], ['Means', 'The court on the height'], ['See also', 'Liskeard and Helston, which were courts too'], ['Pair it with', <Link key="k" href="/beaches/kynance-cove/">Kynance Cove</Link>]]}>
        <p>A <em>lys</em> was a court, the place where a chief did business. This one was high up. That’s all.</p>
        <p>What makes it unfair is the rock. The Lizard is made of a strange, dark, shiny, scaly-looking stone, and the stone is called serpentine. So you’ve a peninsula called Lizard made of something named after a snake, and it is, we’re assured, “purely coincidental”.</p>
      </Stop>

      <Quote by="How Richard Carew, in 1602, wrote down what Cornish speakers told strangers who asked the way">“Meea nauidua cowzasawzneck, I can speake no Saxonage.”</Quote>

      <Prose>
        <p>Carew thought that some of them could speak English perfectly well. They just didn’t care to. There are barmen like that everywhere.</p>
      </Prose>

      <Stop p={picks[5]} n={6} title="Come-to-Good" deck="A joke that stuck" caption="The Quaker meeting house at Come-to-Good."
        know={[['Means', 'Probably just what it says'], ['Where', 'In the lanes south of Truro'], ['First seen', 'Late 1600s'], ['Tone', 'Sarcastic']]}>
        <p>There’s a respectable theory that this is worn-down Cornish for the coombe by the dwelling in the wood. It has the ring of truth, and it’s gone out of favour.</p>
        <p>Oliver Padel, the scholar all the others quote, couldn’t find a trace of it before the late 1600s. By then the Quakers had begun meeting here. He thinks it was much more likely a dig at them, by somebody watching all that virtue go by. The meeting house is still there, under its thatch. Nobody remembers the neighbours.</p>
      </Stop>

      <Stop p={picks[6]} n={7} layout="flip" title="Indian Queens" deck="It was the pub" caption="St Francis Road, Indian Queens."
        know={[['Cornish', kw('Myghternes Eyndek')], ['Means', 'A pub sign'], ['First seen', '1787'], ['You’ll pass it', 'Off the A30, in the middle']]}>
        <p>They’ll tell you that Pocahontas slept here. There’s even a Pocahontas Crescent. There’s also a rival tale about a Portuguese princess who stopped for the night and was taken for an Indian one. There’s hardly any evidence for either.</p>
        <p>What there is, is an inn. In 1780 it was called the Queen’s Head. By 1787 it was the Indian Queens. We’d say that somebody had the sign repainted. Then the village grew up round it, and now a whole village lives inside the name of a pub.</p>
      </Stop>

      <Stop p={picks[7]} n={8} layout="plain" title="Gorran Haven" deck="Formerly Port East, formerly not"
        know={[['Cornish', kw('Porthust')], ['Means', 'St Just’s cove'], ['First seen', 'Porthjust, 1374'], ['By 1759', '“Port East alias Goran Haven”']]}>
        <p>It began as Porthjust, the cove of St Just. Then people stopped hearing the saint. They heard <em>east</em>, and began to write that instead, and so it went on the record as Port East.</p>
        <p>You do wonder how many people went looking for Port West.</p>
      </Stop>

      <Stop p={picks[8]} n={9} title="Lostwithiel" deck="The tail of the wood" caption="Lostfest, at the tail of the wood."
        know={[['Cornish', kw('Lostwydhyel')], ['Means', 'Tail of the woodland'], ['The tail', 'The wooded valley running down to Fowey'], ['It isn’t', 'Lost']]}>
        <p><em>Lost</em> is a tail. Stand here and look downstream, and there it goes, a long green tail of trees following the river towards Fowey. Whoever named it had plainly looked at it first.</p>
        <p>That’s what we like best about these. Learn what a name means and you’re standing where somebody stood hundreds of years ago, looking at the same thing, and agreeing with them.</p>
      </Stop>

      <Stop p={picks[9]} n={10} layout="plain" title="Praze-an-Beeble" deck="Yes, really"
        know={[['Means', 'Meadow of the pipe'], ['First seen', '1697'], ['See', 'The pipe, in the well opposite the medical centre'], ['Children', 'Will want to live here']]}>
        <p>It’s a perfectly sober name. A <em>pras</em> is a meadow, and this was the one with the water pipe. The pipe’s still there.</p>
        <p>It joins a proud list. Splattenridden is a plot of bracken. Ponsanooth is goose bridge. Morvah, out on the wild coast beyond Zennor, is the sea grave, and we’d leave that one till the children are asleep.</p>
      </Stop>

      <Prose title="How it nearly went quiet">
        <p>In 1549 the government told everybody to pray in English. Cornwall and Devon rose together, and the Cornish sent up their objection in writing: “and so we the Cornyshe men (whereof certen of us understande no Englysh) utterly refuse thys newe Englysh.” The Archbishop replied that they hadn’t understood the Latin either, which was true, and didn’t help. Thousands were killed.</p>
        <p>After that it shrank. The last person to speak it from the cradle is usually said to be Dolly Pentreath of Mousehole, who died in 1777. People have argued about her ever since, because a neighbour remembered her chatting away in Cornish for hours, and you can’t do that alone. They argue about how much she really knew, too, “though everyone agreed she could swear in Cornish”.</p>
        <p>But it wouldn’t lie down. A handbook came out in 1904, people began learning it again, and in 2010 UNESCO agreed to move it from extinct to critically endangered, which must be the best news anyone’s ever had from that list. At the 2021 census 471 people in Cornwall said it was their main language. Nearly six thousand schoolchildren get a taste of it. And every new street nameplate in Cornwall has to carry the Cornish under the English, so there’s more of it to read each year.</p>
      </Prose>

      <Note title="Emmets, and a beach that isn’t there">
        <p>Everyone will tell you that <em>emmet</em>, the local word for a tourist, is Cornish for ant. It isn’t. It’s old English. The Cornish for ants is <em lang="kw">moryon</em>.</p>
        <p>In August 2007 a man from Truro called Jonty Haywood put up road signs to a beach named Porthemmet. There was a website as well. By now you can translate it: tourist cove. There’s no such place. People drove round and round looking for it.</p>
      </Note>

      <Notebook title="The phrasebook">
        <ArticleTable caption="How to say them, so that nobody winces." head={['It’s written', 'It’s said']} rows={[
          ['Mousehole', 'MOW-zul, to rhyme with how'], ['Fowey', 'Foy'], ['Launceston', 'LAHN-stun, or LAN-sun if you’re from there'], ['St Austell', 'OSS-tul or AWS-tul'], ['Rough Tor', 'ROW-ter, to rhyme with now'], ['Marazion', 'marra-ZYE-un'], ['Widemouth', 'WID-muth'],
        ]} />
        <h3>Words to spot from the car</h3>
        <ArticleTable caption="The bits that names are built from. Spellings wander, and the first letter of a word can change after another one." head={['You see', 'It means', 'As in']} rows={[
          ['Tre', 'Farm, settlement', 'Trevone, farm on the river'], ['Pol', 'Pool', 'Polzeath, dry pool'], ['Pen, pedn', 'Head, end, top', 'Penzance, holy headland'], ['Porth, port, par', 'Cove, harbour', 'Porthtowan, cove of the dunes'], ['Lan, la', 'Enclosure, usually holy', 'Lelant, Anta’s church enclosure'], ['Ros, rose', 'Spur, promontory', 'The Roseland'], ['Bos, bod', 'Dwelling', 'Bosigran'], ['Chy', 'House', 'Chynoweth, new house'], ['Car, caer, gear', 'Fort, or enclosed farm', 'Tregear'], ['Carn', 'Crag, pile of rocks', 'Carn Brea'], ['Nan, nans', 'Valley', 'Nancledra'], ['Goon, woon', 'Downs', 'Goonhavern, summer fallow downs'], ['Eglos', 'Church', 'Egloskerry'], ['Venton, fenton', 'Spring, well', 'Ventonleague'], ['Hayle, hel', 'Estuary', 'Hayle, and Helford'], ['Looe, loe', 'Inlet, pool', 'Looe, Portloe'], ['Lis, les, liz', 'Court', 'Liskeard, the Lizard'], ['Din, dennis', 'Fort', 'St Dennis, Pendeen'], ['Wheal', 'A mine', 'Wheal Coates'], ['Zawn', 'A deep cleft in the cliff', 'Zawn Kelly'], ['Towan', 'Dunes', 'Gwithian Towans'], ['Praze', 'Meadow', 'Praze-an-Beeble'], ['Pons', 'Bridge', 'Ponsanooth, goose bridge'], ['Goose, coose, quite', 'A wood', 'Penquite'], ['Dhu', 'Black', 'Poldhu Cove'], ['Glaze', 'Green, blue or grey', 'Carn Glaze'], ['Mear, veor', 'Big', 'Polmear'], ['Vean, bean', 'Little', 'Budock Vean'], ['Noweth', 'New', 'Chynoweth'],
        ]} />
        <Note title="One colour for the lot"><p>Cornish has a single word, <em lang="kw">glas</em>, for green, blue and grey. Stand on a headland in October and look at the sea. You’ll see what they meant.</p></Note>
        <h3 id="a-to-z" className="scroll-mt-24">Eighty towns and villages, A to Z</h3>
        <p>The Cornish name is the official modern one. Sometimes it’s the parent of the English name, and sometimes it’s an older and quite different one.</p>
        <ArticleTable caption="How sure they are matters. Quite a few of the famous explanations are guesses." head={['Place', 'Cornish', 'What it means', 'How sure?']} rows={AZ.map(([name, slug, m]) => [<Link key="n" href={`/towns/${slug}/`}>{name}</Link>, <span key="k" lang="kw">{m.cornish}</span>, m.means, m.sure])} />
        <h3>How we did this</h3>
        <p>The meanings come from the place-name database of Akademi Kernewek, the official body for the language, which gives the old spellings that each one rests on. Where it’s doubtful we say so. The stories and the jokes are from the sources below. We don’t speak Cornish. If you do, and we’ve put our foot in it, <Link href="/corrections/">please tell us</Link>.</p>
        <p>Staying somewhere with a good name? We’ve written about <Link href="/guides/prettiest-villages/">the prettiest villages</Link> and <Link href="/guides/best-towns/">the best towns</Link>.</p>
      </Notebook>
    </Feature>
  );
}
