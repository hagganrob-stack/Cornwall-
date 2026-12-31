import LocatorMap from './LocatorMap';

// Stand-in for places without an openly licensed photo: where it is on the coast, drawn from the real shoreline.
export default function MapCard({ name, lat, lng, className = '' }) {
  return (
    <div className={`relative overflow-hidden bg-atlantic-800 ${className}`} aria-hidden="true">
      <LocatorMap lat={lat} lng={lng} span={170} className="absolute inset-0 h-full w-full" />
      {name ? <span className="sr-only">{name}</span> : null}
    </div>
  );
}
