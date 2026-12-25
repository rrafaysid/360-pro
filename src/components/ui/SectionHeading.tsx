import { cn } from '@/lib/cn';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  italicAccent?: string;
  subtitle?: string;
  align?: 'left' | 'center';
  dark?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  italicAccent,
  subtitle,
  align = 'left',
  dark = false,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left',
        className,
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            'eyebrow mb-3',
            dark ? 'text-teal-glow' : 'text-teal-deep',
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          'fluid-h2 font-serif font-normal',
          dark ? 'text-white' : 'text-ink-navy',
        )}
      >
        {title}
        {italicAccent && (
          <>
            {' '}
            <span
              className={cn(
                'italic',
                dark ? 'text-teal-glow' : 'text-teal-deep',
              )}
            >
              {italicAccent}
            </span>
          </>
        )}
      </h2>
      {subtitle && (
        <p
          className={cn(
            'mt-4 text-base leading-relaxed sm:text-lg',
            dark ? 'text-white/80' : 'text-charcoal',
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
