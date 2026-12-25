import { EyeOff, FileCheck2, HeartHandshake, ShieldCheck } from 'lucide-react';
import { site } from '@/config/site';
import { companyValues } from '@/content/company';
import { buildBreadcrumbSchema, buildLocalBusinessSchema } from '@/lib/seo';
import { MotionReveal } from '@/components/fx/MotionReveal';
import { SpotlightSection } from '@/components/fx/SpotlightSection';
import { CredentialsGrid } from '@/components/sections/CredentialsGrid';
import { CTABand } from '@/components/sections/CTABand';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import { RingMotif } from '@/components/ui/RingMotif';
import { SEO } from '@/components/ui/SEO';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SiteImage } from '@/components/ui/SiteImage';

const valueIcons = {
  HeartHandshake,
  EyeOff,
  ShieldCheck,
  FileCheck2,
};

export function AboutPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
  ];

  return (
    <>
      <SEO
        title="About 360 Pro | IICRC-Certified Remediation & Restoration"
        description="Learn about 360 Pro, the IICRC-certified biohazard remediation and property restoration service of 360 Brokers LLC. Calm, discreet, 24/7 support."
        path="/about"
        schemas={[buildLocalBusinessSchema(), buildBreadcrumbSchema(breadcrumbs)]}
      />

      {/* Page Hero */}
      <SpotlightSection className="pb-16 pt-10 sm:pb-20 sm:pt-14">
        <RingMotif size={360} variant="subtle" className="absolute -right-24 -top-16 opacity-60" />
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs items={breadcrumbs} dark />
          <div className="mt-6 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow text-white/75">About {site.name}</p>
              <h1 className="fluid-h1 mt-3 font-serif font-normal text-white">
                Calm authority when
                <span className="mt-1 block italic text-red-soft-glow">
                  a property faces the unexpected.
                </span>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
                {site.name} is the biohazard remediation, trauma cleanup, and structural restoration
                division of {site.parent}. We exist to take an overwhelming physical burden off
                families, property managers, and organizations with clinical precision and steady
                human respect.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button to="/services" variant="teal" size="md">
                  Explore Our Services
                </Button>
                <Button to="/request-quote" variant="outline-light" size="md">
                  Request a Quote
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-panel border border-white/15 shadow-elevated">
                <SiteImage
                  imageKey="about-team"
                  alt="360 Pro certified remediation specialists in protective gear"
                  sizes="(max-width: 1024px) 100vw, 520px"
                  overlay="navy-teal"
                  className="aspect-[16/11] w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </SpotlightSection>

      {/* Company Story (No owner name or bio) */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Our Purpose"
                title="Built around safety,"
                italicAccent="dignity, and thorough care."
              />
            </div>
            <div className="space-y-5 text-base leading-relaxed text-charcoal lg:col-span-7">
              <p>
                When a traumatic incident, unattended passing, sewage flood, or biological
                contamination occurs inside a home or workplace, ordinary cleaning crews are not the
                answer. Biological fluids, microbial hazards, and deep odors move behind baseboards,
                beneath subfloors, and into drywall cavities.
              </p>
              <p>
                As part of the {site.parent} family, {site.name} approaches every assignment with
                two equal commitments: disciplined IICRC-certified technical remediation and deep
                respect for the people affected. We listen carefully, arrive prepared, keep client
                privacy protected, and document our work clearly so property owners and facilities
                can move forward safely.
              </p>
              <p>
                Whether answering a late-night call from an out-of-state family or coordinating
                multi-site restoration for a commercial portfolio, our dispatch line remains open
                24 hours a day, 365 days a year.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <SectionHeading
            eyebrow="How We Serve"
            title="Four values guiding"
            italicAccent="every response."
            align="center"
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {companyValues.map((value, idx) => {
              const Icon = valueIcons[value.iconName];
              return (
                <MotionReveal key={value.title} delay={idx * 0.06}>
                  <div className="group flex h-full flex-col rounded-card border border-ink-navy/10 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-teal/45 hover:shadow-elevated">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-mist text-teal-deep transition-all duration-300 group-hover:rotate-3 group-hover:bg-teal group-hover:text-white">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-serif text-xl text-ink-navy">{value.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-charcoal">
                      {value.description}
                    </p>
                  </div>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Full IICRC Credentials Block */}
      <CredentialsGrid />

      <CTABand particlesId="about-cta-particles" />
    </>
  );
}
