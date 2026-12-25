import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { formatAddress, getPrimaryPhone, site } from '@/config/site';
import { certificationsStrip } from '@/content/credentials';
import { visibleServices } from '@/content/services';
import { RingMotif } from '@/components/ui/RingMotif';
import { ParticlesBackground } from '@/components/fx/ParticlesBackground';
import { SocialLinks } from './SocialLinks';

export function Footer() {
  const primaryPhone = getPrimaryPhone();
  const addressText = formatAddress(site.address);
  const currentYear = new Date().getFullYear();

  return (
    <footer className="cv-auto dark-grain relative overflow-hidden bg-ink-navy text-white">
      <ParticlesBackground id="footer-particles" density="band" className="opacity-35" />

      {/* Faint decorative 360 ring watermark */}
      <RingMotif
        size={460}
        variant="subtle"
        className="absolute -bottom-36 -right-24 opacity-40"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 pb-28 pt-14 sm:px-6 lg:pb-12 lg:pt-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src="/brand/logo-360.png"
                alt="360 logo"
                width={48}
                height={48}
                className="h-12 w-12 rounded-full bg-white/95 p-0.5 object-contain"
              />
              <div>
                <p className="font-serif text-xl font-bold tracking-tight text-white">
                  {site.name.toUpperCase()}
                </p>
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-teal-glow">
                  {site.descriptor} &middot; {site.parent}
                </p>
              </div>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
              {site.tagline} Calm, IICRC-certified biohazard remediation, trauma cleanup, and
              structural restoration for families, property managers, and organizations.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-teal/35 bg-teal/10 px-3.5 py-1.5 text-xs font-medium text-teal-glow">
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>IICRC-Certified in 8 Disciplines</span>
            </div>

            <SocialLinks dark className="mt-5" />
          </div>

          {/* Services column */}
          <div className="lg:col-span-3">
            <h3 className="eyebrow text-teal-glow">Services</h3>
            <ul className="mt-4 space-y-2">
              {visibleServices.slice(0, 6).map((svc) => (
                <li key={svc.slug}>
                  <Link
                    to={`/services/${svc.slug}`}
                    className="group inline-flex items-center gap-1.5 text-sm text-white/75 transition-colors hover:text-white"
                  >
                    <ArrowRight
                      className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                    <span>{svc.shortTitle}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-glow hover:underline"
                >
                  <span>View all {visibleServices.length} services</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Service Areas & Company */}
          <div className="lg:col-span-2">
            <h3 className="eyebrow text-teal-glow">Company</h3>
            <ul className="mt-4 space-y-2">
              {[
                { label: 'About Us', to: '/about' },
                { label: 'Emergency 24/7', to: '/emergency' },
                { label: 'Service Areas', to: '/service-areas' },
                { label: 'FAQ', to: '/faq' },
                { label: 'Request a Quote', to: '/request-quote' },
                { label: 'Contact', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-1.5 text-sm text-white/75 transition-colors hover:text-white"
                  >
                    <ArrowRight
                      className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 24/7 Dispatch */}
          <div className="lg:col-span-3">
            <h3 className="eyebrow text-teal-glow">24/7 Dispatch</h3>
            <div className="mt-4 space-y-3 text-sm text-white/80">
              {site.phones.map((phone) => (
                <a
                  key={phone.e164}
                  href={`tel:${phone.e164}`}
                  className="flex items-center gap-2.5 font-semibold text-white transition-colors hover:text-teal-glow"
                >
                  <Phone className="h-4 w-4 shrink-0 text-teal-glow" aria-hidden="true" />
                  <span>
                    {phone.label}: {phone.display}
                  </span>
                </a>
              ))}
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-2.5 text-white/80 transition-colors hover:text-teal-glow"
              >
                <Mail className="h-4 w-4 shrink-0 text-teal-glow" aria-hidden="true" />
                <span className="break-all">{site.email}</span>
              </a>
              <p className="flex items-start gap-2.5 text-white/70">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-glow" aria-hidden="true" />
                <span>
                  {addressText
                    ? addressText
                    : 'Local response plus nationwide U.S. and international mobilization by request.'}
                </span>
              </p>
              <p className="text-xs text-white/60">{site.hours}</p>
            </div>
          </div>
        </div>

        {/* Footer quick action bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-panel border border-red-soft/25 bg-ink-navy-2/85 p-5 sm:flex-row sm:items-center">
          <div>
            <p className="font-serif text-lg text-white">
              Need <span className="italic text-red-soft-glow">immediate support?</span>
            </p>
            <p className="text-xs text-white/75">
              Speak directly with our 24/7 dispatch team—day, night, weekends, and holidays.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`tel:${primaryPhone.e164}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-red-soft px-5 py-2.5 text-sm font-semibold text-white shadow-red-glow transition-colors hover:bg-red-soft-dark"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call 24/7</span>
            </a>
            <Link
              to="/request-callback"
              className="inline-flex min-h-[44px] items-center rounded-xl border border-white/35 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
            >
              Request Callback
            </Link>
          </div>
        </div>

        {/* Certification Badges */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <div className="inline-block rounded-xl bg-white px-4 py-2.5 shadow-sm">
            <img
              src={certificationsStrip.assetPath}
              alt={certificationsStrip.assetAlt}
              width={480}
              height={160}
              loading="lazy"
              className="h-12 w-auto object-contain sm:h-14"
            />
          </div>
          <p className="text-xs text-white/70">{certificationsStrip.caption}</p>
        </div>

        {/* Legal & Disclaimers (marked for client/legal review) */}
        <div className="mt-8 space-y-3 border-t border-white/10 pt-6 text-xs leading-relaxed text-white/55">
          <p>
            Disclaimers (for client/legal review): Arrival and response times vary by location,
            weather, scene clearance, and crew availability. Insurance coverage varies by policy and
            carrier; {site.name} and {site.parent} are not insurance adjusters and cannot guarantee
            coverage. Content on this site is informational only and does not constitute medical or
            legal advice. IICRC-certified in good standing in the eight areas listed; no implied
            IICRC endorsement. If anyone is in immediate physical danger, call 911 first.
          </p>
          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-white/65">
              &copy; {currentYear} {site.parent} &middot; {site.name}. All rights reserved.
              {site.sisterSite.url ? (
                <>
                  {' '}
                  &middot;{' '}
                  <a
                    href={site.sisterSite.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-teal-glow hover:underline"
                  >
                    Visit {site.sisterSite.name}
                  </a>
                </>
              ) : null}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/privacy" className="hover:text-white">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-white">
                Terms of Use
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
