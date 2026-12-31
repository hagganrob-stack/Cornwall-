import Link from 'next/link';
import Image from 'next/image';
import { heroImage, displayName, imgSrc } from '../lib/data';
import MapCard from './MapCard';
import Badges from './Badges';
import AttractionBadges from './AttractionBadges';
import FoodBadges from './FoodBadges';
import Rating from './Rating';
import SaveButton from './SaveButton';

// Editorial card: photo, small meta line, serif title, at most a few quiet tags. No box.
// The photo credit sits on the image as plain text (the card is a link, so no nested <a>).
export default function PlaceCard({ place, href, meta, beach = false, attraction = false, food = false, size = 'md' }) {
  const img = heroImage(place);
  const name = beach ? displayName(place) : place.customTitle || place.name;
  // Pubs and restaurants rarely have an open photo: show them as a clean text entry instead of a placeholder.
  const textOnly = food && !img;
  const k = beach ? 'b' : attraction ? 't' : food ? 'f' : null;
  return (
    <div className="relative">
    <Link href={href} className={`group block text-atlantic-950 no-underline hover:text-atlantic-950 ${textOnly ? 'border-t border-atlantic-950/15' : ''}`}>
      {textOnly ? null : <div className={`relative overflow-hidden rounded-3xl bg-sand-100 ${size === 'lg' ? 'aspect-[16/10]' : 'aspect-[4/3]'}`}>
        {img ? (
          <Image src={imgSrc(img)} alt={name} fill sizes="(min-width: 1280px) 400px, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]" />
        ) : (
          <MapCard name={name} lat={place.lat} lng={place.lng} className="h-full w-full" />
        )}
        {img ? (
          <p className="absolute right-2 bottom-2 max-w-[85%] truncate rounded-full bg-atlantic-950/70 px-2.5 py-0.5 text-[11px] text-white">
            Photo: {img.photographer || 'unknown'}{img.licence ? ` · ${img.licence}` : ''}
          </p>
        ) : null}
      </div>}
      <div className={textOnly ? 'pt-5 pr-14' : 'pt-4'}>
        {meta ? <p className="text-[14px] font-medium text-atlantic-950/60">{meta}</p> : null}
        <h3 className="mt-0.5 text-[1.55rem] leading-tight transition-colors group-hover:text-seaglass-600">{name}</h3>
        {food ? <Rating rating={place.rating} compact className="mt-1" /> : null}
        {beach ? <Badges b={place} max={3} className="mt-3" /> : null}
        {attraction ? <AttractionBadges a={place} max={3} className="mt-3" /> : null}
        {food ? <FoodBadges v={place} max={2} kind={false} className="mt-3" /> : null}
      </div>
    </Link>
    {k ? <SaveButton k={k} s={place.slug} name={name} className={`absolute right-3 ${textOnly ? 'top-4 !bg-sand-100 aria-pressed:!bg-seaglass-300' : 'top-3'}`} /> : null}
    </div>
  );
}

export function CardGrid({ children, cols = 3 }) {
  const c = cols === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : cols === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3';
  return <div className={`grid grid-cols-1 gap-x-6 gap-y-12 ${c}`}>{children}</div>;
}
