import './globals.css';
import Link from 'next/link';
import { Inter, Fraunces } from 'next/font/google';
import { SITE_NAME, SITE_URL, GO_LIVE } from '../lib/site';
import JsonLd from '../components/JsonLd';
import { siteGraph } from '../lib/seo';
import SiteHeader from '../components/SiteHeader';
import CoastBackdrop from '../components/CoastBackdrop';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const fraunces = Fraunces({ subsets: ['latin'], axes: ['opsz', 'SOFT'], style: ['normal', 'italic'], variable: '--font-fraunces', display: 'swap' });

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME}: plan your favourite week of the year`, template: `%s | ${SITE_NAME}` },
  description: 'A friendly, one-stop guide to planning your own week in Cornwall: where to stay, which beach suits which day, dog rules, lifeguards, rainy-day plans and what to pair with what.',
  // Whole site noindexed until GO_LIVE=true.
  alternates: { canonical: '/' },
  openGraph: { siteName: SITE_NAME, locale: 'en_GB', type: 'website' },
  robots: GO_LIVE ? { index: true, follow: true } : { index: false, follow: false },
};

const NAV = [
  ['Beaches', '/beaches/'],
  ['Dog-friendly', '/beaches/dog-friendly/'],
  ['Things to do', '/things-to-do/'],
  ['Food & drink', '/food-and-drink/'],
  ['Towns', '/towns/'],
  ['Guides and tools', '/guides/'],
  ['Where to stay', '/where-to-stay/'],
  ['Walks', '/walks/'],
  ['When to go', '/months/'],
];

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB" className={`${inter.variable} ${fraunces.variable}`} style={{ '--font-sans': 'var(--font-inter)', '--font-display': 'var(--font-fraunces)' }}>
      <body className="flex min-h-screen flex-col font-sans">
        <JsonLd data={siteGraph()} />
        {!GO_LIVE ? <div className="preview-bar bg-atlantic-950 px-4 py-1.5 text-center text-[13px] font-medium text-white/75">Preview: content still being checked, not yet public.</div> : null}
        <SiteHeader
          logo={
            <>
              <svg viewBox="0 0 28 28" className="logo-accent h-8 w-8 text-seaglass-600" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <circle cx="14" cy="14" r="13" />
                <circle cx="18" cy="10" r="2.6" />
                <path d="M5 17c1.8 0 1.8-1.6 3.6-1.6s1.8 1.6 3.6 1.6 1.8-1.6 3.6-1.6 1.8 1.6 3.6 1.6 1.8-1.6 3.6-1.6" />
                <path d="M6 21c1.6 0 1.6-1.4 3.2-1.4s1.6 1.4 3.2 1.4 1.6-1.4 3.2-1.4 1.6 1.4 3.2 1.4 1.6-1.4 3.2-1.4" />
              </svg>
              <span className="font-[family-name:var(--font-display)] text-[1.35rem] font-medium tracking-[-0.02em] whitespace-nowrap">
                One Week <span className="logo-accent text-seaglass-600 italic">in</span> Cornwall
              </span>
            </>
          }
        />
        <main className="flex-1">{children}</main>
        <footer className="relative isolate mt-28 overflow-hidden bg-atlantic-950 text-white">
          <CoastBackdrop />
          <div className="relative mx-auto max-w-7xl px-4 pt-20 pb-10 sm:px-6 lg:pt-28 lg:px-8">
            <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
              <div>
                <p className="font-[family-name:var(--font-display)] text-4xl font-medium tracking-[-0.02em] sm:text-6xl">
                  One Week <span className="italic text-seaglass-300">in</span> Cornwall
                </p>
                <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-white/75">A family-run guide to planning your own week in Cornwall. Facts come from official and open sources, and every page shows where.</p>
              </div>
              <div>
                <p className="mb-4 text-[14px] font-medium text-white/70">Explore</p>
                <ul className="space-y-2 text-[15px]">
                  {[...NAV, ['My week', '/my-week/'], ['Regions', '/#regions']].map(([l, h]) => (
                    <li key={h}><Link href={h} className="text-white/80 no-underline hover:text-seaglass-300">{l}</Link></li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="mb-4 text-[14px] font-medium text-white/70">About this guide</p>
                <ul className="space-y-2 text-[15px]">
                  {[['About', '/about/'], ['Editorial policy', '/editorial-policy/'], ['Affiliate disclosure', '/affiliate-disclosure/'], ['Corrections', '/corrections/'], ['Privacy', '/privacy/']].map(([l, h]) => (
                    <li key={h}><Link href={h} className="text-white/80 no-underline hover:text-seaglass-300">{l}</Link></li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="mt-20 border-t border-white/15 pt-6 text-[13px] leading-relaxed text-white/70">
              Map and facility data ©{' '}
              <a className="text-inherit decoration-white/30 hover:text-white" href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a> (ODbL). Dog rules: Cornwall Council. Lifeguard units: RNLI open data. Tides: predicted from TICON-4 (CC BY 4.0). Walk heights: OS Terrain 50. Climate averages: Met Office. Coastline: Office for National Statistics, licensed under the Open Government Licence v3.0; contains OS data © Crown copyright and database right 2023. Photos credited individually. Always check signs and the RNLI page on the day.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
