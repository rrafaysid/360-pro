import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router-dom';
import { useMagnetic } from '@/hooks/useMagnetic';
import { cn } from '@/lib/cn';

type ButtonVariant = 'primary-red' | 'teal' | 'outline-light' | 'outline-dark' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface SharedProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  magnetic?: boolean;
  children: ReactNode;
  className?: string;
}

type AsButton = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: never;
    href?: never;
  };

type AsLink = SharedProps &
  Omit<LinkProps, 'className' | 'children'> & {
    href?: never;
  };

type AsAnchor = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    to?: never;
    href: string;
  };

export type ButtonProps = AsButton | AsLink | AsAnchor;

const variantClasses: Record<ButtonVariant, string> = {
  'primary-red':
    'group relative overflow-hidden bg-red-soft text-white shadow-red-glow hover:bg-red-soft-dark focus-visible:ring-2 focus-visible:ring-red-soft focus-visible:ring-offset-2 active:scale-[0.97]',
  teal: 'group relative overflow-hidden bg-teal-deep text-white shadow-soft hover:bg-teal focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 active:scale-[0.97]',
  'outline-light':
    'btn-fill-sweep border border-white/60 text-white hover:border-white active:scale-[0.97]',
  'outline-dark':
    'btn-fill-sweep border border-ink-navy/25 text-ink-navy hover:border-ink-navy active:scale-[0.97]',
  ghost: 'text-teal-deep hover:bg-blue-mist/70 active:scale-[0.98]',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-[44px] px-4 py-2 text-sm rounded-xl',
  md: 'min-h-[48px] px-6 py-3 text-[0.95rem] rounded-xl',
  lg: 'min-h-[54px] px-7 py-3.5 text-base rounded-full',
};

export function Button(props: ButtonProps) {
  const {
    variant = 'teal',
    size = 'md',
    magnetic = true,
    children,
    className,
    ...rest
  } = props;

  const { ref, style, handlers } = useMagnetic(magnetic ? 0.2 : 0);

  const classes = cn(
    'inline-flex items-center justify-center gap-2.5 font-semibold tracking-tight transition-all duration-200 select-none disabled:pointer-events-none disabled:opacity-55',
    variantClasses[variant],
    sizeClasses[size],
    className,
  );

  const shimmer =
    variant === 'primary-red' || variant === 'teal' ? (
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[150%] skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-[400%]"
      />
    ) : null;

  if ('to' in props && props.to !== undefined) {
    const { to, ...linkRest } = rest as Omit<AsLink, keyof SharedProps>;
    return (
      <Link
        ref={ref as React.Ref<HTMLAnchorElement>}
        to={to}
        style={style}
        {...handlers}
        {...linkRest}
        className={classes}
      >
        {shimmer}
        <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      </Link>
    );
  }

  if ('href' in props && props.href !== undefined) {
    const { href, ...anchorRest } = rest as Omit<AsAnchor, keyof SharedProps>;
    return (
      <a
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        style={style}
        {...handlers}
        {...anchorRest}
        className={classes}
      >
        {shimmer}
        <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      </a>
    );
  }

  const buttonRest = rest as Omit<AsButton, keyof SharedProps>;
  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      type={buttonRest.type ?? 'button'}
      style={style}
      {...handlers}
      {...buttonRest}
      className={classes}
    >
      {shimmer}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </button>
  );
}
