import { Button } from '@bettergov/kapwa/button';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useMemo, useRef, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { shortNameOf } from '../config';
import { usePortal } from '../lib/portal-context';
import { date } from '../lib/format';
import { NATIONAL_URL, SOURCE_CODE_URL } from '../lib/links';

const NAV = [
  { to: '/', hash: '', label: '2027 projects' },
  { to: '/', hash: '#offices', label: 'Offices and districts' },
  { to: '/gaa', hash: '', label: 'Budgets 2020–2026' },
  { to: '/about', hash: '', label: 'About the data' },
];
const MAIN_SITE = { href: 'https://betterallen.org', label: 'BetterAllen.org' };

function Out({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener" className={className}>
      {children} <ArrowUpRight className="inline size-3.5" aria-hidden="true" />
    </a>
  );
}

/** The portal's pages, then the main site; the same list in the header and in the phone menu. */
function NavLinks({ className, activeClassName, onNavigate }: { className: string; activeClassName: string; onNavigate?: () => void }) {
  const { pathname, hash } = useLocation();
  return (
    <>
      {NAV.map((n) => {
        const active = pathname === n.to && (n.hash ? hash === n.hash : hash !== '#offices');
        return (
          <Link
            key={n.label}
            to={{ pathname: n.to, hash: n.hash }}
            className={`${className} ${active ? activeClassName : ''}`}
            aria-current={active ? 'page' : undefined}
            onClick={() => {
              onNavigate?.();
              // "2027 projects" from further down the same page goes back to the top.
              if (!n.hash && pathname === n.to) window.scrollTo(0, 0);
            }}
          >
            {n.label}
          </Link>
        );
      })}
      <a href={MAIN_SITE.href} className={className}>{MAIN_SITE.label}</a>
    </>
  );
}

export function Masthead() {
  const { config, client } = usePortal();
  const menu = useRef<HTMLDialogElement>(null);
  const closeMenu = () => menu.current?.close();
  const today = useMemo(
    () => new Date().toLocaleDateString('en-PH', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }),
    [],
  );
  return (
    // "contents": the bars scroll away, and the white bar sticks for the whole page.
    <header className="contents">
      {config.buildYourOwnStrip !== false && (
        <a
          className="flex min-h-10 flex-wrap items-center justify-center gap-x-3 bg-(--color-kapwa-bg-brand-default) px-4 py-2 text-center text-xs text-white hover:bg-(--color-kapwa-bg-brand-hover) sm:text-sm"
          href={SOURCE_CODE_URL}
          target="_blank"
          rel="noopener"
        >
          <span className="font-bold">Create your own transparency portal</span>
          <span className="underline underline-offset-4">{SOURCE_CODE_URL.replace(/^https:\/\//, '')}</span>
        </a>
      )}
      <div className="bg-kapwa-brand-900 text-white">
        <div className="page flex h-9 items-center justify-between gap-4 text-xs">
          <span className="hidden sm:inline">{today}</span>
          <span className="flex items-center gap-4 whitespace-nowrap max-sm:w-full max-sm:justify-between max-sm:gap-2 max-[22.5rem]:text-[0.6875rem]">
            <Out href="https://bettergov.ph" className="hover:underline">Data from BetterGov.ph</Out>
            <Out href={NATIONAL_URL} className="hover:underline">National picture</Out>
            <Out href={`${client.base}/docs`} className="hover:underline">API</Out>
          </span>
        </div>
      </div>

      <div className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="page flex min-h-14 items-center justify-between gap-4">
          <Link to="/" className="flex min-w-0 items-center gap-3 py-2" aria-label={`${config.name}: transparency portal`}>
            {config.logo ? (
              <img src={config.logo} alt="" className="h-auto max-h-10 w-auto min-w-0" />
            ) : (
              <span className="kapwa-label-lg">{config.name}</span>
            )}
            <span className="hidden border-l border-(--color-kapwa-border-strong) pl-3 text-sm leading-tight font-semibold text-(--color-kapwa-text-support) xl:block">
              Transparency
              <br />
              Portal
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            <NavLinks
              className="rounded-md px-3 py-2 text-sm font-semibold text-(--color-kapwa-text-support) hover:text-(--color-kapwa-text-link-hover)"
              activeClassName="bg-(--color-kapwa-bg-brand-weak) text-kapwa-brand-800!"
            />
          </nav>
          <Button type="button" variant="outline" className="shrink-0 gap-2 px-3 text-sm lg:hidden" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>
            <Menu className="size-5" aria-hidden="true" /> Menu
          </Button>
        </div>
      </div>

      {/* A native modal dialog: focus trap, Esc and an inert page come with it. */}
      <dialog
        ref={menu}
        aria-labelledby="menu-h"
        className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-80 max-w-full overscroll-contain bg-white text-(--color-kapwa-text-strong)"
        onClick={(e) => e.target === e.currentTarget && closeMenu()}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-(--color-kapwa-border-weak) px-4 py-3">
            <h2 id="menu-h" className="text-base font-bold">Menu</h2>
            <Button type="button" variant="ghost" className="px-2 shadow-none" aria-label="Close menu" onClick={closeMenu}>
              <X className="size-5" aria-hidden="true" />
            </Button>
          </div>
          <nav className="min-h-0 flex-1 overflow-y-auto p-2" aria-label="Main navigation">
            <NavLinks
              className="block rounded-md px-3 py-3 text-base font-semibold hover:bg-(--color-kapwa-bg-brand-weak)"
              activeClassName="bg-(--color-kapwa-bg-brand-weak) text-kapwa-brand-800"
              onNavigate={closeMenu}
            />
          </nav>
        </div>
      </dialog>
    </header>
  );
}

const footerLink = 'text-sm text-(--color-kapwa-text-inverse-subtle) transition-colors hover:text-white';

export function Footer() {
  const { config, scope, client } = usePortal();
  const meta = scope.status === 'ready' ? scope.value.meta : null;
  const { operator } = config;
  return (
    <footer className="mt-auto bg-(--color-kapwa-bg-surface-bold) text-white">
      <div className="page pt-12 pb-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            {config.logoOnDark ? (
              <img src={config.logoOnDark} alt={operator.name} className="mb-4 h-auto max-h-12 w-auto" />
            ) : (
              <p className="kapwa-label-md mb-4">{config.name}</p>
            )}
            <p className="text-sm text-(--color-kapwa-text-inverse-subtle)">
              {shortNameOf(config)} transparency portal, run by{' '}
              {operator.url ? <a href={operator.url} className="underline underline-offset-4 hover:text-white">{operator.name}</a> : operator.name}
              {operator.email && <>, <a href={`mailto:${operator.email}`} className="underline underline-offset-4 hover:text-white">{operator.email}</a></>}
            </p>
          </div>

          <nav aria-label="This portal">
            <h2 className="kapwa-label-md mb-4">This portal</h2>
            <ul className="space-y-2">
              {NAV.map((n) => (
                <li key={n.label}><Link to={{ pathname: n.to, hash: n.hash }} className={footerLink}>{n.label}</Link></li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Data">
            <h2 className="kapwa-label-md mb-4">Data</h2>
            <ul className="space-y-2">
              <li><Out href={NATIONAL_URL} className={footerLink}>Every project, nationwide</Out></li>
              <li><Out href={`${client.base}/docs`} className={footerLink}>Budget API and MCP</Out></li>
              <li><Out href={SOURCE_CODE_URL} className={footerLink}>Fork this portal for your LGU or DPWH office</Out></li>
            </ul>
          </nav>

          <div>
            <h2 className="kapwa-label-md mb-4">Data from</h2>
            <a href="https://bettergov.ph" target="_blank" rel="noopener" className="inline-block">
              <img src="/brand/bettergov-horizontal-white.png" alt="BetterGov.ph" className="h-7 w-auto" />
            </a>
          </div>
        </div>

        <div className="mt-8 grid gap-x-8 gap-y-3 border-t border-(--color-kapwa-border-inverse)/20 pt-8 text-sm text-(--color-kapwa-text-inverse-subtle) lg:grid-cols-4">
          <p className={meta ? undefined : 'lg:col-span-4'}>
            Source: NEP FY 2027 and House Bill 10858, via the BetterGov.ph Budget API
            {meta && <>. Data built {date(meta.built_at)}.</>}
          </p>
          {meta && <p className="leading-relaxed wrap-anywhere lg:col-span-3">{meta.notice}</p>}
        </div>
      </div>
    </footer>
  );
}
