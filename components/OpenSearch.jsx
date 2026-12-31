'use client';
import Icon from './Icons';

// Opens the header's search box from anywhere on a page.
export default function OpenSearch({ children, className }) {
  return <button type="button" onClick={() => window.dispatchEvent(new Event('open-search'))} className={className}><Icon name="search" className="h-5 w-5" /> {children}</button>;
}
