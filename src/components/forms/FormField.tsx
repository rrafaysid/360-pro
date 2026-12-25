import type { ReactNode } from 'react';
import { AlertCircle, CheckCircle2, PhoneCall } from 'lucide-react';
import { getPrimaryPhone } from '@/config/site';
import { cn } from '@/lib/cn';

interface FieldWrapperProps {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  hint?: string;
  children: ReactNode;
}

export function FieldWrapper({
  id,
  label,
  error,
  required,
  hint,
  children,
}: FieldWrapperProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-ink-navy">
        {label}
        {required && (
          <span className="ml-1 text-red-soft" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {hint && <p className="mt-0.5 text-xs text-charcoal">{hint}</p>}
      <div className="mt-1.5">{children}</div>
      {error && (
        <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-soft">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

export const inputBaseClass =
  'w-full min-h-[46px] rounded-xl border border-ink-navy/20 bg-white px-4 py-2.5 text-sm text-ink placeholder:text-charcoal/55 transition-colors focus:border-teal-deep focus:outline-none focus:ring-2 focus:ring-teal/25';

export function ConsentCheckbox({
  id,
  error,
  registerProps,
}: {
  id: string;
  error?: string;
  registerProps: Record<string, unknown>;
}) {
  return (
    <div>
      <label htmlFor={id} className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-charcoal">
        <input
          id={id}
          type="checkbox"
          {...registerProps}
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-ink-navy/30 text-teal-deep focus:ring-teal"
        />
        <span>
          I understand this form notifies 360 Pro dispatch by email.{' '}
          <strong className="font-semibold text-ink-navy">
            Do not include sensitive medical details or payment information.
          </strong>
        </span>
      </label>
      {error && (
        <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-soft">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

export function FormStatusBanner({
  status,
}: {
  status: { ok: boolean; reason: string; message: string } | null;
}) {
  const primaryPhone = getPrimaryPhone();
  if (!status) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'rounded-xl border p-4 text-sm',
        status.ok
          ? 'border-teal/40 bg-teal/10 text-ink-navy'
          : 'border-red-soft/35 bg-red-soft/10 text-ink-navy',
      )}
    >
      <div className="flex items-start gap-3">
        {status.ok ? (
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-deep" aria-hidden="true" />
        ) : (
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-soft" aria-hidden="true" />
        )}
        <div className="space-y-2">
          <p className="font-medium leading-relaxed">{status.message}</p>
          {!status.ok && (
            <a
              href={`tel:${primaryPhone.e164}`}
              className="inline-flex items-center gap-1.5 font-semibold text-red-soft underline hover:text-red-soft-dark"
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              <span>Please call us 24/7 at {primaryPhone.display}</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
