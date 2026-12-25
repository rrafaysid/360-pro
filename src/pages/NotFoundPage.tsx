import { PhoneCall } from 'lucide-react';
import { getPrimaryPhone } from '@/config/site';
import { Button } from '@/components/ui/Button';
import { RingMotif } from '@/components/ui/RingMotif';
import { SEO } from '@/components/ui/SEO';

export function NotFoundPage() {
  const primaryPhone = getPrimaryPhone();

  return (
    <>
      <SEO
        title="Page Not Found | 360 Pro"
        description="The requested page could not be found. Return home or call 360 Pro 24/7 dispatch at (888) 304-8808."
        path="/404"
        noindex
      />

      <section className="relative overflow-hidden bg-paper py-24 sm:py-32">
        <RingMotif
          size={420}
          variant="light"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-45"
        />

        <div className="relative z-10 mx-auto max-w-xl px-4 text-center sm:px-6">
          <p className="eyebrow text-teal-deep">404 &middot; Page Not Found</p>
          <h1 className="fluid-h1 mt-3 font-serif font-normal text-ink-navy">
            We couldn&apos;t find that page.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-charcoal">
            The link may have moved, or the service you entered is unavailable. If you need
            immediate biohazard or restoration assistance, our 24/7 dispatch line is open right
            now.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3.5">
            <Button href={`tel:${primaryPhone.e164}`} variant="primary-red" size="md">
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              <span>Call {primaryPhone.display}</span>
            </Button>
            <Button to="/" variant="outline-dark" size="md">
              Return Home
            </Button>
            <Button to="/services" variant="ghost" size="md">
              Browse Services
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
