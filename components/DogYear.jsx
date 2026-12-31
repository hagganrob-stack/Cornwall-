import { dogRule, hour, hours } from '../lib/dogs';
import { niceDate } from '../lib/sun';

const CUM = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
const pos = (mmdd, end) => ((CUM[+mmdd.slice(0, 2) - 1] + +mmdd.slice(3) - (end ? 0 : 1)) / 365) * 100;
const M = 'January February March April May June July August September October November December'.split(' ');

// The Council's dog rule drawn across the year.
export default function DogYear({ b, children }) {
  const r = dogRule(b.dogs);
  const day = (d) => niceDate(`2027-${d}`, { day: 'numeric', month: 'long' });
  const l = r ? pos(r.from) : 0, w = r ? pos(r.to, true) - l : 0;
  return (
    <section className="mt-14" aria-labelledby="dogs-h">
      <h2 id="dogs-h" className="scroll-mt-24 text-3xl sm:text-4xl">Can the dog come?</h2>
      <p className="mt-3 max-w-[62ch] text-[17px] leading-relaxed text-atlantic-950/80">{b.dogs.summary} {children}</p>
      <div className="mt-6" role="img" aria-label={r ? `${r.type === 'leads' ? 'On leads' : 'No dogs'} from ${day(r.from)} to ${day(r.to)}${hours(r)}. No Council restriction for the rest of the year.` : 'No Council restriction in any month.'}>
        <div className="relative h-16 overflow-hidden rounded-2xl bg-seaglass-300">
          {r ? <div className="absolute inset-y-0 grid place-items-center overflow-hidden bg-coral-700 px-1 text-center text-[13px] leading-tight font-semibold text-white sm:text-[15px]" style={{ left: `${l}%`, width: `${w}%` }}><span>{r.type === 'leads' ? 'On leads' : 'No dogs'}{r.hf ? <><br />{hour(r.hf)} to {hour(r.ht)}</> : null}</span></div> : <div className="grid h-full place-items-center px-3 text-center font-semibold">No Council restriction all year</div>}
        </div>
        <div className="mt-2 grid grid-cols-12 text-center text-[13px] text-atlantic-950/70" aria-hidden="true">{M.map((m) => <span key={m}><span className="sm:hidden">{m[0]}</span><span className="hidden sm:inline">{m.slice(0, 3)}</span></span>)}</div>
      </div>
      {r && !r.local ? <p className="mt-3 text-[15px] text-atlantic-950/70">Restricted from {day(r.from)} to {day(r.to)}. The rest of the year there is no Council restriction.</p> : null}
    </section>
  );
}
