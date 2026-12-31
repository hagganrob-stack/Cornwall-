// The shape of a walk: 80 heights drawn as a hill line. Decorative on cards; WalkExplorer has the usable one.
export default function HeightLine({ profile, max, className = '', fill = '#12a196' }) {
  const top = Math.max(max || 0, 60, ...profile);
  const pts = profile.map((h, i) => `${((i / (profile.length - 1)) * 300).toFixed(1)} ${(80 - (h / top) * 70).toFixed(1)}`);
  return <svg viewBox="0 0 300 84" preserveAspectRatio="none" className={className} aria-hidden="true"><path d={`M0 84L${pts.join('L')}L300 84Z`} fill={fill} /></svg>;
}
