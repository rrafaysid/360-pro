import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, PhoneCall, X } from 'lucide-react';
import { getPrimaryPhone, site } from '@/config/site';

export function MobileActionBar() {
  const [sheetOpen, setSheetOpen] = useState(false);
  const primaryPhone = getPrimaryPhone();
  const hasMultiplePhones = site.phones.length > 1;

  return (
    <>
      {sheetOpen && hasMultiplePhones && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Choose a phone line"
          className="fixed inset-0 z-50 flex items-end bg-ink-navy/60 backdrop-blur-sm lg:hidden"
          onClick={() => setSheetOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full rounded-t-3xl bg-white p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-elevated"
          >
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="eyebrow text-teal-deep">24/7 Dispatch Lines</p>
                <p className="mt-0.5 text-sm text-charcoal">Select a number to call now.</p>
              </div>
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                aria-label="Close phone list"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-paper text-ink-navy"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="space-y-2.5">
              {site.phones.map((phone) => (
                <a
                  key={phone.e164}
                  href={`tel:${phone.e164}`}
                  onClick={() => setSheetOpen(false)}
                  className="flex min-h-[52px] items-center justify-between rounded-xl bg-red-soft px-4 py-3 text-white shadow-sm active:scale-[0.98]"
                >
                  <span className="font-semibold">{phone.label}</span>
                  <span className="inline-flex items-center gap-2 font-bold">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    {phone.display}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-ink-navy/10 bg-white/98 px-3 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-2.5 shadow-soft lg:hidden">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          {hasMultiplePhones ? (
            <button
              type="button"
              onClick={() => setSheetOpen(true)}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-red-soft px-3 py-2.5 text-sm font-semibold text-white shadow-red-glow active:scale-[0.97]"
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              <span>Call Now</span>
            </button>
          ) : (
            <a
              href={`tel:${primaryPhone.e164}`}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-red-soft px-3 py-2.5 text-sm font-semibold text-white shadow-red-glow active:scale-[0.97]"
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              <span>Call Now</span>
            </a>
          )}
          <Link
            to="/request-callback"
            className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-ink-navy/25 bg-white px-3 py-2.5 text-sm font-semibold text-ink-navy transition-colors hover:border-ink-navy active:scale-[0.97]"
          >
            Callback
          </Link>
        </div>
      </div>
    </>
  );
}
