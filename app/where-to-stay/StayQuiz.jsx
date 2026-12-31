'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Icon from '../../components/Icons';
import { setWeek, getWeek, toast } from '../../lib/week';
import { mins } from '../../lib/minutes';

const QS = [
  ['who', 'Who’s coming?', [['young', 'Little ones'], ['teens', 'Teenagers'], ['grown', 'Just grown-ups'], ['mix', 'A bit of everyone']]],
  ['feel', 'What should it feel like?', [['busy', 'Lively, lots on the doorstep'], ['harbour', 'A smaller place with a few pubs'], ['quiet', 'Quiet, away from it all']]],
  ['car', 'How will you get about?', [['drive', 'We’ll drive most days'], ['walk', 'Car stays parked if possible'], ['none', 'No car at all']]],
  ['sea', 'What sort of sea?', [['surf', 'Waves to surf'], ['calm', 'Gentler water for swimming'], ['any', 'Any beach will do'], ['none', 'Not here for the beach']]],
  ['part', 'Any part of Cornwall in mind?', [['any', 'Surprise us'], ['north-coast', 'North coast'], ['west-cornwall', 'Far west'], ['south-coast', 'South coast'], ['the-lizard', 'The Lizard'], ['bodmin-moor-east-cornwall', 'Moor and east']]],
];
const list = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`);
const cap = (n, m) => Math.min(n, m) / m;

// Every point comes from a countable fact, and each fact that helped becomes a reason on the card.
function score(t, a, dog) {
  let p = 0;
  const why = [], but = [];
  const give = (n, reason) => { p += n; if (n > 0.8 && reason) why.push([n, reason]); };
  if (a.part !== 'any') { if (t.r !== a.part) return null; }
  if (a.car === 'none') { if (!t.train) return null; give(3, `Trains stop here, at ${t.train.replace(/ station$/i, '')} station`); }
  if (a.car !== 'drive') {
    // The feel question already counts places to eat, so don't give the same reason twice.
    give(2 * cap(t.eats, 15) + (t.shop ? 1 : 0), t.shop ? 'A food shop you can walk to' : null);
    if (!t.shop) but.push('No food shop mapped in the village, so stock up on the way');
    if (a.sea !== 'none' && !t.foot.length) { p -= 2.5; but.push('You’ll need transport to reach a decent-sized sandy beach'); }
  }
  if (a.feel === 'busy') give(3.5 * cap(t.eats, 40) + cap(t.rain, 6), `Plenty going on: ${t.eats} places to eat and drink close by`);
  if (a.feel === 'harbour') { give(t.eats >= 4 && t.eats <= 22 ? 3 : 0, `Small, with ${t.eats} places to eat close by`); if (t.eats > 35) p -= 2; }
  if (a.feel === 'quiet') { give(t.eats >= 1 && t.eats <= 5 ? 3 : t.eats ? 0 : 1.5, t.eats ? `Quiet: just ${t.eats} ${t.eats === 1 ? 'place' : 'places'} to eat close by` : 'Quiet, with nowhere to eat right in the village'); if (t.eats > 14) p -= 3; }
  if (a.sea !== 'none') {
    give(t.foot.length ? 2.2 : 0, `${list(t.foot)} ${t.foot.length === 1 ? 'is' : 'are'} within about a 20-minute walk`);
    if (a.sea === 'surf') give(2.6 * cap(t.surf, 3), `${t.surf} surfing ${t.surf === 1 ? 'beach' : 'beaches'} within 5 km`);
    if (a.sea === 'calm') give(2.6 * cap(t.calm, 3), `${t.calm} ${t.calm === 1 ? 'beach faces' : 'beaches face'} away from the open Atlantic`);
    if (a.sea === 'surf' && !t.surf) p -= 2;
    if (a.sea === 'calm' && !t.calm) p -= 2;
    if (a.sea === 'any') give(1.5 * cap(t.beaches, 6), `${t.beaches} named beaches within 5 km`);
    if (!t.beaches) { p -= 3; but.push('No named beach within 5 km'); }
  }
  if (a.who === 'young') { give(1.8 * cap(t.guard, 3), `${t.guard} lifeguarded ${t.guard === 1 ? 'beach' : 'beaches'} within 5 km in season`); give(1.4 * cap(t.kids, 4), `${t.kids} family days out within 10 km`); give(t.play ? 0.9 : 0, 'A playground in the village'); }
  if (a.who === 'teens') { give(1.5 * cap(t.surf, 3), a.sea === 'surf' ? null : `${t.surf} surfing ${t.surf === 1 ? 'beach' : 'beaches'} within 5 km`); give(1.2 * cap(t.outs, 15), `${t.outs} things to do within 10 km`); }
  if (a.who === 'grown') give(1.4 * cap(t.eats, 25), null);
  if (a.who === 'mix') { give(1.3 * cap(t.outs, 15), `${t.outs} things to do within 10 km`); give(cap(t.rain, 5), `${t.rain} places with somewhere dry within 10 km`); }
  if (dog) { give(1.6 * cap(t.dogs, 4), `${t.dogs} nearby ${t.dogs === 1 ? 'beach has' : 'beaches have'} no Council dog restriction`); if (t.beaches && !t.dogs) but.push('Every beach nearby restricts dogs in season'); }
  give(0.6 * cap(t.stays, 6), null);
  if (t.stays === 0) p -= 0.7;
  if (a.car === 'drive' && t.eden != null && t.eden > 75) but.push(`A long way from the rest of the county: about ${mins(t.eden)} to the Eden Project`);
  if (a.car !== 'none' && t.trainKm > 25) but.push('A long way from a railway station');
  return { t, p, why: why.sort((x, y) => y[0] - x[0]).slice(0, 4).map((x) => x[1]), but: but.slice(0, 2) };
}

export default function StayQuiz({ towns }) {
  const [a, setA] = useState({});
  const [dog, setDog] = useState(false);
  const done = QS.every(([k]) => a[k]);
  const answered = QS.filter(([k]) => a[k]).length;
  const top = useMemo(() => {
    if (!done) return [];
    const all = towns.map((t) => score(t, a, dog)).filter(Boolean).sort((x, y) => y.p - x.p || y.t.eats - x.t.eats);
    // Three different places, not three neighbours: skip anything within a few minutes of one already picked.
    const out = [];
    for (const x of all) if (out.length < 3 && !out.some((o) => Math.hypot(o.t.lat - x.t.lat, (o.t.lng - x.t.lng) * 0.64) < 0.035)) out.push(x);
    return out;
  }, [a, dog, done, towns]);
  const stay = (t) => { const before = getWeek(); setWeek((w) => ({ ...w, base: t.s, dog, kids: a.who === 'young' })); toast({ text: `${t.n} is now your base`, undo: () => setWeek(before) }); };
  return (
    <div>
      <div className="grid gap-7 rounded-[2rem] bg-paper p-5 text-atlantic-950 sm:p-9 lg:grid-cols-2 lg:gap-x-12">
        {QS.map(([k, q, opts]) => (
          <fieldset key={k} className="min-w-0">
            <legend className="mb-3 font-[family-name:var(--font-display)] text-2xl">{q}</legend>
            <div className="flex flex-wrap gap-2">
              {opts.map(([v, l]) => (
                <label key={v} htmlFor={`q-${k}-${v}`} className="cursor-pointer">
                  <input id={`q-${k}-${v}`} type="radio" name={k} value={v} checked={a[k] === v} onChange={() => setA((o) => ({ ...o, [k]: v }))} className="peer sr-only" />
                  <span className="inline-flex h-11 items-center rounded-full border border-atlantic-950/20 bg-white px-4 text-[15px] font-medium peer-checked:border-atlantic-950 peer-checked:bg-atlantic-950 peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-seaglass-500 hover:border-atlantic-950/50">{l}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
        <fieldset>
          <legend className="mb-3 font-[family-name:var(--font-display)] text-2xl">And a dog?</legend>
          <button type="button" aria-pressed={dog} onClick={() => setDog(!dog)} className="toggle"><Icon name={dog ? 'check' : 'dog'} className="h-5 w-5" /> The dog’s coming</button>
        </fieldset>
      </div>
      <div aria-live="polite" className="mt-8">
        {!done ? <p className="text-lg text-white/85">{answered ? `${QS.length - answered} more to go, then three towns to look at.` : 'Answer all five and three towns appear here, with the reasons.'}</p> : top.length ? (
          <>
            <h2 className="text-4xl !text-white sm:text-5xl">Have a look at these</h2>
            <ol className="mt-6 grid gap-5 lg:grid-cols-3">
              {top.map(({ t, why, but }) => (
                <li key={t.s} className="flex flex-col overflow-hidden rounded-[2rem] bg-white text-atlantic-950">
                  {t.img ? <div className="relative aspect-[16/10] bg-sand-100"><Image src={t.img} alt={t.n} fill sizes="(min-width: 1024px) 400px, 100vw" className="object-cover" /><p className="absolute right-2 bottom-2 max-w-[85%] truncate rounded-full bg-atlantic-950/70 px-2.5 py-0.5 text-[11px] text-white">Photo: {t.by}</p></div> : null}
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-3xl">{t.n}</h3>
                    <p className="text-[15px] text-atlantic-950/65">{t.rn}</p>
                    <ul className="mt-4 grid gap-2 text-[16px] leading-snug">{why.map((w) => <li key={w} className="flex gap-2.5"><Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-seaglass-600" />{w}</li>)}</ul>
                    {but.length ? <p className="mt-4 rounded-xl bg-sand-100 px-4 py-3 text-[15px] leading-snug"><strong>Bear in mind:</strong> {but.join('. ')}.</p> : null}
                    <div className="mt-auto flex flex-wrap gap-2 pt-6">
                      <Link href={`/towns/${t.s}/`} className="inline-flex h-11 items-center rounded-full bg-atlantic-950 px-5 font-semibold text-white no-underline hover:bg-seaglass-600 hover:text-white">Read the guide</Link>
                      <button type="button" onClick={() => stay(t)} className="toggle">Make it our base</button>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-white/85">Torn between them? <Link href={`/compare/#w=${top.map((x) => x.t.s).join(',')}`} className="text-white hover:text-seaglass-300">Put all three side by side</Link>.</p>
          </>
        ) : <p className="rounded-3xl bg-white/10 p-6 text-lg">Nothing fits all of that. {a.car === 'none' && a.part !== 'any' ? 'Few places in that area have a station, so try “Surprise us” for the part of Cornwall.' : 'Try loosening one of your answers.'}</p>}
      </div>
    </div>
  );
}
