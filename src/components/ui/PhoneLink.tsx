import { Phone } from 'lucide-react';
import { getPrimaryPhone, type SitePhone } from '@/config/site';
import { cn } from '@/lib/cn';

interface PhoneLinkProps {
  phone?: SitePhone;
  showIcon?: boolean;
  showLabel?: boolean;
  className?: string;
}

export function PhoneLink({
  phone,
  showIcon = true,
  showLabel = false,
  className,
}: PhoneLinkProps) {
  const target = phone ?? getPrimaryPhone();

  return (
    <a
      href={`tel:${target.e164}`}
      aria-label={`Call ${target.label} at ${target.display}`}
      className={cn(
        'inline-flex items-center gap-2 font-semibold transition-colors',
        className,
      )}
    >
      {showIcon && <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />}
      <span>
        {showLabel ? `${target.label}: ` : ''}
        {target.display}
      </span>
    </a>
  );
}
