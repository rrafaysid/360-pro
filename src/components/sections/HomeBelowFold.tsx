import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, PhoneCall, ShieldCheck } from 'lucide-react';
import { getPrimaryPhone, site } from '@/config/site';
import { faqs } from '@/content/faqs';
import { AreaChips } from '@/components/sections/AreaChips';
import { CredentialsGrid } from '@/components/sections/CredentialsGrid';
import { CTABand } from '@/components/sections/CTABand';
import { FAQAccordion } from '@/components/sections/FAQAccordion';
import { ProcessStepper } from '@/components/sections/ProcessStepper';
import { StatBlock } from '@/components/sections/StatBlock';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';

const LazyCallbackForm = lazy(() =>
  import('@/components/forms/CallbackForm').then((m) => ({ default: m.CallbackForm })),
);

export function HomeBelowFold() {
  const primaryPhone = getPrimaryPhone();
  const featuredFaqs = faqs.filter((f) => f.featuredOnHome).slice(0, 6);

  return (
    <>
      {/* 5. How It Works (4 Stages) */}
      <div className="cv-auto">
        <ProcessStepper />
      </div>

      {/* 6. Dark Credentials Band */}
      <div className="cv-auto">
        <CredentialsGrid />
      </div>

      {/* 7. Why 360 Pro */}
      <div className="cv-auto">
        <WhyChooseUs />
      </div>

      {/* 8. Verifiable Stats */}
      <div className="cv-auto">
        <StatBlock />
      </div>

      {/* 9. Mid-page CTA Band */}
      <div className="cv-auto">
        <CTABand particlesId="home-mid-cta-particles" />
      </div>

      {/* 11. Service Areas & Coverage */}
      <div className="cv-auto">
        <AreaChips />
      </div>

      {/* 12. Top 6 FAQs */}
      <section className="cv-auto bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Common Questions"
              title="Clear answers when"
              italicAccent="you need clarity most."
              subtitle="Every situation is different. Here are straight answers to the questions families and property managers ask first."
            />
            <Button to="/faq" variant="outline-dark" size="md" className="shrink-0">
              View Full FAQ ({faqs.length} Answers)
            </Button>
          </div>

          <div className="mt-10 max-w-4xl">
            <FAQAccordion items={featuredFaqs} defaultOpenIndex={0} />
          </div>
        </div>
      </section>

      {/* 13. Contact / Callback Section */}
      <section className="cv-auto py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Confidential Callback"
                title="Prefer we call you?"
                italicAccent="We reach out quietly."
                subtitle="Share your phone number and a brief note. If your situation is urgent right now, calling our 24/7 dispatch line connects you immediately."
              />

              <div className="mt-8 space-y-4 rounded-card border border-ink-navy/10 bg-paper p-6">
                <div className="flex items-start gap-3">
                  <ShieldCheck
                    className="mt-0.5 h-5 w-5 shrink-0 text-teal-deep"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-ink-navy">No pricing guesswork</p>
                    <p className="mt-1 text-sm text-charcoal">
                      Every situation is different. Call us or request a quote so we can walk
                      through your specific scope calmly.
                    </p>
                  </div>
                </div>

                <div className="border-t border-ink-navy/10 pt-4">
                  <p className="eyebrow text-teal-deep">Direct 24/7 Lines</p>
                  <div className="mt-2.5 space-y-2">
                    {site.phones.map((phone) => (
                      <a
                        key={phone.e164}
                        href={`tel:${phone.e164}`}
                        className="flex items-center gap-2 font-serif text-xl font-bold text-ink-navy transition-colors hover:text-red-soft"
                      >
                        <PhoneCall className="h-5 w-5 text-red-soft" aria-hidden="true" />
                        <span>{phone.display}</span>
                      </a>
                    ))}
                  </div>
                  <p className="mt-2 text-xs text-charcoal">
                    Need a full project estimate?{' '}
                    <Link
                      to="/request-quote"
                      className="inline-flex items-center gap-1 font-semibold text-teal-deep underline"
                    >
                      <span>Open the full Quote Request form</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-panel border border-ink-navy/10 bg-white p-6 shadow-elevated sm:p-8">
                <h3 className="font-serif text-2xl text-ink-navy">Request a Callback</h3>
                <p className="mt-1.5 text-sm text-charcoal">
                  Delivered directly to {site.name} dispatch ({site.email}).
                </p>
                <div className="mt-6">
                  <Suspense
                    fallback={
                      <div className="h-80 rounded-xl bg-paper p-6 text-sm text-charcoal">
                        Loading callback form...
                      </div>
                    }
                  >
                    <LazyCallbackForm />
                  </Suspense>
                </div>
              </div>
            </div>
          </div>

          {/* Closing immediate support link */}
          <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-panel border border-red-soft/30 bg-ink-navy px-6 py-6 text-white sm:flex-row sm:px-8">
            <p className="text-center font-serif text-lg sm:text-left">
              Facing an active scene right now? Speak directly with {site.name}{' '}
              <span className="italic text-red-soft-glow">24/7.</span>
            </p>
            <Button href={`tel:${primaryPhone.e164}`} variant="primary-red" size="md">
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              <span>Call {primaryPhone.display}</span>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
