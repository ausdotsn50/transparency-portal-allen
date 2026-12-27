import { ChevronRight, Home } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { shortNameOf } from '../config';
import { usePortal } from '../lib/portal-context';
import { useTitle } from '../lib/use-title';

/** Home and the page itself. The banner and the project page both use it. */
export function Breadcrumbs({ current, className = '' }: { current: string; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={`crumbs ${className}`}>
      <ol className="flex flex-wrap items-center gap-1.5 text-sm">
        <li>
          <Link to="/" className="inline-flex items-center gap-1.5 py-1 hover:underline">
            <Home className="size-4 shrink-0" aria-hidden="true" /> 2027 projects
          </Link>
        </li>
        <li role="presentation" aria-hidden="true" className="opacity-60"><ChevronRight className="size-3.5" /></li>
        <li><span aria-current="page" className="font-semibold">{current}</span></li>
      </ol>
    </nav>
  );
}

interface Props {
  title: ReactNode;
  /** The page's own name in the breadcrumbs. The main page has none. */
  crumb?: string;
  /** Short facts above the title, where there are no breadcrumbs. */
  eyebrow?: ReactNode;
  /** The text under the title. */
  lede?: ReactNode;
  children: ReactNode;
}

/**
 * One blue banner, one content width and one spacing for the pages that list or
 * explain. As on betterallen.org (its ADR-0008), a single record (a project) and
 * a "not found" page have no banner: their title is in the page, at the left.
 */
export function PageFrame({ title, crumb, eyebrow, lede, children }: Props) {
  return (
    <main className="flex flex-1 flex-col">
      <div className="bg-linear-to-r from-kapwa-brand-600 to-kapwa-brand-700 py-8 text-white md:py-12">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          {crumb && <Breadcrumbs current={crumb} className="mb-4 [&>ol]:justify-center" />}
          {eyebrow && <p className="mb-4 text-sm">{eyebrow}</p>}
          <h1 className="kapwa-heading-md sm:kapwa-heading-lg text-balance">{title}</h1>
          {lede && <p className="kapwa-body-md-default mx-auto mt-2 max-w-xl text-pretty text-kapwa-brand-50">{lede}</p>}
        </div>
      </div>
      <div className="page main framed">{children}</div>
    </main>
  );
}

/** A page with nothing to show: a title, the reason, and the way back. No banner. */
export function NotFound({ title, children }: { title: string; children: ReactNode }) {
  const { config } = usePortal();
  useTitle(`${title} | ${shortNameOf(config)}`);
  return (
    <main className="page main">
      <h1 className="kapwa-heading-lg">{title}</h1>
      <p className="mt-2 mb-6 text-(--color-kapwa-text-support)">{children}</p>
      <Link to="/" className="inline-flex h-10 items-center justify-center rounded-md bg-(--color-kapwa-bg-brand-default) px-4 py-2 font-medium text-white shadow-xs transition-colors hover:bg-(--color-kapwa-bg-brand-hover)">
        See every project
      </Link>
    </main>
  );
}
