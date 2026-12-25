import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Mail, Phone, X } from 'lucide-react';
import { site } from '@/config/site';
import { visibleServices } from '@/content/services';
import { cn } from '@/lib/cn';

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
}

const primaryLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'All Services', to: '/services' },
  { label: 'Emergency 24/7', to: '/emergency' },
  { label: 'Service Areas', to: '/service-areas' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact', to: '/contact' },
  { label: 'Request a Callback', to: '/request-callback' },
  { label: 'Request a Quote', to: '/request-quote' },
];

export function MobileDrawer({ open, onClose }: MobileDrawerProps) {
  const location = useLocation();

  useEffect(() => {
    onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      className="fixed inset-0 z-50 flex lg:hidden"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-ink-navy/65 backdrop-blur-sm"
        aria-hidden="true"
      />

      <div className="relative ml-auto flex h-full w-full max-w-sm flex-col bg-white shadow-elevated">
        <div className="flex items-center justify-between border-b border-ink-navy/10 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <img
              src="/brand/logo-360.png"
              alt="360 logo"
              width={36}
              height={36}
              className="h-9 w-9 object-contain"
            />
            <div>
              <p className="font-serif text-base font-bold text-ink-navy">
                {site.name.toUpperCase()}
              </p>
              <p className="text-[0.68rem] font-semibold uppercase tracking-wider text-teal-deep">
                {site.descriptor}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-ink-navy/15 text-ink-navy hover:bg-paper"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          <nav aria-label="Mobile links" className="space-y-1">
            {primaryLinks.map((item) => {
              const active =
                item.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={onClose}
                  className={cn(
                    'flex min-h-[46px] items-center justify-between rounded-xl px-3.5 py-2.5 text-base font-medium transition-colors',
                    active
                      ? 'bg-blue-mist text-teal-deep font-semibold'
                      : 'text-ink-navy hover:bg-paper',
                  )}
                >
                  <span>{item.label}</span>
                  <ChevronRight className="h-4 w-4 opacity-55" aria-hidden="true" />
                </Link>
              );
            })}
          </nav>

          <div className="mt-6 border-t border-ink-navy/10 pt-5">
            <p className="eyebrow px-2 text-teal-deep">Specialized Services</p>
            <div className="mt-2.5 space-y-1">
              {visibleServices.map((svc) => (
                <Link
                  key={svc.slug}
                  to={`/services/${svc.slug}`}
                  onClick={onClose}
                  className="flex min-h-[44px] items-center justify-between rounded-lg px-2 py-2 text-sm text-charcoal transition-colors hover:bg-paper hover:text-ink-navy"
                >
                  <span>{svc.title}</span>
                  <ChevronRight className="h-3.5 w-3.5 opacity-45" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Pinned phone & email */}
        <div className="border-t border-ink-navy/10 bg-ink-navy p-5 text-white">
          <p className="eyebrow text-teal-glow">24/7 Emergency Dispatch</p>
          <div className="mt-3 space-y-2.5">
            {site.phones.map((phone) => (
              <a
                key={phone.e164}
                href={`tel:${phone.e164}`}
                className="flex min-h-[44px] items-center gap-2.5 rounded-xl bg-red-soft px-4 py-2.5 text-sm font-semibold text-white"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {phone.label}: {phone.display}
                </span>
              </a>
            ))}
            <a
              href={`mailto:${site.email}`}
              className="flex min-h-[44px] items-center gap-2.5 rounded-xl border border-white/20 px-4 py-2 text-sm text-white/90"
            >
              <Mail className="h-4 w-4 shrink-0 text-teal-glow" aria-hidden="true" />
              <span className="truncate">{site.email}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
