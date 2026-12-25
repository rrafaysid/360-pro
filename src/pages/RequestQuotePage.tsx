import { PhoneCall, ShieldCheck } from 'lucide-react';
import { site } from '@/config/site';
import { buildBreadcrumbSchema } from '@/lib/seo';
import { QuoteForm } from '@/components/forms/QuoteForm';
import { SpotlightSection } from '@/components/fx/SpotlightSection';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import { RingMotif } from '@/components/ui/RingMotif';
import { SEO } from '@/components/ui/SEO';

export function RequestQuotePage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Request a Quote', path: '/request-quote' },
  ];

  return (
    <>
      <SEO
        title="Request a Scope & Quote | 360 Pro"
        description="Request a tailored remediation scope and quote from 360 Pro. Every situation is different—share your service category and property details or call 24/7."
        path="/request-quote"
        schemas={[buildBreadcrumbSchema(breadcrumbs)]}
      />

      <SpotlightSection className="pb-14 pt-10 sm:pb-16 sm:pt-14">
        <RingMotif size={300} variant="subtle" className="absolute -right-24 -top-10 opacity-60" />
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs items={breadcrumbs} dark />
          <div className="mt-6 max-w-2xl">
            <p className="eyebrow text-white/75">Project Scope &amp; Quote</p>
            <h1 className="fluid-h1 mt-3 font-serif font-normal text-white">
              Request a tailored
              <span className="mt-1 block italic text-red-soft-glow">remediation quote.</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/85">
              Every situation is different. Tell us about your property and the service needed so
              our IICRC-certified team can evaluate the scope accurately.
            </p>
          </div>
        </div>
      </SpotlightSection>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-4">
              <div className="rounded-card border border-ink-navy/10 bg-paper p-6">
                <h2 className="font-serif text-xl text-ink-navy">How quotes work</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal">
                  Because biological contamination, structural absorption, and drying needs vary
                  from room to room, we do not publish flat rates. Once we review your request or
                  walk the property, we provide a clear, written scope.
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
                      <span>Call {phone.display}</span>
                    </Button>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-card border border-ink-navy/10 bg-white p-5 shadow-soft">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-teal-deep" aria-hidden="true" />
                <p className="text-xs leading-relaxed text-charcoal">
                  Requests are sent directly to {site.email}. Never submit sensitive medical or
                  payment card information.
                </p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="rounded-panel border border-ink-navy/10 bg-white p-6 shadow-elevated sm:p-8">
                <QuoteForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
