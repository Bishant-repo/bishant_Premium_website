import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#7A7972]">
        <li>
          <Link to="/" className="hover:text-[#222222] transition-colors">
            Home
          </Link>
        </li>
        {items.map((item, index) => (
          <li key={item.label} className="inline-flex items-center gap-2">
            <ChevronRight className="w-3 h-3 opacity-50" />
            {item.to && index < items.length - 1 ? (
              <Link to={item.to} className="hover:text-[#222222] transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className="text-[#222222] font-medium">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
