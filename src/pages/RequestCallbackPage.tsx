import { PhoneCall, ShieldCheck } from 'lucide-react';
import { getPrimaryPhone, site } from '@/config/site';
import { buildBreadcrumbSchema } from '@/lib/seo';
import { CallbackForm } from '@/components/forms/CallbackForm';
import { SpotlightSection } from '@/components/fx/SpotlightSection';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import { RingMotif } from '@/components/ui/RingMotif';
import { SEO } from '@/components/ui/SEO';

export function RequestCallbackPage() {
  const primaryPhone = getPrimaryPhone();
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Request a Callback', path: '/request-callback' },
  ];

  return (
    <>
      <SEO
        title="Request a Confidential Callback | 360 Pro"
        description="Request a discreet callback from 360 Pro dispatch. Available 24/7 for biohazard remediation, trauma cleanup, and restoration support."
        path="/request-callback"
        schemas={[buildBreadcrumbSchema(breadcrumbs)]}
      />

      <SpotlightSection className="pb-14 pt-10 sm:pb-16 sm:pt-14">
        <RingMotif size={300} variant="subtle" className="absolute -right-24 -top-10 opacity-60" />
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs items={breadcrumbs} dark />
          <div className="mt-6 max-w-2xl">
            <p className="eyebrow text-white/75">Confidential Callback</p>
            <h1 className="fluid-h1 mt-3 font-serif font-normal text-white">
              Request a callback
              <span className="mt-1 block italic text-red-soft-glow">on your schedule.</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/85">
              Leave your name and phone number below. If you need help right now, calling our 24/7
              number connects you directly with dispatch.
            </p>
          </div>
        </div>
      </SpotlightSection>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5">
              <div className="rounded-card border border-ink-navy/10 bg-paper p-6">
                <h2 className="font-serif text-xl text-ink-navy">Prefer to speak immediately?</h2>
                <p className="mt-2 text-sm leading-relaxed text-charcoal">
                  Our dispatch line is answered 24 hours a day, 7 days a week—including nights,
                  weekends, and holidays.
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
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-card border border-ink-navy/10 bg-white p-5 shadow-soft">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-teal-deep" aria-hidden="true" />
                <p className="text-xs leading-relaxed text-charcoal">
                  Every situation is different. Call us at {primaryPhone.display} or submit this
                  callback request—there are no online price estimates and no obligations.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-panel border border-ink-navy/10 bg-white p-6 shadow-elevated sm:p-8">
                <CallbackForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
