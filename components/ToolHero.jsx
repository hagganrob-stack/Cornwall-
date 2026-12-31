import { Crumbs } from './Blocks';
import Waves from './Waves';

// Coloured header for the tools and guide indexes: a big title, a line of help, then the tool itself.
export default function ToolHero({ title, standfirst, crumbs, children, wave = '#fbf9f5' }) {
  return (
    <section data-hero className="relative isolate overflow-hidden bg-atlantic-800 text-white">
      <div className="mx-auto max-w-7xl px-4 pt-[calc(var(--head)+16px)] pb-24 sm:px-6 sm:pb-28 lg:px-8">
        {crumbs ? <Crumbs items={crumbs} light /> : null}
        <h1 className="mt-12 max-w-5xl text-[3rem] !text-white sm:text-7xl lg:text-[5.6rem]">{title}</h1>
        {standfirst ? <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-white/85 sm:text-xl">{standfirst}</p> : null}
        {children ? <div className="mt-9">{children}</div> : null}
      </div>
      <Waves fill={wave} />
    </section>
  );
}
