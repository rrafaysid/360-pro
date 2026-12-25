import { cn } from '@/lib/cn';

interface RingMotifProps {
  className?: string;
  size?: number;
  variant?: 'dark' | 'light' | 'subtle';
  animate?: boolean;
  label?: string;
}

/**
 * Echoes the open-arc circular "360" brand mark without redrawing the logo itself.
 */
export function RingMotif({
  className,
  size = 280,
  variant = 'dark',
  animate = true,
  label,
}: RingMotifProps) {
  const outerStroke =
    variant === 'dark'
      ? 'rgba(53, 214, 224, 0.28)'
      : variant === 'light'
        ? 'rgba(0, 124, 135, 0.24)'
        : 'rgba(255, 255, 255, 0.09)';

  const innerStroke =
    variant === 'dark'
      ? 'rgba(255, 255, 255, 0.16)'
      : variant === 'light'
        ? 'rgba(47, 93, 138, 0.20)'
        : 'rgba(0, 168, 181, 0.14)';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden={label ? undefined : true}
      role={label ? 'img' : undefined}
      aria-label={label}
      className={cn('pointer-events-none select-none', className)}
    >
      {/* Outer broken arc ring */}
      <g className={cn(animate && 'origin-center md:animate-spin-slow')}>
        <circle
          cx="100"
          cy="100"
          r="90"
          stroke={outerStroke}
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="170 42 110 48 130 65"
        />
      </g>
      {/* Inner counter-rotating arc ring */}
      <g className={cn(animate && 'origin-center md:animate-spin-slow-reverse')}>
        <circle
          cx="100"
          cy="100"
          r="70"
          stroke={innerStroke}
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="95 36 140 50 75 44"
        />
      </g>
      {/* Center accent hairline circle */}
      <circle
        cx="100"
        cy="100"
        r="50"
        stroke={outerStroke}
        strokeWidth="1"
        strokeDasharray="4 8"
      />
    </svg>
  );
}
