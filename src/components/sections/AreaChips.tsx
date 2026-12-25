import { Globe2, MapPin, Truck } from 'lucide-react';
import { site } from '@/config/site';
import { Button } from '@/components/ui/Button';
import { MapEmbed } from '@/components/ui/MapEmbed';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function AreaChips({ showFullCta = true }: { showFullCta?: boolean }) {
  const tiers = [
    {
      icon: MapPin,
      title: 'Local Rapid Dispatch',
      description:
        site.localAreas.length > 0
          ? 'Immediate local coverage across our primary service communities listed below.'
          : 'Direct local dispatch answered 24/7. Specific regional service cities will be listed here once confirmed.',
    },
    {
      icon: Truck,
      title: 'Nationwide (U.S.)',
      description:
        'Coordinated multi-state mobilization for commercial portfolios, property managers, and complex assignments.',
    },
    {
      icon: Globe2,
      title: 'International (By Request)',
      description:
        'Specialized remediation consultation and mobilization outside the U.S. arranged directly by request.',
    },
  ];

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Service Reach"
            title="Local readiness with"
            italicAccent="national & international reach."
            subtitle="Wherever a sensitive property incident occurs, call our dispatch team to confirm immediate arrival or mobilized support."
          />
          {showFullCta && (
            <Button to="/service-areas" variant="outline-dark" size="md" className="shrink-0">
              Explore Service Areas
            </Button>
          )}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {tiers.map((tier) => {
            const Icon = tier.icon;
            return (
              <div
                key={tier.title}
                className="group rounded-card border border-ink-navy/10 bg-paper p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal/40 hover:bg-white hover:shadow-soft"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-mist text-teal-deep transition-colors group-hover:bg-teal group-hover:text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-serif text-xl text-ink-navy">{tier.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal">{tier.description}</p>
              </div>
            );
          })}
        </div>

        {site.localAreas.length > 0 && (
          <div className="mt-8 rounded-card border border-ink-navy/10 bg-white p-6 shadow-soft">
            <p className="eyebrow text-teal-deep">Local Coverage Areas</p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {site.localAreas.map((area) => (
                <span
                  key={area}
                  className="inline-flex items-center rounded-full border border-ink-navy/15 bg-paper px-4 py-1.5 text-sm font-medium text-ink-navy transition-colors duration-200 hover:border-teal hover:bg-teal hover:text-white"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        )}

        <MapEmbed className="mt-8" />
      </div>
    </section>
  );
}
