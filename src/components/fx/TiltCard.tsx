import type { ReactNode } from 'react';
import { useTilt } from '@/hooks/useTilt';
import { cn } from '@/lib/cn';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxDegrees?: number;
}

export function TiltCard({ children, className, maxDegrees = 6 }: TiltCardProps) {
  const { ref, enabled, handlers } = useTilt(maxDegrees);

  return (
    <div
      ref={ref}
      {...handlers}
      className={cn(
        enabled && 'transition-transform duration-200 ease-out will-change-transform',
        className,
      )}
    >
      {children}
    </div>
  );
}
