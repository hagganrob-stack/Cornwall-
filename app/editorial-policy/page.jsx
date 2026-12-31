import Link from 'next/link';
import { beaches, towns, has, isLifeguarded } from '../../lib/data';
import InfoPage from '../../components/InfoPage';

export const metadata = { alternates: { canonical: '/editorial-policy/' }, title: 'Editorial policy', description: 'How One Week in Cornwall gathers and checks its facts, including how AI tools are used.' };

export default function EditorialPolicy() {
  const pct = (n) => `${Math.round((n / beaches.length) * 100)}%`;
  const rows = [
    ['Dog rules checked against the Council list', beaches.length],
    ['On the Council dog restriction list', beaches.filter((b) => b.dogs.councilListed).length],
    ['RNLI lifeguards in season', beaches.filter(isLifeguarded).length],
    ['Parking mapped nearby', beaches.filter((b) => has(b.parking)).length],
    ['Toilets mapped nearby', beaches.filter((b) => has(b.toilets)).length],
    ['Café or kiosk mapped nearby', beaches.filter((b) => has(b.cafeNearby)).length],
    ['Surface (sand, shingle…)', beaches.filter((b) => has(b.surface)).length],
    ['Direction it faces', beaches.filter((b) => has(b.facing)).length],
    ['Openly licensed photo', beaches.filter((b) => b.images?.length).length],
  ];
  return (
    <InfoPage title="Editorial policy" lastChecked="2026-12-31">
      <p>We want you to be able to trust every fact on this site, so here is exactly where they come from and how we check them.</p>
      <h2>Where the facts come from</h2>
      <ul>
        <li><strong>Dog restrictions</strong> come from <a href="https://www.cornwall.gov.uk/environment/animal-welfare-and-enforcement/dogs-on-beaches/">Cornwall Council’s Public Spaces Protection Order</a>, including the dates and hours. A beach that isn’t on that list has no Council restriction, but privately owned beaches can set their own rules. Where Visit Cornwall reports a local rule that isn’t on the Council’s list, we show that too.</li>
        <li><strong>Lifeguards</strong> come from RNLI open data on lifeguard units. Patrol dates change every year, so we link to each beach’s RNLI page.</li>
        <li><strong>Beaches, locations, parking, toilets, cafés and surf schools</strong> come from <a href="https://www.openstreetmap.org/">OpenStreetMap</a> (© OpenStreetMap contributors, ODbL). A beach’s size is the area of its mapped outline; the direction it faces is calculated from the mapped coastline.</li>
        <li><strong>Things to do</strong> are found through Google Maps listings (collected with SerpApi), which give us each place’s categories, opening hours, address and website. We only include places with a meaningful number of Google reviews, and we don’t use Google’s review text, descriptions or photos. Whether a place is indoors, outdoors or aimed at families is worked out from its Google Maps categories, and each page says so. Free or paid entry comes from the attraction’s own website, and we quote the words it uses; if the website doesn’t say clearly, we put “not stated”.</li>
        <li><strong>Pubs, cafés and restaurants</strong> are found the same way, through Google Maps listings, which give us each venue’s type, address, opening hours and website. We show each venue’s Google rating and number of reviews, with the date we checked them and a link to the listing. Facilities such as dogs welcome, children’s menus, vegan, vegetarian or gluten-free options, sea views or Sunday roasts are only marked when the venue’s own website says so, and we quote the words it uses. If the website doesn’t mention something, we say so rather than guess. Venues change hands and hours often, so we re-check them regularly.</li>
        <li><strong>Sun, sunset and wind shelter</strong> are calculated, not observed. We compare the direction a beach faces with the sun’s position for the date and time, and count it as facing the sun when the two are within 60 degrees. A beach counts as sheltered when the wind blows from the land behind it. Neither knows about cliffs, headlands or today’s weather.</li>
        <li><strong>Tide times</strong> are our own predictions, worked out from the published tidal constants for Newlyn, Port Isaac, Ilfracombe and Devonport (TICON-4, CC BY 4.0) and blended for the beaches in between. Wind and air pressure move the real sea, so never rely on them for safety. Use the UK Hydrographic Office’s EasyTide for official times.</li>
        <li><strong>Weather forecasts</strong>, where shown, are data from <a href="https://www.met.no/en">MET Norway</a> (CC BY 4.0). Climate averages are worked out from the Met Office’s station at Camborne.</li>
        <li><strong>Drive times</strong> are estimates over mapped roads without traffic. Expect longer on summer Saturdays.</li>
        <li><strong>Walks</strong> follow the coast path as mapped in OpenStreetMap, with heights from Ordnance Survey’s Terrain 50 (contains OS data © Crown copyright and database right). The easier, moderate and strenuous labels are ours.</li>
        <li><strong>Places to stay</strong> are listed from OpenStreetMap. A listing isn’t a recommendation, and nobody can pay to be included.</li>
        <li><strong>Menu prices</strong> are read from the venue’s own online menu on the date shown. We give the middle half of the prices we found.</li>
        <li><strong>Ready-made weeks</strong> are plans built from the facts in our listings. They aren’t diaries of trips we’ve taken, and they say so.</li>
        <li><strong>Weeks drafted by the planner</strong> are picked by fixed rules, explained on the <Link href="/my-week/">My week</Link> page. Nobody can pay to be included.</li>
        <li><strong>The illustrated maps</strong> use the Office for National Statistics’ coastline (Open Government Licence v3.0).</li>
        <li><strong>Photos</strong> come from <a href="https://www.geograph.org.uk/">Geograph</a> and <a href="https://commons.wikimedia.org/">Wikimedia Commons</a> under open licences. The large header photos on our main pages are stock images from <a href="https://unsplash.com/license">Unsplash</a>, there to set the scene rather than to show a particular place. Every photo is credited, and we never use Google photos.</li>
      </ul>
      <h2>Our rules</h2>
      <ul>
        <li>We only state a fact when a source confirms it. Otherwise the page says “not stated”.</li>
        <li>We only use “best” when the page explains how we chose, for example “best places to surf, by level”. The reasons have to be things you can check, such as distance, climb, shelter or lifeguards. We don’t call places “hidden”, and nobody can pay to be picked.</li>
        <li>First-hand opinions and stories only appear where we have actually visited, marked with a “We’ve been” badge.</li>
        <li>Every page shows when it was last checked and lists its sources.</li>
      </ul>
      <h2>How we use AI</h2>
      <p>
        We use AI tools to help collect data from the sources above, match them up (for example, linking a Council dog rule to the right beach), and draft the short factual descriptions from those facts. The “who it suits”, “how long to allow” and “best time to go” notes are worked out automatically from the facts on each page and say so. AI also helps write the longer guides. Each one says whether Rob has checked it yet, and AI is never used to invent visits, opinions or reviews.
      </p>
      <h2 id="guides">How we write our guides</h2>
      <p>
        For every town, most beaches and the bigger attractions we write a fuller guide: what the place is, what to expect and practical things to know. We read the place’s own website and other public sources such as Wikipedia, then write it in our own words with AI assistance. Every practical point links to the page it came from, and a script checks each guide against its sources so no passage is copied. Where the research shows that one of our automatic facts was wrong, for example a garden that is mostly under cover, the guide corrects it and cites the source.
      </p>
      <p>Guides say when they were written and whether Rob has checked them in person. Prices and opening times change, so always check the official website before you travel.</p>
      <h2>What we cover today</h2>
      <p>{beaches.length} beaches and {towns.length} towns and villages. Share of beaches with each fact:</p>
      <div className="mb-6 max-w-xl overflow-hidden rounded-2xl ring-1 ring-atlantic-950/10">
        <table className="w-full text-left text-[15px]">
          <tbody className="divide-y divide-atlantic-950/10">
            {rows.map(([k, n]) => (
              <tr key={k}><th scope="row" className="px-4 py-2.5 font-medium">{k}</th><td className="px-4 py-2.5 text-right tabular-nums">{n} ({pct(n)})</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <h2>Corrections</h2>
      <p>If something is wrong or out of date, please <Link href="/corrections/">let us know</Link>. We fix errors quickly and update the “last checked” date.</p>
    </InfoPage>
  );
}
