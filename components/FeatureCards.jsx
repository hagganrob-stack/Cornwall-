import Link from 'next/link';
import Image from 'next/image';
import { ARTICLES } from '../data/articles';
import { coverOf } from '../lib/features';
import { Credit } from './Photo';
import { imgSrc } from '../lib/data';

// Covers for our longer features. `lead` makes the first one large, and stretches the last if it would sit alone.
export default function FeatureCards({ slugs = ARTICLES.map((a) => a[0]), lead = false }) {
  return (
    <ul className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {slugs.map((s, i) => {
        const [, name, line, , minutes] = ARTICLES.find((a) => a[0] === s), img = coverOf(s), big = lead && !i, end = lead && i === slugs.length - 1 && slugs.length % 3 === 1;
        return (
          <li key={s} className={big ? 'sm:col-span-2 lg:col-span-2 lg:row-span-2' : end ? 'sm:col-span-2 lg:col-span-3' : ''}>
            <Link href={`/guides/${s}/`} className="group block text-atlantic-950 no-underline">
              <div className={`relative overflow-hidden rounded-3xl bg-sand-100 ${big ? 'aspect-[4/3] lg:aspect-[5/4]' : end ? 'aspect-[4/3] sm:aspect-[21/9]' : 'aspect-[4/3]'}`}><Image src={imgSrc(img)} alt="" fill sizes={end ? '(min-width: 1280px) 1216px, 100vw' : big ? '(min-width: 1024px) 800px, 100vw' : '(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw'} className="object-cover transition duration-700 group-hover:scale-[1.04]" /></div>
              <h3 className={`mt-4 group-hover:text-seaglass-600 ${big ? 'text-[2.2rem] sm:text-[3rem]' : end ? 'text-[1.7rem] sm:text-[2.2rem]' : 'text-[1.7rem]'}`}>{name}</h3>
              <p className={`mt-1.5 max-w-[52ch] leading-relaxed text-atlantic-950/75 ${big ? 'text-lg' : 'text-[16px]'}`}>{line}</p>
            </Link>
            <div className="mt-2 flex flex-wrap items-baseline gap-x-3 text-[13px] text-atlantic-950/60">{minutes ? <span>{minutes} minute read</span> : null}<Credit image={img} className="text-[12px]" /></div>
          </li>
        );
      })}
    </ul>
  );
}
