// One small line-icon set, drawn on a 24px grid.
const P = {
  search: <><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></>,
  plus: <path d="M12 5v14M5 12h14" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  week: <><rect x="3.5" y="5" width="17" height="15" rx="2.5" /><path d="M3.5 10h17M8 3v4M16 3v4M8 14h3" /></>,
  beach: <><circle cx="16.5" cy="7.5" r="3" /><path d="M3 15c2.2 0 2.2-1.6 4.5-1.6S9.8 15 12 15s2.2-1.6 4.5-1.600S18.8 15 21 15M3 19.500c2.2 0 2.2-1.6 4.5-1.600s2.3 1.6 4.5 1.6 2.2-1.6 4.5-1.6 2.3 1.6 4.5 1.6" /></>,
  things: <><path d="M12 3.5 14.3 9l5.7.5-4.3 3.8 1.3 5.7-5-3-5 3 1.3-5.700L4 9.5 9.7 9z" /></>,
  food: <path d="M7 3v7a2.5 2.5 0 0 0 5 0V3M9.5 12.500V21M17 21v-7h-2.500V8c0-3 1-5 2.5-5z" />,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2.500v2.500M12 19v2.500M2.5 12H5M19 12h2.500M5.3 5.3 7 7M17 17l1.7 1.700M18.7 5.3 17 7M7 17l-1.7 1.7" /></>,
  wind: <path d="M3 9h11a2.8 2.8 0 1 0-2.7-3.500M3 13.500h15a2.6 2.6 0 1 1-2.5 3.300M3 18h7" />,
  dog: <path d="M4.5 11 7 5l3 2.500h4L17 5l2.5 6M7 9v6a5 5 0 0 0 10 0V9M10 12.200v.1M14 12.200v.1M11 15.500h2l-1 1.200z" />,
  share: <><path d="M12 15V4M8 7.5 12 3.500l4 4" /><path d="M5 12v7h14v-7" /></>,
  print: <><path d="M7 9V4h10v5M7 17H4.500V9.500h15V17H17" /><path d="M7 14h10v6H7z" /></>,
  play: <path d="M8 5.500v13l10.5-6.500z" fill="currentColor" />,
  pause: <path d="M8.5 5.500v13M15.5 5.500v13" />,
  towns: <path d="M3.5 20V11l5-4 5 4v9M13.5 20V8h7v12M3 20h18M8.5 20v-4M17 11.500v.1M17 15.500v.1" />,
  spark: <path d="M12 3c.6 5 3.5 8 9 9-5.5 1-8.4 4-9 9-.6-5-3.5-8-9-9 5.5-1 8.4-4 9-9z" />,
};
export default function Icon({ name, className = 'h-5 w-5' }) {
  return <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{P[name]}</svg>;
}
