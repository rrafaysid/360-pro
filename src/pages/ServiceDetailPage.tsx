import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  HeartHandshake,
  LifeBuoy,
  PhoneCall,
  ShieldCheck,
} from 'lucide-react';
import { getPrimaryPhone, site } from '@/config/site';
import { getServiceBySlug, visibleServices } from '@/content/services';
import { buildBreadcrumbSchema, buildFAQPageSchema, buildServiceSchema } from '@/lib/seo';
import { QuoteForm } from '@/components/forms/QuoteForm';
import { SpotlightSection } from '@/components/fx/SpotlightSection';
import { FAQAccordion } from '@/components/sections/FAQAccordion';
import { ServiceCard } from '@/components/sections/ServiceCard';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import { RingMotif } from '@/components/ui/RingMotif';
import { SEO } from '@/components/ui/SEO';
import { SiteImage } from '@/components/ui/SiteImage';
import { NotFoundPage } from './NotFoundPage';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = getServiceBySlug(slug);
  const primaryPhone = getPrimaryPhone();

  if (!service) {
    return <NotFoundPage />;
  }

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: service.title, path: `/services/${service.slug}` },
  ];

  const related = service.relatedSlugs
    .map((rel) => getServiceBySlug(rel))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const fallbackRelated =
    related.length > 0
      ? related
      : visibleServices.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <SEO
        title={service.seoTitle}
        description={service.seoDescription}
        path={`/services/${service.slug}`}
        schemas={[
          buildServiceSchema(service),
          buildBreadcrumbSchema(breadcrumbs),
          ...(service.faqs.length > 0 ? [buildFAQPageSchema(service.faqs)] : []),
        ]}
      />

      {/* Image Hero */}
      <SpotlightSection className="relative pb-16 pt-10 sm:pb-20 sm:pt-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <SiteImage
            imageKey={service.imageKey}
            alt={`${service.title} service hero`}
            priority
            sizes="100vw"
            overlay="none"
            className="h-full w-full opacity-28"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-ink-navy/95 via-ink-navy/85 to-[#0b333d]/85" />
        </div>

        <RingMotif size={340} variant="subtle" className="absolute -right-24 -top-10 opacity-60" />

        <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs items={breadcrumbs} dark />

          <div className="mt-6 max-w-3xl">
            <span className="eyebrow inline-flex items-center gap-2 text-red-soft-glow">
              <span>{service.code}</span>
              <span>&middot;</span>
              <span>{service.groupLabel}</span>
            </span>

            <h1 className="fluid-h1 mt-3 font-serif font-normal text-white">
              {service.title}
            </h1>

            <p className="mt-5 text-base leading-relaxed text-white/85 sm:text-lg">
              {service.heroPromise}
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <Button href={`tel:${primaryPhone.e164}`} variant="primary-red" size="lg">
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>Call {primaryPhone.display}</span>
              </Button>
              <Button to="/request-callback" variant="outline-light" size="lg">
                Request a Callback
              </Button>
            </div>
          </div>
        </div>
      </SpotlightSection>

      {/* Main Content + Sticky Sidebar */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Main Column */}
            <div className="space-y-12 lg:col-span-8">
              {/* Optional compassionate support card when configured */}
              {service.crisisSupport && (
                <aside
                  aria-label="Immediate emotional support resources"
                  className="rounded-panel border border-teal/35 bg-blue-mist/70 p-6 sm:p-7"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-deep text-white">
                      <LifeBuoy className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="font-serif text-xl text-ink-navy">
                        {service.crisisSupport.heading}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-ink">
                        {service.crisisSupport.body}
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <a
                          href={`tel:${service.crisisSupport.lifelineNumber}`}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-ink-navy px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-deep"
                        >
                          <PhoneCall className="h-4 w-4" aria-hidden="true" />
                          <span>{service.crisisSupport.lifelineLabel}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </aside>
              )}

              {/* Overview */}
              <div>
                <p className="eyebrow text-teal-deep">Overview</p>
                <h2 className="fluid-h2 mt-2 font-serif text-ink-navy">
                  Calm, certified care for {service.shortTitle.toLowerCase()}
                </h2>
                <div className="mt-5 space-y-4 text-base leading-relaxed text-charcoal">
                  {service.overviewParagraphs.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              </div>

              {/* Featured visual */}
              <div className="overflow-hidden rounded-panel shadow-soft">
                <SiteImage
                  imageKey={service.imageKey}
                  alt={`${service.title} — clean, dignified remediation environment`}
                  sizes="(max-width: 1024px) 100vw, 800px"
                  overlay="navy-teal"
                  className="aspect-[16/9] w-full"
                />
              </div>

              {/* What this service covers */}
              <div className="rounded-panel border border-ink-navy/10 bg-paper p-6 sm:p-8">
                <h2 className="fluid-h3 font-serif text-ink-navy">What this service covers</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal">
                  {service.coversIntro}
                </p>
                <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {service.coversItems.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-teal-deep"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Our Process */}
              <div>
                <p className="eyebrow text-teal-deep">Step-by-Step</p>
                <h2 className="fluid-h2 mt-2 font-serif text-ink-navy">Our process</h2>
                <div className="mt-6 space-y-4">
                  {service.processSteps.map((step, idx) => (
                    <div
                      key={step.title}
                      className="flex gap-4 rounded-card border border-ink-navy/10 bg-white p-5 shadow-soft"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink-navy font-serif text-sm font-bold text-teal-glow">
                        0{idx + 1}
                      </span>
                      <div>
                        <h3 className="font-serif text-lg text-ink-navy">{step.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-charcoal">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* When to call us */}
              <div>
                <h2 className="fluid-h3 font-serif text-ink-navy">When to call us</h2>
                <p className="mt-2.5 text-base leading-relaxed text-charcoal">
                  {service.whenToCallIntro}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {service.whenToCallScenarios.map((scenario) => (
                    <li
                      key={scenario}
                      className="flex items-start gap-3 rounded-xl border border-ink-navy/10 bg-paper px-4 py-3 text-sm text-ink"
                    >
                      <ArrowRight
                        className="mt-0.5 h-4 w-4 shrink-0 text-teal-deep"
                        aria-hidden="true"
                      />
                      <span>{scenario}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Discretion & compassion note + IICRC badge */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-card border border-ink-navy/10 bg-paper p-6">
                  <div className="flex items-center gap-2.5 text-teal-deep">
                    <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                    <h2 className="font-serif text-lg text-ink-navy">
                      Discretion &amp; compassion
                    </h2>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal">
                    {service.discretionNote}
                  </p>
                </div>

                <div className="rounded-card border border-ink-navy/10 bg-ink-navy p-6 text-white">
                  <div className="flex items-center gap-2.5 text-teal-glow">
                    <Award className="h-5 w-5" aria-hidden="true" />
                    <h2 className="font-serif text-lg text-white">IICRC-Certified Scope</h2>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-white/80">
                    360 Pro is IICRC-certified in good standing across eight restoration and
                    remediation disciplines, including Trauma &amp; Crime Scene, Odor Control, and
                    Microbial Remediation.
                  </p>
                  <Link
                    to="/about"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-teal-glow hover:underline"
                  >
                    <span>View all 8 certified areas</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* Service FAQs */}
              {service.faqs.length > 0 && (
                <div>
                  <p className="eyebrow text-teal-deep">Common Questions</p>
                  <h2 className="fluid-h2 mt-2 font-serif text-ink-navy">
                    Questions about {service.shortTitle.toLowerCase()}
                  </h2>
                  <FAQAccordion items={service.faqs} defaultOpenIndex={0} className="mt-6" />
                </div>
              )}
            </div>

            {/* Sticky Sidebar on Desktop */}
            <aside className="lg:col-span-4">
              <div className="space-y-6 lg:sticky lg:top-28">
                <div className="rounded-panel border border-red-soft/30 bg-ink-navy p-6 text-white shadow-elevated">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-red-soft-glow">
                    <span className="h-2 w-2 rounded-full bg-red-soft-glow" aria-hidden="true" />
                    <span>Get Help Now &middot; 24/7</span>
                  </div>
                  <h2 className="mt-2 font-serif text-2xl text-white">
                    Speak directly with dispatch
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-white/80">
                    Every situation is different. Call us for immediate guidance or request a
                    tailored scope below.
                  </p>

                  <div className="mt-5 space-y-2.5">
                    {site.phones.map((phone) => (
                      <Button
                        key={phone.e164}
                        href={`tel:${phone.e164}`}
                        variant="primary-red"
                        size="md"
                        className="w-full"
                      >
                        <PhoneCall className="h-4 w-4" aria-hidden="true" />
                        <span>
                          {phone.label}: {phone.display}
                        </span>
                      </Button>
                    ))}
                    <Button to="/request-callback" variant="outline-light" size="md" className="w-full">
                      Request a Callback
                    </Button>
                  </div>

                  <div className="mt-5 flex items-start gap-2.5 border-t border-white/10 pt-4 text-xs text-white/75">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal-glow" aria-hidden="true" />
                    <span>
                      Discreet residential &amp; commercial response. No online pricing guesswork—we
                      review every scope clearly.
                    </span>
                  </div>
                </div>

                <div className="rounded-card border border-ink-navy/10 bg-paper p-5">
                  <p className="eyebrow text-teal-deep">All Services</p>
                  <ul className="mt-3 space-y-1">
                    {visibleServices.map((item) => (
                      <li key={item.slug}>
                        <Link
                          to={`/services/${item.slug}`}
                          className={`block rounded-lg px-3 py-2 text-sm transition-colors ${
                            item.slug === service.slug
                              ? 'bg-ink-navy font-semibold text-white'
                              : 'text-charcoal hover:bg-white hover:text-ink-navy'
                          }`}
                        >
                          {item.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="bg-paper py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <h2 className="fluid-h2 font-serif text-ink-navy">Related services</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {fallbackRelated.map((rel) => (
              <ServiceCard key={rel.slug} service={rel} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Band with Preselected Quote Form */}
      <SpotlightSection id="service-quote" className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow text-white/75">Request Scope &amp; Quote</p>
              <h2 className="fluid-h2 mt-3 font-serif font-normal text-white">
                Request help for{' '}
                <span className="italic text-red-soft-glow">{service.shortTitle}</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/80">
                Every situation is different. Complete this brief form with {service.title}{' '}
                preselected, or call {primaryPhone.display} anytime 24/7.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-panel bg-white p-6 text-ink shadow-elevated sm:p-8">
                <QuoteForm defaultServiceSlug={service.slug} />
              </div>
            </div>
          </div>
        </div>
      </SpotlightSection>
    </>
  );
}
