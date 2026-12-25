import { AlertTriangle, CheckCircle2, PhoneCall, ShieldAlert } from 'lucide-react';
import { getPrimaryPhone, site } from '@/config/site';
import { processStages } from '@/content/company';
import { buildBreadcrumbSchema, buildLocalBusinessSchema } from '@/lib/seo';
import { EmergencyForm } from '@/components/forms/EmergencyForm';
import { SpotlightSection } from '@/components/fx/SpotlightSection';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import { RingMotif } from '@/components/ui/RingMotif';
import { SEO } from '@/components/ui/SEO';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SiteImage } from '@/components/ui/SiteImage';

const firstMinutesChecklist = [
  {
    step: '01',
    title: 'Stay out of the affected area',
    body: 'Close interior doors if safe to do so without disturbing an investigation, and keep all family members, guests, and staff outside.',
  },
  {
    step: '02',
    title: 'Do not touch, wipe, or spray chemicals',
    body: 'Household cleaners cannot neutralize biohazards safely and can spread fluids deeper into porous flooring or injure untrained people.',
  },
  {
    step: '03',
    title: 'Ventilate only if safe and appropriate',
    body: 'Avoid running central HVAC systems across contaminated rooms so airborne particulates or odors do not circulate.',
  },
  {
    step: '04',
    title: 'Keep children and pets safely away',
    body: 'Block off hallways or doorways leading to the room so pets and children cannot enter unexpectedly.',
  },
  {
    step: '05',
    title: 'Call our 24/7 dispatch line',
    body: 'Speak calmly with dispatch so we can walk you through immediate safety steps and mobilize a certified crew.',
  },
  {
    step: '06',
    title: 'Document for insurance only if safe',
    body: 'Never step into hazardous areas just to take photos. If safe from the doorway—or once cleared—photos can assist your insurer.',
  },
];

export function EmergencyPage() {
  const primaryPhone = getPrimaryPhone();
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Emergency 24/7', path: '/emergency' },
  ];

  return (
    <>
      <SEO
        title="24/7 Emergency Biohazard Dispatch | 360 Pro"
        description="Immediate 24/7 emergency biohazard and trauma cleanup dispatch. Call (888) 304-8808 day or night. If anyone is in immediate danger, call 911 first."
        path="/emergency"
        schemas={[buildLocalBusinessSchema(), buildBreadcrumbSchema(breadcrumbs)]}
      />

      {/* Emergency Hero */}
      <SpotlightSection className="pb-16 pt-10 sm:pb-20 sm:pt-14">
        <RingMotif size={380} variant="dark" className="absolute -right-28 top-6 opacity-60" />
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs items={breadcrumbs} dark />

          {/* 911 Alert Banner */}
          <div className="mt-6 flex items-start gap-3 rounded-card border border-red-soft/55 bg-red-soft/15 p-4 text-white">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-red-soft-glow" aria-hidden="true" />
            <p className="text-sm font-medium leading-relaxed">
              <strong className="font-bold text-red-soft-glow">
                If anyone is in immediate danger, call 911 first.
              </strong>{' '}
              Once first responders secure and release the scene, {site.name} is ready 24/7 to step
              in.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow text-red-soft-glow">24/7/365 Emergency Dispatch</p>
              <h1 className="fluid-h1 mt-3 font-serif font-normal text-white">
                Immediate response,
                <span className="mt-1 block italic text-red-soft-glow">
                  answered live day or night.
                </span>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
                You do not have to navigate an urgent scene alone. Call our dispatch team directly
                for calm, steady guidance and immediate mobilization.
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                {site.phones.map((phone) => (
                  <Button
                    key={phone.e164}
                    href={`tel:${phone.e164}`}
                    variant="primary-red"
                    size="lg"
                    className="w-full sm:w-auto sm:px-9 sm:py-4 sm:text-lg"
                  >
                    <PhoneCall className="h-5 w-5" aria-hidden="true" />
                    <span>
                      Call {phone.label}: {phone.display}
                    </span>
                  </Button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-panel border border-white/15 shadow-elevated">
                <SiteImage
                  imageKey="emergency-dispatch"
                  alt="Organized 360 Pro response equipment prepared for 24/7 dispatch"
                  sizes="(max-width: 1024px) 100vw, 520px"
                  overlay="navy-teal"
                  className="aspect-[16/11] w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </SpotlightSection>

      {/* First Minutes Checklist */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <SectionHeading
            eyebrow="First Minutes"
            title="What to do while"
            italicAccent="waiting for our crew."
            subtitle="Protecting yourself and loved ones from accidental exposure comes first."
          />

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {firstMinutesChecklist.map((item) => (
              <div
                key={item.step}
                className="rounded-card border border-ink-navy/10 bg-paper p-6 transition-all duration-200 hover:-translate-y-1 hover:border-teal/40 hover:bg-white hover:shadow-soft"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-ink-navy font-serif text-sm font-bold text-teal-glow">
                  {item.step}
                </span>
                <h3 className="mt-4 font-serif text-xl text-ink-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Happens When You Call */}
      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <SectionHeading
            eyebrow="What Happens Next"
            title="From your call to"
            italicAccent="safe verification."
            subtitle="Clear expectations reduce stress. Here is how our 24/7 response unfolds."
          />

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-4">
            {processStages.map((stage) => (
              <div
                key={stage.step}
                className="rounded-card border border-ink-navy/10 bg-white p-6 shadow-soft"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-2xl font-bold text-teal-deep">{stage.step}</span>
                  <CheckCircle2 className="h-5 w-5 text-teal-deep" aria-hidden="true" />
                </div>
                <h3 className="mt-3 font-serif text-lg text-ink-navy">{stage.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal">{stage.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Urgent Dispatch Form */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-red-soft/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-red-soft">
                <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>URGENT Dispatch Flag</span>
              </div>
              <h2 className="fluid-h2 mt-3 font-serif text-ink-navy">
                Send an urgent dispatch notice
              </h2>
              <p className="mt-3 text-base leading-relaxed text-charcoal">
                For fastest response in an active emergency, please call{' '}
                <a
                  href={`tel:${primaryPhone.e164}`}
                  className="font-semibold text-red-soft underline"
                >
                  {primaryPhone.display}
                </a>{' '}
                directly. You can also submit this short urgent form to alert our inbox immediately.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-panel border border-red-soft/20 bg-white p-6 shadow-elevated sm:p-8">
                <EmergencyForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
