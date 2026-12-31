import { dogAnswer } from '../lib/dogs';
import { has } from '../lib/data';

const items = (e) => [...(e?.goodToKnow || []).map((x) => ({ l: x.label, t: x.text })), ...(e?.expect || []).map((x) => ({ l: x.title, t: x.text }))];
const TIDE = /high tide|high water|low tide|low water|cut off|spring tide/i;
// What our guide says about the tide: an entry about tides first, then any entry that mentions them.
const tideNote = (e) => { const all = items(e); return (all.find((x) => /\btide/i.test(x.l) && TIDE.test(x.t)) || all.find((x) => TIDE.test(x.t)))?.t || null; };
const parkNote = (e) => (e?.goodToKnow || []).find((x) => /park/i.test(x.l) && /park/i.test(x.t) && !/ is mapped /i.test(x.t))?.t || (e?.goodToKnow || []).find((x) => /getting there|getting down/i.test(x.l) && /car park/i.test(x.t) && !/ is mapped /i.test(x.t))?.t || null;
const metres = (m) => (m < 1000 ? `${Math.max(10, Math.round(m / 10) * 10)} m` : `${(m / 1000).toFixed(1)} km`);
const fee = (f) => (!f ? 'charge not listed' : f === 'yes' ? 'you pay to park' : f === 'no' ? 'listed as free' : f);

// The three things people ask first, answered in a line each.
export default function BeachAnswers({ b, e, name }) {
  const [dog, dogMore] = dogAnswer(b.dogs);
  const p = b.parking.places?.[0];
  const tide = tideNote(e);
  const park = has(b.parking) && p ? [`${metres(p.distanceM)} from the sand`, `${p.name || 'The nearest car park'}: ${fee(p.fee)}.`] : parkNote(e) ? ['See below', 'We’ve set out what we know about parking further down.'] : ['Not listed', 'We don’t have a car park listed close to this beach.'];
  const cells = [
    [`Is ${name} dog friendly?`, dog, dogMore, '#dogs-h', 'Dog calendar'],
    ['Does the tide matter?', tide ? 'Yes, check first' : 'Aim for low tide', tide || 'You’ll usually have the most sand in the two hours either side of low water.', '#tide-h', 'Tide times'],
    ['Where do you park?', ...park, has(b.parking) || parkNote(e) ? '#parking-h' : null, 'Parking'],
  ];
  return (
    <section aria-label="Quick answers" className="my-10 grid gap-x-8 gap-y-7 rounded-[2rem] bg-sand-100 p-6 sm:grid-cols-3 sm:p-8">
      {cells.map(([q, a, more, href, label]) => (
        <div key={q}>
          <h2 className="!font-sans text-[15px] font-medium text-atlantic-950/70">{q}</h2>
          <p className="mt-1.5 font-[family-name:var(--font-display)] text-[1.5rem] leading-tight">{a}</p>
          <p className="mt-2 text-[15px] leading-relaxed text-atlantic-950/80">{more}</p>
          {href ? <a href={href} className="mt-2 inline-block text-[15px] font-medium">{label}</a> : null}
        </div>
      ))}
    </section>
  );
}

export function BeachParking({ b, e, name }) {
  const list = (b.parking.places || []).slice(0, 4), note = parkNote(e);
  if (!list.length && !note) return null;
  return (
    <section className="mt-14" aria-labelledby="parking-h">
      <h2 id="parking-h" className="scroll-mt-24 text-3xl sm:text-4xl">Parking at {name}</h2>
      {note ? <p className="mt-3 max-w-[62ch] text-[17px] leading-relaxed text-atlantic-950/80">{note}</p> : null}
      {list.length ? (
        <ul className="mt-5 max-w-2xl">
          {list.map((p, i) => (
            <li key={p.osm} className="flex items-baseline justify-between gap-4 border-t border-atlantic-950/12 py-3">
              <span><a href={p.osm} rel="nofollow noopener" target="_blank" className="text-[17px] font-medium">{p.name || (i ? 'Another car park' : 'Nearest car park')}</a><span className="block text-[15px] text-atlantic-950/70">{fee(p.fee)[0].toUpperCase() + fee(p.fee).slice(1)}</span></span>
              <span className="shrink-0 text-[15px] text-atlantic-950/75 tabular-nums">{metres(p.distanceM)} away</span>
            </li>
          ))}
        </ul>
      ) : null}
      <p className="mt-3 max-w-[62ch] text-[15px] text-atlantic-950/70">{list.length ? 'Car parks and charges are as mapped in OpenStreetMap, with distances in a straight line. ' : ''}Prices and hours change, so go by the sign when you get there. In the summer holidays, aim to arrive by mid-morning.</p>
    </section>
  );
}
