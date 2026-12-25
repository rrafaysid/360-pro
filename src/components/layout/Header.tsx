import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown, Menu, Phone, PhoneCall } from 'lucide-react';
import { getPrimaryPhone, site } from '@/config/site';
import { serviceGroups, visibleServices } from '@/content/services';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import { cn } from '@/lib/cn';

interface HeaderProps {
  onOpenMobileMenu: () => void;
}

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services', hasMega: true },
  { label: 'Emergency', to: '/emergency' },
  { label: 'Service Areas', to: '/service-areas' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact', to: '/contact' },
];

export function Header({ onOpenMobileMenu }: HeaderProps) {
  const location = useLocation();
  const primaryPhone = getPrimaryPhone();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const closeTimerRef = useRef<number | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMegaOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const openMega = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setMegaOpen(true);
  };

  const scheduleCloseMega = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => setMegaOpen(false), 140);
  };

  return (
    <header
      ref={headerRef}
      className={cn(
        'sticky top-0 z-40 w-full border-b transition-all duration-200',
        scrolled
          ? 'border-ink-navy/10 bg-white/98 shadow-soft md:bg-white/95 md:backdrop-blur-md'
          : 'border-ink-navy/5 bg-white',
      )}
    >
      <div
        className={cn(
          'mx-auto flex max-w-[1280px] items-center justify-between gap-2 px-3 transition-all duration-200 sm:gap-4 sm:px-6',
          scrolled ? 'py-2.5' : 'py-3',
        )}
      >
        {/* Brand lockup with exact supplied logo */}
        <Link
          to="/"
          className="group flex min-w-0 shrink items-center gap-2 rounded-lg focus-visible:outline-none sm:gap-3 lg:shrink-0"
        >
          <img
            src="/brand/logo-360.png"
            alt="360 Pro logo"
            width={48}
            height={48}
            className={cn(
              'shrink-0 object-contain transition-transform duration-300 group-hover:scale-[1.03]',
              scrolled ? 'h-9 w-9 sm:h-10 sm:w-10' : 'h-9 w-9 sm:h-11 sm:w-11',
            )}
          />
          <div className="flex min-w-0 flex-col leading-none">
            <span className="truncate font-serif text-base font-bold tracking-tight text-ink-navy sm:text-xl">
              {site.name.toUpperCase()}
            </span>
            <span className="mt-0.5 truncate text-[0.58rem] font-semibold uppercase tracking-[0.08em] text-teal-deep sm:text-[0.68rem] sm:tracking-[0.14em]">
              {site.descriptor}
            </span>
          </div>
          <span className="sr-only">Home</span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          {navLinks.map((item) => {
            const isActive =
              item.to === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.to);

            if (item.hasMega) {
              return (
                <div
                  key={item.to}
                  className="relative"
                  onMouseEnter={openMega}
                  onMouseLeave={scheduleCloseMega}
                >
                  <div className="flex items-center">
                    <Link
                      to={item.to}
                      data-active={isActive}
                      className={cn(
                        'nav-link-underline inline-flex items-center gap-1 whitespace-nowrap px-2 py-2 text-[0.82rem] font-medium transition-colors xl:px-2.5 xl:text-sm',
                        isActive ? 'text-teal-deep' : 'text-ink-navy hover:text-teal-deep',
                      )}
                    >
                      <span>{item.label}</span>
                    </Link>
                    <button
                      type="button"
                      aria-expanded={megaOpen}
                      aria-controls="services-mega-menu"
                      aria-label="Toggle Services menu"
                      onClick={() => setMegaOpen((prev) => !prev)}
                      className="inline-flex h-8 w-5 items-center justify-center rounded text-ink-navy/70 transition-colors hover:text-teal-deep"
                    >
                      <ChevronDown
                        className={cn(
                          'h-3.5 w-3.5 transition-transform duration-200',
                          megaOpen && 'rotate-180',
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={item.to}
                to={item.to}
                data-active={isActive}
                className={cn(
                  'nav-link-underline whitespace-nowrap px-2 py-2 text-[0.82rem] font-medium transition-colors xl:px-2.5 xl:text-sm',
                  isActive ? 'text-teal-deep' : 'text-ink-navy hover:text-teal-deep',
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Right CTAs */}
        <div className="hidden shrink-0 items-center gap-2 lg:flex xl:gap-2.5">
          <Link
            to="/request-callback"
            className="btn-fill-sweep inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-xl border border-ink-navy/20 px-3.5 py-2 text-xs font-semibold text-ink-navy transition-colors hover:border-ink-navy xl:px-4 xl:text-sm"
          >
            Request a Callback
          </Link>
          <a
            href={`tel:${primaryPhone.e164}`}
            className="group relative inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-red-soft px-4 py-2 text-xs font-semibold text-white shadow-red-glow transition-all duration-200 hover:bg-red-soft-dark active:scale-[0.97] xl:px-5 xl:text-sm"
          >
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-white" />
            </span>
            <PhoneCall className="h-4 w-4" aria-hidden="true" />
            <span>Call 24/7</span>
          </a>
        </div>

        {/* Mobile Quick Call + Menu */}
        <div className="flex shrink-0 items-center gap-1.5 lg:hidden">
          <a
            href={`tel:${primaryPhone.e164}`}
            aria-label={`Call 24/7 at ${primaryPhone.display}`}
            className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-full bg-red-soft px-3 py-2 text-xs font-semibold text-white shadow-sm active:scale-95"
          >
            <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Call 24/7</span>
          </a>
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-ink-navy/15 bg-paper text-ink-navy transition-colors hover:border-teal-deep hover:text-teal-deep active:scale-95"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Desktop Mega Menu */}
      {megaOpen && (
        <div
          id="services-mega-menu"
          onMouseEnter={openMega}
          onMouseLeave={scheduleCloseMega}
          className="absolute left-0 right-0 top-full hidden border-b border-ink-navy/10 bg-white shadow-elevated lg:block"
        >
          <div className="mx-auto max-w-[1280px] px-6 py-7">
            <div className="grid grid-cols-12 gap-8">
              {serviceGroups.map((group) => {
                const items = visibleServices.filter((s) => s.group === group.id);
                return (
                  <div key={group.id} className="col-span-5">
                    <p className="eyebrow text-teal-deep">{group.label}</p>
                    <p className="mt-1 text-xs text-charcoal">{group.description}</p>
                    <div className="mt-4 grid grid-cols-1 gap-1.5">
                      {items.map((svc) => (
                        <Link
                          key={svc.slug}
                          to={`/services/${svc.slug}`}
                          onClick={() => setMegaOpen(false)}
                          className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-paper"
                        >
                          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-mist text-ink-navy transition-colors group-hover:bg-teal group-hover:text-white">
                            <ServiceIcon slug={svc.slug} className="h-5 w-5" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-ink-navy transition-colors group-hover:text-teal-deep">
                              {svc.title}
                            </p>
                            <p className="line-clamp-1 text-xs text-charcoal">{svc.oneLiner}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              })}

              <div className="col-span-2 flex flex-col justify-between rounded-card bg-ink-navy p-5 text-white">
                <div>
                  <span className="eyebrow text-teal-glow">24/7 Dispatch</span>
                  <h3 className="mt-2 font-serif text-lg leading-snug text-white">
                    Need help deciding?
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-white/75">
                    Every situation is unique. Speak directly with dispatch for calm guidance.
                  </p>
                </div>
                <div className="mt-5 space-y-2.5">
                  <Link
                    to="/services"
                    onClick={() => setMegaOpen(false)}
                    className="inline-flex w-full items-center justify-between rounded-xl bg-white/10 px-3.5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                  >
                    <span>All Services</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/request-quote"
                    onClick={() => setMegaOpen(false)}
                    className="inline-flex w-full items-center justify-between rounded-xl bg-teal px-3.5 py-2.5 text-xs font-semibold text-ink-navy transition-colors hover:bg-teal-glow"
                  >
                    <span>Request a Quote</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
