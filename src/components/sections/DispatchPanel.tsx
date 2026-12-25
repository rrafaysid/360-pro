import { CheckCircle2, PhoneCall } from 'lucide-react';
import { site } from '@/config/site';

const highlights = [
  'Certified technicians',
  'Discreet service',
  'Documented process',
  'Local, national & international reach',
];

export function DispatchPanel() {
  return (
    <section aria-label="24/7 Dispatch summary" className="relative z-20 mx-auto max-w-[1280px] px-4 sm:px-6 lg:-mt-14">
      <div className="rounded-panel border border-ink-navy/10 bg-white p-5 shadow-elevated sm:p-7 lg:bg-white/95 lg:backdrop-blur-md">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-teal-deep">
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-teal-deep" />
              </span>
              <span>Live 24/7 Dispatch</span>
            </div>

            <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
              {site.phones.map((phone) => (
                <a
                  key={phone.e164}
                  href={`tel:${phone.e164}`}
                  className="group inline-flex items-center gap-2.5 font-serif text-2xl font-bold text-ink-navy transition-colors hover:text-red-soft sm:text-3xl"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-red-soft/10 text-red-soft transition-colors group-hover:bg-red-soft group-hover:text-white">
                    <PhoneCall className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>{phone.display}</span>
                </a>
              ))}
            </div>
          </div>

          <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:gap-x-8 lg:gap-y-2">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm font-medium text-ink-navy">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-deep" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
