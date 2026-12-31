'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Icon from './Icons';

// Swipeable photos with a full-screen viewer. Every photo keeps its linked credit.
function Credit({ p, light }) {
  return (
    <p className={`mt-2 text-[13px] leading-snug ${light ? 'text-white/80' : 'text-atlantic-950/65'}`}>
      Photo: <a className="text-inherit" href={p.link} rel="nofollow noopener" target="_blank">{p.by}</a>
      {p.licence ? <> · <a className="text-inherit" href={p.licenceUrl} rel="license nofollow noopener" target="_blank">{p.licence}</a></> : null}{p.via ? ` · via ${p.via}` : ''}
    </p>
  );
}
export default function Gallery({ photos }) {
  const [i, setI] = useState(null);
  const box = useRef(null);
  useEffect(() => { if (i != null && !box.current.open) box.current.showModal(); if (i == null && box.current.open) box.current.close(); }, [i]);
  const go = (n) => setI((x) => (x + n + photos.length) % photos.length);
  const p = i == null ? null : photos[i];
  return (
    <>
      <ul className="scroller -mx-4 gap-4 px-4 sm:-mx-0 sm:px-0" tabIndex={0} aria-label="Photos">
        {photos.map((x, n) => (
          <li key={x.src} className={photos.length === 1 ? 'w-full' : 'w-[82%] sm:w-[58%]'}>
            <button type="button" onClick={() => setI(n)} aria-label={`Open photo: ${x.alt}`} className="group relative block aspect-[4/3] w-full overflow-hidden rounded-3xl bg-sand-100">
              <Image src={x.src} alt={x.alt} fill sizes="(min-width: 640px) 560px, 82vw" className="object-cover transition duration-700 group-hover:scale-105" />
            </button>
            <Credit p={x} />
          </li>
        ))}
      </ul>
      <dialog ref={box} onClose={() => setI(null)} onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }} aria-label="Photo viewer" className="m-0 h-dvh max-h-none w-full max-w-none bg-atlantic-950 p-0 text-white">
        {p ? (
          <div className="flex h-full flex-col p-4 sm:p-8">
            <div className="flex items-start justify-between gap-6">
              <div><p className="font-[family-name:var(--font-display)] text-xl">{p.alt}</p><Credit p={p} light /></div>
              <button type="button" autoFocus onClick={() => setI(null)} aria-label="Close" className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white/12 hover:bg-white/25"><Icon name="close" /></button>
            </div>
            <div className="relative my-4 min-h-0 flex-1"><Image src={p.src} alt={p.alt} fill sizes="100vw" className="object-contain" /></div>
            {photos.length > 1 ? <div className="flex items-center justify-center gap-4"><button type="button" onClick={() => go(-1)} className="h-12 rounded-full bg-white/12 px-6 font-semibold hover:bg-white/25">Previous</button><span className="text-white/80 tabular-nums">{i + 1} of {photos.length}</span><button type="button" onClick={() => go(1)} className="h-12 rounded-full bg-white/12 px-6 font-semibold hover:bg-white/25">Next</button></div> : null}
          </div>
        ) : null}
      </dialog>
    </>
  );
}
