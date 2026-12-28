import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SITE } from '@/data/site';
import { services } from '@/data/services';
import { areas } from '@/data/areas';
import { Droplets, Phone, ChevronDown, Menu, X } from 'lucide-react';

const navLink = 'rounded-lg px-3 py-2 text-[15px] font-semibold text-charcoal-700 transition-colors hover:text-problue-600';

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label={`${SITE.name} home`}>
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 shadow-card">
        <Droplets className="h-5 w-5 text-aqua-400" strokeWidth={2.2} />
      </span>
      <span className="leading-tight">
        <span className={`block font-display text-[17px] font-extrabold tracking-tight ${light ? 'text-white' : 'text-navy-900'}`}>
          Benny's Plumbing
        </span>
        <span className={`block text-[11px] font-semibold uppercase tracking-[0.18em] ${light ? 'text-aqua-300' : 'text-problue-500'}`}>
          LLC · Glendale, AZ
        </span>
      </span>
    </Link>
  );
}

function CallButton({ className = '', big = false }: { className?: string; big?: boolean }) {
  return (
    <a
      href={SITE.phoneTel}
      className={`group inline-flex items-center justify-center gap-2 rounded-xl bg-aqua-500 font-semibold text-white shadow-card transition-all duration-200 hover:bg-aqua-600 hover:shadow-card-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-aqua-300 focus-visible:ring-offset-2 ${
        big ? 'px-7 py-4 text-base' : 'px-5 py-2.5 text-sm'
      } ${className}`}
    >
      <Phone className={`transition-transform duration-200 group-hover:scale-110 ${big ? 'h-5 w-5' : 'h-4 w-4'}`} />
      {big ? `Call ${SITE.phoneDisplay}` : 'Call Now'}
    </a>
  );
}

function DropLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link
      to={to}
      className="block rounded-lg px-3 py-2 text-[15px] font-medium text-charcoal-700 transition-colors hover:bg-navy-50 hover:text-problue-600"
    >
      {children}
    </Link>
  );
}

function NavDropdown({ label, columns, overview, overviewLabel }: { label: string; columns: { to: string; label: string }[]; overview: string; overviewLabel: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        className={`${navLink} inline-flex items-center gap-1`}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen(!open)}
      >
        {label}
        <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      <div
        className={`absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-3 transition-all duration-150 ${open ? 'visible opacity-100' : 'invisible opacity-0'}`}
      >
        <div className="grid grid-cols-2 gap-1 rounded-2xl border border-navy-100 bg-white p-3 shadow-card-lg">
          {columns.map((c) => (
            <DropLink key={c.to} to={c.to}>{c.label}</DropLink>
          ))}
          <div className="col-span-2 mt-1 border-t border-navy-100 pt-2">
            <DropLink to={overview}>{overviewLabel}</DropLink>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-navy-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-7.5xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          <Link to="/" className={navLink}>Home</Link>
          <Link to="/about" className={navLink}>About Us</Link>

          <NavDropdown
            label="Services"
            columns={services.map((s) => ({ to: `/${s.slug}-glendale-az`, label: s.name }))}
            overview="/services"
            overviewLabel="All Plumbing Services"
          />

          <NavDropdown
            label="Service Areas"
            columns={areas.map((a) => ({ to: `/${a.slug}`, label: `${a.name}, AZ` }))}
            overview="/service-areas"
            overviewLabel="All Service Areas"
          />

          <Link to="/contact" className={navLink}>Contact</Link>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={SITE.phoneTel} className="text-right leading-tight">
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-charcoal-500">Call us directly</span>
            <span className="block font-display text-base font-bold text-navy-900">{SITE.phoneDisplay}</span>
          </a>
          <CallButton />
        </div>

        <button
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-navy-900 lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-navy-100 bg-white px-4 pb-6 pt-2 lg:hidden">
          <nav className="flex flex-col" aria-label="Mobile navigation">
            <Link to="/" className="rounded-lg px-3 py-3 font-semibold text-charcoal-700">Home</Link>
            <Link to="/about" className="rounded-lg px-3 py-3 font-semibold text-charcoal-700">About Us</Link>
            <p className="px-3 pb-1 pt-4 text-xs font-bold uppercase tracking-wider text-charcoal-500">Services</p>
            {services.map((s) => (
              <Link key={s.slug} to={`/${s.slug}-glendale-az`} className="rounded-lg px-3 py-2.5 font-medium text-charcoal-700">{s.name}</Link>
            ))}
            <Link to="/services" className="rounded-lg px-3 py-2.5 font-semibold text-problue-600">All Plumbing Services</Link>
            <p className="px-3 pb-1 pt-4 text-xs font-bold uppercase tracking-wider text-charcoal-500">Service Areas</p>
            {areas.map((a) => (
              <Link key={a.slug} to={`/plumber-${a.slug}`} className="rounded-lg px-3 py-2.5 font-medium text-charcoal-700">{a.name}, AZ</Link>
            ))}
            <Link to="/service-areas" className="rounded-lg px-3 py-2.5 font-semibold text-problue-600">All Service Areas</Link>
            <Link to="/contact" className="rounded-lg px-3 py-3 font-semibold text-charcoal-700">Contact</Link>
          </nav>
          <CallButton big className="mt-4 w-full" />
        </div>
      )}
    </header>
  );
}

export function StickyCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-navy-100 bg-white/95 p-3 shadow-[0_-4px_20px_rgba(13,24,38,0.08)] backdrop-blur lg:hidden">
      <a
        href={SITE.phoneTel}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-aqua-500 px-6 py-4 text-base font-bold text-white shadow-card transition-colors hover:bg-aqua-600"
      >
        <Phone className="h-5 w-5" />
        Call {SITE.phoneDisplay}
      </a>
    </div>
  );
}
