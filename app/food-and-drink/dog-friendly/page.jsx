import Link from 'next/link';
import { FOOD_ROUNDUPS, foodRoundupItems } from '../../../lib/foodRoundups';
import Roundup from '../../../components/Roundup';

const r = FOOD_ROUNDUPS['dog-friendly'];
const path = '/food-and-drink/dog-friendly/';
export const metadata = { alternates: { canonical: path }, title: r.title, description: `${foodRoundupItems(r).length} places. ${r.intro}`.slice(0, 300) };

export default function Page() {
  return (
    <Roundup
      kind="food"
      title={r.title}
      path={path}
      intro={r.intro}
      criteria={r.criteria}
      more={<p className="mt-14 max-w-[60ch] text-[18px]">Planning more than lunch? Our <Link href="/guides/dog-friendly-days-out/">guide to dog-friendly days out</Link> has the rules for twenty attractions, a beach clock and the emergency vets.</p>}
      crumbs={[['Home', '/'], ['Food and drink', '/food-and-drink/'], [r.label]]}
      items={foodRoundupItems(r).map((b) => ({ b })).sort((a, b) => a.b.name.localeCompare(b.b.name))}
      sources={[{ label: 'Google Maps listings (via SerpApi)', url: 'https://www.google.com/maps' }, { label: 'Each venue’s own website (quoted on its page)', url: '/editorial-policy/' }]}
    />
  );
}
