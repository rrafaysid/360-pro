import { Globe2, MapPin, Navigation } from 'lucide-react';
import { site } from '@/config/site';
import { cn } from '@/lib/cn';

interface MapEmbedProps {
  className?: string;
}

export function MapEmbed({ className }: MapEmbedProps) {
  const envMapUrl =
    typeof import.meta !== 'undefined' && import.meta.env?.VITE_GOOGLE_MAPS_EMBED_URL
      ? String(import.meta.env.VITE_GOOGLE_MAPS_EMBED_URL)
      : '';

  const embedUrl =
    envMapUrl ||
    (site.mapQuery
      ? `https://maps.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&t=&z=11&ie=UTF8&iwloc=&output=embed`
      : '');

  if (embedUrl) {
    return (
      <div
        className={cn(
          'overflow-hidden rounded-panel border border-ink-navy/10 bg-paper shadow-soft',
          className,
        )}
      >
        <iframe
          title={`${site.name} service area map`}
          src={embedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-72 w-full border-0 sm:h-80"
        />
      </div>
    );
  }

  // Stylized graphic fallback when mapQuery/address is pending client confirmation
  return (
    <div
      className={cn(
        'dark-grain relative overflow-hidden rounded-panel border border-ink-navy/10 bg-gradient-to-br from-ink-navy via-ink-navy-2 to-[#0d3b46] p-7 text-white shadow-soft sm:p-9',
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full border border-teal-glow/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 -top-4 h-40 w-40 rounded-full border border-dashed border-white/15"
      />
      <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-lg">
          <span className="eyebrow inline-flex items-center gap-2 text-teal-glow">
            <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
            Dispatch Coverage
          </span>
          <h3 className="fluid-h3 mt-2 font-serif text-white">
            Local Response, Nationwide U.S. &amp; International Reach
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-white/80">
            Immediate local dispatch is complemented by coordinated U.S. and international
            mobilization upon request. Exact regional hubs and street address details will appear
            here once confirmed.
          </p>
        </div>
        <div className="grid shrink-0 grid-cols-2 gap-3 sm:w-56">
          <div className="rounded-xl border border-white/15 bg-white/5 p-3.5 backdrop-blur-sm">
            <MapPin className="h-5 w-5 text-teal-glow" aria-hidden="true" />
            <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-white/90">
              Local &amp; U.S.
            </p>
            <p className="mt-0.5 text-xs text-white/65">24/7 Dispatch</p>
          </div>
          <div className="rounded-xl border border-white/15 bg-white/5 p-3.5 backdrop-blur-sm">
            <Globe2 className="h-5 w-5 text-teal-glow" aria-hidden="true" />
            <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-white/90">
              International
            </p>
            <p className="mt-0.5 text-xs text-white/65">By Request</p>
          </div>
        </div>
      </div>
    </div>
  );
}
