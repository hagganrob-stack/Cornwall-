// The drawn part of every illustrated map: sea shallows, Devon, Cornwall and town names.
// Colours come from CSS variables on the parent: --shallow, --land, --devon, --edge, --ink.
export default function CoastBase({ labels = [], shallows = [120, 84, 54, 30, 13], children }) {
  return (
    <>
      <g fill="none" stroke="var(--shallow, #12a196)">
        {shallows.map((w, i) => <use key={w} href="/map/coast.svg#cornwall" strokeWidth={w} strokeOpacity={0.09 + i * 0.045} />)}
      </g>
      {children}
      <use href="/map/coast.svg#devon" fill="var(--devon, #2a4a68)" />
      <use href="/map/coast.svg#cornwall" fill="var(--land, #f3ede2)" stroke="var(--edge, #fff)" strokeWidth="1.5" />
      {labels.map((l) => (
        <g key={l.n} className={l.minor ? 'minor' : ''}>
          <circle className="town-dot" cx={l.x} cy={l.y} r="3.5" />
          <text x={l.x + l.dx} y={l.y + l.dy} textAnchor={l.anchor}>{l.n}</text>
        </g>
      ))}
    </>
  );
}
