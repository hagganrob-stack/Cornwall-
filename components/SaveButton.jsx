'use client';
import { addItem, removeItem, toast, useWeek } from '../lib/week';
import Icon from './Icons';

// "Add to my week". Small round version for cards; wide version for place pages.
export default function SaveButton({ k, s, name, wide = false, className = '' }) {
  const saved = useWeek().items.find((i) => i.k === k && i.s === s);
  const click = () => {
    if (saved) { removeItem(k, s); toast({ k, s, name, removed: true, d: saved.d }); }
    else { addItem(k, s); toast({ k, s, name }); }
  };
  const text = saved ? `Remove ${name} from my week` : `Add ${name} to my week`;
  if (wide)
    return (
      <button type="button" onClick={click} aria-pressed={!!saved} className={`inline-flex h-12 items-center gap-2 rounded-full px-6 font-semibold transition ${saved ? 'bg-seaglass-300 text-atlantic-950' : 'bg-white text-atlantic-950 hover:bg-seaglass-300'} ${className}`}>
        <Icon name={saved ? 'check' : 'plus'} /> {saved ? 'In my week' : 'Add to my week'}
      </button>
    );
  return (
    <button type="button" onClick={click} aria-pressed={!!saved} aria-label={text} title={text} className={`grid h-11 w-11 shrink-0 place-items-center rounded-full transition ${saved ? 'bg-seaglass-300 text-atlantic-950' : 'bg-white text-atlantic-950 hover:bg-seaglass-300'} ${className}`}>
      <Icon name={saved ? 'check' : 'plus'} />
    </button>
  );
}
