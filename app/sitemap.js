import { ARTICLES, ARTICLE_DATE } from '../data/articles';
import { beaches, towns, regions, attractions } from '../lib/data';
import { TTD_ROUNDUPS, ttdRoundupPath, townTtdPairs, townTtdPath } from '../lib/ttd';
import { FOOD_ROUNDUPS, foodRoundupPath, townFoodPairs, townFoodPath } from '../lib/foodRoundups';
import { food } from '../lib/data';
import { ROUNDUPS, roundupPath, townRoundupPairs, townRoundupPath } from '../lib/roundups';
import { PRACTICAL } from '../data/practical';
import { weeks } from '../lib/weeks';
import { walks } from '../lib/walks';
import { months } from '../lib/months';
import { SITE_URL } from '../lib/site';

// Every pre-rendered page, with its data's last-checked date where we have one.
export default function sitemap() {
  const u = (path, lastModified) => ({ url: `${SITE_URL}${path}`, ...(lastModified ? { lastModified } : {}) });
  return [
    u('/'),
    u('/beaches/'),
    u('/towns/'),
    u('/my-week/'),
    ...['/guides/', '/weeks/', '/walks/', '/months/', '/events/', '/where-to-stay/', '/raining/', '/compare/'].map((p) => u(p)),
    ...ARTICLES.map(([s]) => u(`/guides/${s}/`, ARTICLE_DATE)),
    ...PRACTICAL.map(([s]) => u(`/guides/${s}/`)),
    ...weeks.map((w) => u(`/weeks/${w.slug}/`)),
    ...walks.map((w) => u(`/walks/${w.slug}/`)),
    ...months.map((m) => u(`/months/${m.slug}/`)),
    ...['/about/', '/editorial-policy/', '/affiliate-disclosure/', '/corrections/', '/privacy/'].map((p) => u(p)),
    ...regions.map((r) => u(`/regions/${r.slug}/`)),
    ...Object.values(ROUNDUPS).map((r) => u(roundupPath(r))),
    ...townRoundupPairs().map(({ town, roundup }) => u(townRoundupPath(town, roundup))),
    ...towns.map((t) => u(`/towns/${t.slug}/`, t.lastChecked)),
    ...beaches.map((b) => u(`/beaches/${b.slug}/`, b.lastChecked)),
    u('/things-to-do/'),
    ...Object.values(TTD_ROUNDUPS).map((r) => u(ttdRoundupPath(r))),
    ...townTtdPairs().map(({ town, roundup }) => u(townTtdPath(town, roundup))),
    ...attractions.map((a) => u(`/things-to-do/${a.slug}/`, a.lastChecked)),
    u('/food-and-drink/'),
    ...Object.values(FOOD_ROUNDUPS).map((r) => u(foodRoundupPath(r))),
    ...townFoodPairs().map(({ town, roundup }) => u(townFoodPath(town, roundup))),
    ...food.map((v) => u(`/food-and-drink/${v.slug}/`, v.lastChecked)),
  ];
}
