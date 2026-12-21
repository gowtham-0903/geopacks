import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ranges } from '../../config/ranges';

export default function RangeLinks({ items = ranges }) {
  return (
    <div className="grid gap-x-8 md:grid-cols-2">
      {items.map((range) => (
        <Link key={range.slug} to={'/' + range.slug}
          className="group flex items-start justify-between gap-4 border-t border-steel-200 py-5 hover:text-accent-dark">
          <div>
            <h3 className="mb-1 text-lg group-hover:text-accent-dark">{range.name}</h3>
            <p className="text-sm leading-relaxed">{range.summary}</p>
          </div>
          <ArrowUpRight aria-hidden="true" className="mt-1 shrink-0 text-accent-dark transition-transform group-hover:-translate-y-1" />
        </Link>
      ))}
    </div>
  );
}
