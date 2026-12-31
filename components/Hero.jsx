import Image from 'next/image';
import { Credit } from './Photo';
import Byline from './Byline';
import Waves from './Waves';
import LocatorMap from './LocatorMap';
import { Container, Crumbs } from './Blocks';
import { imgSrc } from '../lib/data';

// Page header. Three looks, by what we have to show:
//  - a sharp photo (over 1500px wide): full-bleed photo with the title on it, credit underneath
//  - a smaller photo: title and photo side by side, so it is never stretched
//  - no photo: the title over an illustrated map of where the place is
// `children` are tags, `actions` are buttons (add to my week, website…).
export default function Hero({ image, title, kicker, children, actions, lat, lng, crumbs, lastChecked, sourcesHref, standfirst, mapSpan }) {
  const sharp = image?.width > 1500;
  const words = (
    <>
      {kicker ? <p className="text-lg text-white/85">{kicker}</p> : null}
      <h1 className="mt-2 max-w-5xl text-[2.9rem] break-words text-white sm:text-6xl lg:text-[5.4rem]">{title}</h1>
      {standfirst ? <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-white/90 sm:text-xl">{standfirst}</p> : null}
      {children ? <div className="hero-tags mt-5">{children}</div> : null}
      {actions ? <div className="no-print mt-7 flex flex-wrap gap-3">{actions}</div> : null}
    </>
  );
  const foot = (
    <Container className="mt-3">
      <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-3">
        {lastChecked ? <Byline lastChecked={lastChecked} sourcesHref={sourcesHref} /> : <span />}
        {image ? <Credit image={image} className="text-[13px]" /> : null}
      </div>
    </Container>
  );

  if (sharp)
    return (
      <header>
        <section data-hero className="relative isolate overflow-hidden bg-atlantic-950">
          <div className="absolute inset-0 -z-10">
            <Image src={imgSrc(image)} alt={image.title || title} fill priority sizes="100vw" className="hero-zoom object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-atlantic-950/90 via-atlantic-950/30 to-atlantic-950/50" />
          </div>
          <Container className="flex min-h-[620px] flex-col pt-[calc(var(--head)+16px)] pb-24 sm:pb-28 lg:min-h-[min(84vh,860px)]">
            {crumbs ? <Crumbs items={crumbs} light /> : null}
            <div className="mt-auto pt-28">{words}</div>
          </Container>
          <Waves fill="#fbf9f5" />
        </section>
        {foot}
      </header>
    );

  return (
    <header>
      <section data-hero className="relative isolate overflow-hidden bg-atlantic-800">
        {image ? null : <LocatorMap lat={lat} lng={lng} span={mapSpan} shift className="absolute inset-0 -z-10 h-full w-full opacity-55 sm:opacity-100" />}
        <Container className={`pt-[calc(var(--head)+16px)] pb-20 sm:pb-24 ${image ? '' : 'min-h-[520px] lg:min-h-[560px]'}`}>
          {crumbs ? <Crumbs items={crumbs} light /> : null}
          <div className={image ? 'mt-10 grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]' : 'mt-14 max-w-3xl'}>
            <div>{words}</div>
            {image ? (
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-atlantic-900">
                <Image src={imgSrc(image)} alt={image.title || title} fill priority sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
              </div>
            ) : null}
          </div>
        </Container>
        <Waves fill="#fbf9f5" />
      </section>
      {foot}
    </header>
  );
}
