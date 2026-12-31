import Link from 'next/link';
import { beaches } from '../../../lib/data';
import { ROUNDUPS } from '../../../lib/roundups';
import Roundup from '../../../components/Roundup';
import { CATEGORY_HEROES } from '../../../lib/siteImages';

const r = ROUNDUPS['dog-friendly'];
export const metadata = { alternates: { canonical: '/beaches/dog-friendly/' }, title: r.title, description: `${beaches.filter(r.test).length} Cornish beaches with no Council dog restriction, plus beaches where dogs are welcome outside summer.` };

export default function Page() {
  const byName = (a, b) => a.b.name.localeCompare(b.b.name);
  return (
    <Roundup
      title={r.title}
      path="/beaches/dog-friendly/"
      banner={CATEGORY_HEROES.dogs}
      intro={r.intro}
      criteria={r.criteria}
      more={<p className="mt-14 max-w-[60ch] text-[18px]">Planning more than a beach? Our <Link href="/guides/dog-friendly-days-out/">guide to dog-friendly days out</Link> has the rules for twenty attractions, a beach clock and the emergency vets.</p>}
      crumbs={[['Home', '/'], ['Beaches', '/beaches/'], [r.label]]}
      items={beaches.filter(r.test).map((b) => ({ b })).sort(byName)}
      secondary={{ ...r.secondary, items: beaches.filter(r.secondary.test).map((b) => ({ b })).sort(byName) }}
    />
  );
}
