import { visibleServices } from '@/content/services';
import { buildLocalBusinessSchema } from '@/lib/seo';
import { DispatchPanel } from '@/components/sections/DispatchPanel';
import { Hero } from '@/components/sections/Hero';
import { HomeBelowFold } from '@/components/sections/HomeBelowFold';
import { ServiceCard } from '@/components/sections/ServiceCard';
import { TrustStrip } from '@/components/sections/TrustStrip';
import { Button } from '@/components/ui/Button';
import { SEO } from '@/components/ui/SEO';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function HomePage() {
  return (
    <>
      <SEO
        title="360 Pro | Certified Biohazard Cleanup & Restoration 24/7"
        description="IICRC-certified biohazard remediation, trauma and crime scene cleanup, and property restoration by 360 Brokers LLC. Discreet 24/7 dispatch: (888) 304-8808."
        path="/"
        schemas={[buildLocalBusinessSchema()]}
      />

      {/* 1. Hero */}
      <Hero />

      {/* 2. Floating Glass Dispatch Panel */}
      <DispatchPanel />

      {/* 3. Trust Strip */}
      <TrustStrip />

      {/* 4. Services Grid (10 visible services; horizontal scroll-snap on small mobile, grid sm+) */}
      <section className="cv-auto pb-16 pt-4 sm:pb-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Specialized Remediation"
              title="Comprehensive biohazard &"
              italicAccent="property restoration services."
              subtitle="Every assignment is handled calmly and methodically—from sensitive residential trauma scenes to commercial decontamination."
            />
            <Button to="/services" variant="outline-dark" size="md" className="shrink-0">
              View All Services
            </Button>
          </div>

          <div className="no-scrollbar -mx-4 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
            {visibleServices.map((service) => (
              <div
                key={service.slug}
                className="w-[82vw] max-w-sm shrink-0 snap-start sm:w-auto sm:max-w-none"
              >
                <ServiceCard service={service} />
              </div>
            ))}
          </div>

          <p className="mt-2 text-center text-xs text-charcoal sm:hidden">
            Swipe horizontally to browse all {visibleServices.length} specialized services
          </p>
        </div>
      </section>

      {/* 5–13 Below-the-fold sections */}
      <HomeBelowFold />
    </>
  );
}
