import { Check, Copy, Eye, EyeOff, Landmark, ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { getPrimaryPhone, site } from '@/config/site';

interface BankTransferDetailsProps {
  id?: string;
}

export function BankTransferDetails({ id = 'bank-transfer' }: BankTransferDetailsProps) {
  const { pathname } = useLocation();
  const [revealed, setRevealed] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState('');
  const primaryPhone = getPrimaryPhone();

  // Reset revealed state on route change so sensitive numbers are not left visible
  useEffect(() => {
    setRevealed(false);
    setCopiedField(null);
    setAnnouncement('');
  }, [pathname]);

  async function handleCopy(label: string, value: string) {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(value);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = value;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopiedField(label);
      setAnnouncement(`${label} copied to clipboard`);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === label ? null : prev));
      }, 2200);
    } catch {
      setAnnouncement(`Unable to copy ${label}. Please copy it manually.`);
    }
  }

  const rows = [
    { key: 'Bank', value: site.bank.name, sensitive: false },
    { key: 'Account name', value: site.bank.accountName, sensitive: false },
    { key: 'ABA routing number', value: site.bank.routing, sensitive: true },
    { key: 'Account number', value: site.bank.accountNumber, sensitive: true },
  ];

  return (
    <div
      id={id}
      className="scroll-mt-28 rounded-panel border border-ink-navy/10 bg-white p-6 shadow-elevated sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-mist text-teal-deep">
            <Landmark className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="eyebrow text-teal-deep">{site.bank.method} Payment Information</p>
            <h2 className="mt-0.5 font-serif text-xl text-ink-navy sm:text-2xl">
              Pay by Bank Transfer (ACH)
            </h2>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setRevealed((prev) => !prev)}
          aria-expanded={revealed}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-teal-deep/40 bg-paper px-4 py-2 text-xs font-semibold text-teal-deep transition hover:bg-teal-deep hover:text-white"
        >
          {revealed ? (
            <>
              <EyeOff className="h-4 w-4" aria-hidden="true" />
              <span>Hide bank details</span>
            </>
          ) : (
            <>
              <Eye className="h-4 w-4" aria-hidden="true" />
              <span>Show bank details</span>
            </>
          )}
        </button>
      </div>

      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      <dl className="mt-6 divide-y divide-ink-navy/10 rounded-xl border border-ink-navy/10 bg-paper">
        {rows.map((row) => {
          const isHidden = row.sensitive && !revealed;
          const isCopied = copiedField === row.key;

          return (
            <div
              key={row.key}
              className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5"
            >
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-charcoal">
                  {row.key}
                </dt>
                <dd className="mt-0.5 font-mono text-sm font-bold text-ink-navy sm:text-base">
                  {isHidden ? '•••••••••' : row.value}
                </dd>
              </div>

              {!isHidden ? (
                <button
                  type="button"
                  onClick={() => handleCopy(row.key, row.value)}
                  aria-label={`Copy ${row.key}`}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-ink-navy/15 bg-white px-3 py-1.5 text-xs font-semibold text-ink-navy transition hover:border-teal-deep hover:text-teal-deep"
                >
                  {isCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-teal-deep" aria-hidden="true" />
                      <span className="text-teal-deep">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              ) : (
                <span className="text-xs font-medium text-charcoal/70">
                  Click &ldquo;Show bank details&rdquo;
                </span>
              )}
            </div>
          );
        })}
      </dl>

      <div className="mt-5 flex items-start gap-3 rounded-xl border border-blue-subtle/20 bg-blue-mist/60 p-4 text-xs leading-relaxed text-ink">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-blue-subtle" aria-hidden="true" />
        <p>
          <strong>Fraud Protection:</strong> Please confirm these ACH details by phone before your
          first transfer:{' '}
          <a
            href={`tel:${primaryPhone.e164}`}
            className="font-semibold text-blue-subtle underline"
          >
            {primaryPhone.display}
          </a>
          . Include your invoice or reference number in the memo field and notify{' '}
          <a href={`mailto:${site.email}`} className="font-semibold text-blue-subtle underline">
            {site.email}
          </a>{' '}
          once sent. We will never change our bank details by email or text.
        </p>
      </div>
    </div>
  );
}
