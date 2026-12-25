import { Mail, Phone } from 'lucide-react';
import { site } from '@/config/site';

export function UtilityBar() {
  return (
    <div className="hidden border-b border-white/10 bg-ink-navy text-xs text-white/85 md:block">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-6 py-2">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-glow opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-teal-glow" />
          </span>
          <span className="font-medium tracking-wide text-white">
            Dispatch open &middot; 24/7/365
          </span>
          <span className="text-white/35" aria-hidden="true">
            |
          </span>
          <span className="text-white/75">Local, Nationwide U.S. &amp; International by Request</span>
        </div>

        <div className="flex items-center gap-5">
          {site.phones.map((phone) => (
            <a
              key={phone.e164}
              href={`tel:${phone.e164}`}
              className="inline-flex items-center gap-1.5 font-semibold text-white transition-colors hover:text-teal-glow"
            >
              <Phone className="h-3.5 w-3.5 text-teal-glow" aria-hidden="true" />
              <span>
                {phone.label}: {phone.display}
              </span>
            </a>
          ))}
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-1.5 text-white/80 transition-colors hover:text-teal-glow"
          >
            <Mail className="h-3.5 w-3.5 text-teal-glow" aria-hidden="true" />
            <span>{site.email}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
