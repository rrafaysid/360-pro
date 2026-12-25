import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { formatAddress, site } from '@/config/site';
import { buildBreadcrumbSchema, buildLocalBusinessSchema } from '@/lib/seo';
import { ContactForm } from '@/components/forms/ContactForm';
import { SpotlightSection } from '@/components/fx/SpotlightSection';
import { SocialLinks } from '@/components/layout/SocialLinks';
import { BankTransferDetails } from '@/components/ui/BankTransferDetails';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { MapEmbed } from '@/components/ui/MapEmbed';
import { RingMotif } from '@/components/ui/RingMotif';
import { SEO } from '@/components/ui/SEO';

export function ContactPage() {
  const addressText = formatAddress(site.address);
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <SEO
        title="Contact 360 Pro | 24/7 Dispatch & Inquiries"
        description="Contact 360 Pro 24/7 by phone at (888) 304-8808 or email 360pro27@gmail.com for biohazard remediation, trauma cleanup, or property restoration questions."
        path="/contact"
        schemas={[buildLocalBusinessSchema(), buildBreadcrumbSchema(breadcrumbs)]}
      />

      <SpotlightSection className="pb-16 pt-10 sm:pb-20 sm:pt-14">
        <RingMotif size={320} variant="subtle" className="absolute -right-24 -top-12 opacity-60" />
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs items={breadcrumbs} dark />
          <div className="mt-6 max-w-3xl">
            <p className="eyebrow text-white/75">Contact {site.name}</p>
            <h1 className="fluid-h1 mt-3 font-serif font-normal text-white">
              Reach our team
              <span className="mt-1 block italic text-red-soft-glow">day or night.</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-white/85 sm:text-lg">
              Call anytime for immediate emergency dispatch, or send a general question to our
              team and we will follow up promptly.
            </p>
          </div>
        </div>
      </SpotlightSection>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Contact Info */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-card border border-ink-navy/10 bg-paper p-6">
                <h2 className="font-serif text-2xl text-ink-navy">Direct Contact Details</h2>
                <div className="mt-5 space-y-4">
                  {site.phones.map((phone) => (
                    <a
                      key={phone.e164}
                      href={`tel:${phone.e164}`}
                      className="flex items-start gap-3 rounded-xl bg-white p-4 shadow-soft transition-colors hover:border-teal"
                    >
                      <Phone className="mt-0.5 h-5 w-5 shrink-0 text-red-soft" aria-hidden="true" />
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-teal-deep">
                          {phone.label}
                        </p>
                        <p className="font-serif text-xl font-bold text-ink-navy">
                          {phone.display}
                        </p>
                      </div>
                    </a>
                  ))}

                  <a
                    href={`mailto:${site.email}`}
                    className="flex items-start gap-3 rounded-xl bg-white p-4 shadow-soft transition-colors hover:text-teal-deep"
                  >
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-teal-deep" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-teal-deep">
                        Email Dispatch
                      </p>
                      <p className="break-all font-medium text-ink-navy">{site.email}</p>
                    </div>
                  </a>

                  <div className="flex items-start gap-3 rounded-xl bg-white p-4 shadow-soft">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-teal-deep" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-teal-deep">
                        Hours
                      </p>
                      <p className="font-medium text-ink-navy">{site.hours}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-xl bg-white p-4 shadow-soft">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-teal-deep" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-teal-deep">
                        Location &amp; Reach
                      </p>
                      <p className="text-sm text-charcoal">
                        {addressText
                          ? addressText
                          : 'Local response plus nationwide U.S. and international mobilization by request (street address pending publication).'}
                      </p>
                    </div>
                  </div>
                </div>

                <SocialLinks className="mt-5" />
              </div>

              <MapEmbed />
            </div>

            {/* General Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-panel border border-ink-navy/10 bg-white p-6 shadow-elevated sm:p-8">
                <h2 className="font-serif text-2xl text-ink-navy">Send a General Inquiry</h2>
                <p className="mt-1.5 text-sm text-charcoal">
                  Notifications go directly to {site.email}. For immediate emergencies, please call
                  our 24/7 line directly.
                </p>
                <div className="mt-6">
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>

          {/* Billing & ACH Payment Information */}
          <div className="mt-12">
            <BankTransferDetails id="ach-payment" />
          </div>
        </div>
      </section>
    </>
  );
}
