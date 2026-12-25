import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, PhoneCall } from 'lucide-react';
import { getPrimaryPhone } from '@/config/site';
import { additionalRestorationServices } from '@/content/credentials';
import { getServicesByGroup, serviceGroups } from '@/content/services';
import { buildBreadcrumbSchema, buildLocalBusinessSchema } from '@/lib/seo';
import { SpotlightSection } from '@/components/fx/SpotlightSection';
import { CTABand } from '@/components/sections/CTABand';
import { ServiceCard } from '@/components/sections/ServiceCard';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import { RingMotif } from '@/components/ui/RingMotif';
import { SEO } from '@/components/ui/SEO';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function ServicesPage() {
  const primaryPhone = getPrimaryPhone();
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
  ];

  return (
    <>
      <SEO
        title="Biohazard & Restoration Services | 360 Pro"
        description="Explore all 11 IICRC-certified biohazard, trauma, hoarding, sewage, and decontamination services plus additional restoration capabilities from 360 Pro."
        path="/services"
        schemas={[buildLocalBusinessSchema(), buildBreadcrumbSchema(breadcrumbs)]}
      />

      {/* Hero */}
      <SpotlightSection className="pb-16 pt-10 sm:pb-20 sm:pt-14">
        <RingMotif size={340} variant="subtle" className="absolute -right-24 -top-12 opacity-60" />
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs items={breadcrumbs} dark />
          <div className="mt-6 max-w-3xl">
            <p className="eyebrow text-white/75">IICRC-Certified Scope</p>
            <h1 className="fluid-h1 mt-3 font-serif font-normal text-white">
              Specialized biohazard &amp;
              <span className="mt-1 block italic text-red-soft-glow">
                decontamination services.
              </span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-white/85 sm:text-lg">
              Every situation is different. Browse our core biohazard remediation and cleanup
              services below, or call dispatch 24/7 for immediate help determining the right scope.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href={`tel:${primaryPhone.e164}`} variant="primary-red" size="md">
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>Call {primaryPhone.display}</span>
              </Button>
              <Button to="/request-quote" variant="outline-light" size="md">
                Request a Quote
              </Button>
            </div>
          </div>
        </div>
      </SpotlightSection>

      {/* Two main service groups */}
      {serviceGroups.map((group, idx) => {
        const items = getServicesByGroup(group.id);
        return (
          <section
            key={group.id}
            className={idx % 2 === 1 ? 'bg-paper py-16 sm:py-24' : 'py-16 sm:py-24'}
          >
            <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
              <SectionHeading
                eyebrow={`Category 0${idx + 1}`}
                title={group.label}
                subtitle={group.description}
              />

              <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((service) => (
                  <ServiceCard key={service.slug} service={service} />
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* Additional IICRC-certified restoration row */}
      <section className="border-t border-ink-navy/10 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <SectionHeading
            eyebrow="Additional Certified Capabilities"
            title="Additional IICRC-certified"
            italicAccent="property restoration."
            subtitle="Alongside biohazard remediation, our team holds IICRC certifications across water, fire, odor, structural drying, and textile restoration. Select any capability to request a tailored quote."
          />

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {additionalRestorationServices.map((card) => (
              <Link
                key={card.slug}
                to={`/request-quote?service=${encodeURIComponent(card.slug)}`}
                className="group flex h-full flex-col justify-between rounded-card border border-ink-navy/10 bg-paper p-5 transition-all duration-300 hover:-translate-y-1 hover:border-teal/50 hover:bg-white hover:shadow-soft"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-deep">
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>IICRC Area</span>
                  </div>
                  <h3 className="mt-3 font-serif text-lg text-ink-navy group-hover:text-teal-deep">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-charcoal">{card.summary}</p>
                </div>

                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-teal-deep">
                  <span>Request quote</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABand particlesId="services-cta-particles" />
    </>
  );
}
