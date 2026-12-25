import { Globe2, MapPin, PhoneCall, Truck } from 'lucide-react';
import { getPrimaryPhone, site } from '@/config/site';
import { buildBreadcrumbSchema, buildLocalBusinessSchema } from '@/lib/seo';
import { SpotlightSection } from '@/components/fx/SpotlightSection';
import { AreaChips } from '@/components/sections/AreaChips';
import { CTABand } from '@/components/sections/CTABand';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import { RingMotif } from '@/components/ui/RingMotif';
import { SEO } from '@/components/ui/SEO';

export function ServiceAreasPage() {
  const primaryPhone = getPrimaryPhone();
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Service Areas', path: '/service-areas' },
  ];

  return (
    <>
      <SEO
        title="Service Areas | Local, Nationwide & International | 360 Pro"
        description="360 Pro provides local 24/7 emergency biohazard remediation along with nationwide U.S. and international mobilization by request."
        path="/service-areas"
        schemas={[buildLocalBusinessSchema(), buildBreadcrumbSchema(breadcrumbs)]}
      />

      <SpotlightSection className="pb-16 pt-10 sm:pb-20 sm:pt-14">
        <RingMotif size={340} variant="subtle" className="absolute -right-24 -top-12 opacity-60" />
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs items={breadcrumbs} dark />
          <div className="mt-6 max-w-3xl">
            <p className="eyebrow text-white/75">Where We Serve</p>
            <h1 className="fluid-h1 mt-3 font-serif font-normal text-white">
              Local dispatch, backed by
              <span className="mt-1 block italic text-red-soft-glow">
                nationwide &amp; international reach.
              </span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-white/85 sm:text-lg">
              Whether your property is close to our primary dispatch hub or requires coordinated
              out-of-area mobilization across the United States or internationally, call 24/7 to
              confirm availability.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href={`tel:${primaryPhone.e164}`} variant="primary-red" size="md">
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>Call {primaryPhone.display}</span>
              </Button>
              <Button to="/request-callback" variant="outline-light" size="md">
                Request a Callback
              </Button>
            </div>
          </div>
        </div>
      </SpotlightSection>

      {/* Tiers + Local Chips + Map */}
      <AreaChips showFullCta={false} />

      {/* Out-of-area mobilization detail */}
      <section className="bg-paper py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-card border border-ink-navy/10 bg-white p-6 shadow-soft">
              <MapPin className="h-6 w-6 text-teal-deep" aria-hidden="true" />
              <h2 className="mt-4 font-serif text-xl text-ink-navy">Local Priority Dispatch</h2>
              <p className="mt-2 text-sm leading-relaxed text-charcoal">
                {site.localAreas.length > 0
                  ? `Dedicated local response covering ${site.localAreas.join(', ')}.`
                  : 'Primary local response area details are pending final confirmation. Call 24/7 to confirm immediate local crew availability for your address.'}
              </p>
            </div>

            <div className="rounded-card border border-ink-navy/10 bg-white p-6 shadow-soft">
              <Truck className="h-6 w-6 text-teal-deep" aria-hidden="true" />
              <h2 className="mt-4 font-serif text-xl text-ink-navy">Nationwide U.S. Mobilization</h2>
              <p className="mt-2 text-sm leading-relaxed text-charcoal">
                For large commercial buildings, multi-site property groups, or specialized trauma
                assignments outside our immediate radius, our team coordinates nationwide travel
                and logistics.
              </p>
            </div>

            <div className="rounded-card border border-ink-navy/10 bg-white p-6 shadow-soft">
              <Globe2 className="h-6 w-6 text-teal-deep" aria-hidden="true" />
              <h2 className="mt-4 font-serif text-xl text-ink-navy">International By Request</h2>
              <p className="mt-2 text-sm leading-relaxed text-charcoal">
                International assignments and specialized property remediation requests are
                coordinated directly with estate representatives, corporate security, or property
                owners.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTABand particlesId="areas-cta-particles" />
    </>
  );
}
