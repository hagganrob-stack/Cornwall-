'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Icon from './Icons';
import SearchDialog from './SearchDialog';
import WeekToast from './WeekToast';
import { useWeek } from '../lib/week';

const NAV = [['Beaches', '/beaches/'], ['Things to do', '/things-to-do/'], ['Food & drink', '/food-and-drink/'], ['Towns', '/towns/'], ['Guides', '/guides/']];
const GUIDES = /^\/(weeks|walks|months|events|where-to-stay|raining|compare)\//;
const TABS = [['Beaches', '/beaches/', 'beach'], ['Days out', '/things-to-do/', 'things'], ['Eat', '/food-and-drink/', 'food'], ['Towns', '/towns/', 'towns']];

function Count({ n }) {
  return n ? <span className="grid h-5 min-w-5 place-items-center rounded-full bg-seaglass-300 px-1 text-[12px] font-semibold tabular-nums text-atlantic-950">{n}</span> : null;
}

export default function SiteHeader({ logo }) {
  const [top, setTop] = useState(true);
  const [search, setSearch] = useState(false);
  const path = usePathname();
  const n = useWeek().items.length;

  useEffect(() => {
    const f = () => setTop(window.scrollY < 40);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  useEffect(() => {
    const f = (e) => {
      const typing = /^(input|textarea|select)$/i.test(e.target.tagName);
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) { e.preventDefault(); setSearch(true); }
    };
    window.addEventListener('keydown', f);
    return () => window.removeEventListener('keydown', f);
  }, []);
  useEffect(() => setSearch(false), [path]);
  useEffect(() => { const f = () => setSearch(true); window.addEventListener('open-search', f); return () => window.removeEventListener('open-search', f); }, []);
  const on = (h) => (path?.startsWith(h) || (h === '/guides/' && GUIDES.test(path || '')) ? 'page' : undefined);

  return (
    <>
      <header className="site-head sticky top-0 z-40 h-[var(--head)] text-atlantic-950" data-top={top}>
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5 text-inherit no-underline hover:text-inherit">{logo}</Link>
          <div className="flex items-center gap-1.5">
            <nav aria-label="Main" className="mr-2 hidden items-center lg:flex">
              {NAV.map(([l, h]) => (
                <Link key={h} href={h} aria-current={on(h)} className="rounded-full px-3.5 py-2 text-[15px] font-medium text-inherit no-underline hover:bg-current/10 hover:text-inherit aria-[current=page]:underline aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8">{l}</Link>
              ))}
            </nav>
            <button type="button" onClick={() => setSearch(true)} aria-label="Search every place" className="grid h-11 w-11 place-items-center rounded-full hover:bg-current/10">
              <Icon name="search" />
            </button>
            <Link href="/my-week/" aria-current={on('/my-week/')} className="hidden h-11 items-center gap-2 rounded-full bg-atlantic-950 px-5 text-[15px] font-semibold text-white no-underline hover:bg-seaglass-600 hover:text-white lg:inline-flex">
              <Icon name="week" /> My week <Count n={n} />
            </Link>
          </div>
        </div>
      </header>

      <nav aria-label="Main, phone" className="bottom-nav fixed inset-x-0 bottom-0 z-40 border-t border-atlantic-950/10 bg-paper/97 pb-[env(safe-area-inset-bottom,0px)] lg:hidden">
        <ul className="mx-auto grid h-16 max-w-xl grid-cols-5">
          {[...TABS, ['My week', '/my-week/', 'week']].map(([l, h, i]) => (
            <li key={h}>
              <Link href={h} aria-current={on(h)} className="relative flex h-full flex-col items-center justify-center gap-1 text-[13px] font-medium text-atlantic-950/70 no-underline aria-[current=page]:text-seaglass-600">
                <Icon name={i} className="h-[22px] w-[22px]" />
                {l}
                {i === 'week' && n ? <span className="absolute top-1.5 left-1/2 ml-2"><Count n={n} /></span> : null}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <SearchDialog open={search} onClose={() => setSearch(false)} />
      <WeekToast />
    </>
  );
}
