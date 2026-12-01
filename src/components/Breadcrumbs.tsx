import React from 'react';
import { Link, useRouter } from '../context/RouterContext';
import { BreadcrumbItem, resolveRouteSeo } from '../config/seo';

interface BreadcrumbsProps {
  items?: BreadcrumbItem[];
  variant?: 'dark' | 'light';
  className?: string;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  items,
  variant = 'dark',
  className = '',
}) => {
  const { currentPath } = useRouter();
  const trail = items ?? resolveRouteSeo(currentPath).breadcrumbs;

  if (!trail || trail.length <= 1) {
    return null;
  }

  const linkClass =
    variant === 'dark'
      ? 'text-slate-400 hover:text-white transition-colors whitespace-nowrap'
      : 'text-slate-500 hover:text-[#176B87] transition-colors whitespace-nowrap';

  const currentClass =
    variant === 'dark'
      ? 'text-slate-200 font-medium whitespace-nowrap truncate max-w-[260px] sm:max-w-none'
      : 'text-[#101B2D] font-medium whitespace-nowrap truncate max-w-[260px] sm:max-w-none';

  const sepClass = variant === 'dark' ? 'text-slate-600' : 'text-slate-300';

  return (
    <nav aria-label="Breadcrumb" className={`mb-6 ${className}`}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs">
        {trail.map((item, idx) => {
          const isLast = idx === trail.length - 1;
          return (
            <li key={`${item.href}-${idx}`} className="inline-flex items-center gap-2">
              {idx > 0 && (
                <span aria-hidden="true" className={sepClass}>
                  /
                </span>
              )}
              {isLast ? (
                <span aria-current="page" className={currentClass}>
                  {item.label}
                </span>
              ) : (
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
