import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ServiceItem } from '@/content/services';
import { TiltCard } from '@/components/fx/TiltCard';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import { SiteImage } from '@/components/ui/SiteImage';

interface ServiceCardProps {
  service: ServiceItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <TiltCard className="h-full">
      <Link
        to={`/services/${service.slug}`}
        className="group relative flex h-full flex-col overflow-hidden rounded-card border border-ink-navy/10 bg-white shadow-soft transition-all duration-300 hover:-translate-y-2 hover:border-teal/60 hover:shadow-elevated"
      >
        {/* Subtle teal-to-blue top gradient accent */}
        <div
          aria-hidden="true"
          className="h-1 w-full bg-gradient-to-r from-teal-deep via-teal to-blue-subtle opacity-75 transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Image container with zoom + hover reveal overlay */}
        <div className="relative h-48 overflow-hidden">
          <SiteImage
            imageKey={service.imageKey}
            alt={`${service.title} restoration environment`}
            sizes="(max-width: 768px) 100vw, 400px"
            overlay="navy-teal"
            className="h-full w-full"
            imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          />

          <span className="absolute left-3.5 top-3.5 rounded-full bg-ink-navy/85 px-3 py-1 text-[0.68rem] font-bold tracking-[0.14em] text-white backdrop-blur-sm transition-colors duration-300 group-hover:bg-teal group-hover:text-ink-navy">
            {service.code}
          </span>

          <div className="absolute bottom-3 left-3.5 flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-ink-navy shadow-soft transition-all duration-300 group-hover:scale-105 group-hover:bg-teal group-hover:text-white">
            <ServiceIcon slug={service.slug} className="h-5 w-5" />
          </div>

          <div
            aria-hidden="true"
            className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-ink-navy/75 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-ink-navy shadow-sm">
              <span>Learn more</span>
              <ArrowRight className="h-3.5 w-3.5 text-teal-deep" />
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-teal-deep">
              {service.groupLabel}
            </p>
            <h3 className="mt-1.5 font-serif text-lg font-normal text-ink-navy transition-colors group-hover:text-teal-deep">
              {service.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-charcoal">{service.oneLiner}</p>
          </div>

          <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-deep">
            <span>View service details</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1.5"
              aria-hidden="true"
            />
          </div>
        </div>
      </Link>
    </TiltCard>
  );
}
