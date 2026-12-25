import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { BreadcrumbItem } from '@/lib/seo';
import { cn } from '@/lib/cn';

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  dark?: boolean;
  className?: string;
}

export function Breadcrumbs({ items, dark = false, className }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className={cn('text-sm', className)}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.path} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight
                  className={cn('h-3.5 w-3.5', dark ? 'text-white/45' : 'text-charcoal/50')}
                  aria-hidden="true"
                />
              )}
              {isLast ? (
                <span
                  aria-current="page"
                  className={cn(
                    'font-medium',
                    dark ? 'text-white' : 'text-ink-navy',
                  )}
                >
                  {item.name}
                </span>
              ) : (
                <Link
                  to={item.path}
                  className={cn(
                    'transition-colors hover:underline',
                    dark ? 'text-white/75 hover:text-white' : 'text-charcoal hover:text-teal-deep',
                  )}
                >
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
