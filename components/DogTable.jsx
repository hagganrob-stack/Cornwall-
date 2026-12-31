import Link from 'next/link';
import { displayName, has } from '../lib/data';
import { dogAnswer } from '../lib/dogs';
import { away } from '../lib/driveServer';

// Every named beach near a town with its dog rule and nearest parking, dog-friendliest first.
export default function DogTable({ town, items }) {
  const rows = items.filter(({ b }) => !b.noAccess).map(({ b, km }) => ({ b, km, a: dogAnswer(b.dogs) }));
  const free = rows.filter((r) => r.a[0] === 'Yes, all year').length;
  const order = (r) => (r.a[0] === 'Yes, all year' ? 0 : r.a[0] === 'No' ? 2 : 1);
  rows.sort((x, y) => order(x) - order(y) || x.km - y.km);
  return (
    <section className="mt-10">
      <h2 className="text-3xl sm:text-4xl">Dates, times and parking</h2>
      <p className="mt-3 max-w-[64ch] text-[17px] leading-relaxed text-atlantic-950/80">{free === rows.length ? `None of the ${rows.length} beaches near ${town.name} has a Council dog restriction.` : `${free} of the ${rows.length} beaches near ${town.name} ${free === 1 ? 'has' : 'have'} no Council dog restriction at any time of year. ${rows.length - free === 1 ? 'The other one has its own rules' : 'The others have rules, mostly in season'}, set out below.`}</p>
      <ul className="mt-6">
        {rows.map(({ b, km, a }) => { const p = b.parking.places?.[0]; return (
          <li key={b.slug} className="grid grid-cols-1 gap-x-8 gap-y-1 border-t border-atlantic-950/12 py-4 md:grid-cols-[1.1fr_2fr_1.1fr]">
            <span><Link href={`/beaches/${b.slug}/`} className="font-[family-name:var(--font-display)] text-xl">{displayName(b)}</Link><span className="block text-[15px] text-atlantic-950/70">{away(`w/${town.slug}`, `b/${b.slug}`, km)}</span></span>
            <span className="text-[16px]"><strong className={`font-semibold ${order({ a }) === 0 ? 'text-seaglass-600' : 'text-coral-700'}`}>{a[0]}.</strong> {order({ a }) === 0 ? 'No Council restriction in any month.' : a[1]}</span>
            <span className="text-[15px] text-atlantic-950/75">{has(b.parking) && p ? `Parking: ${p.name || 'car park'} about ${Math.max(10, Math.round(p.distanceM / 10) * 10)} m away${p.fee === 'yes' ? ', charges apply' : p.fee === 'no' ? ', listed as free' : ''}` : 'No car park listed close by'}</span>
          </li>); })}
      </ul>
      <p className="mt-2 text-[15px] text-atlantic-950/70">Private landowners can set their own rules, so check the signs when you arrive.</p>
    </section>
  );
}
