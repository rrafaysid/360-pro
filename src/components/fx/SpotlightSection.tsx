import type { ReactNode } from 'react';
import { useSpotlight } from '@/hooks/useSpotlight';
import { cn } from '@/lib/cn';

interface SpotlightSectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

/**
 * Dark ink-navy band with subtle grain texture and a cursor-following teal spotlight on desktop.
 */
export function SpotlightSection({ children, className, id }: SpotlightSectionProps) {
  const { glowRef, handlers } = useSpotlight();

  return (
    <section
      id={id}
      {...handlers}
      className={cn('dark-grain relative overflow-hidden bg-ink-navy text-white', className)}
    >
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
      />
      <div className="relative z-10">{children}</div>
    </section>
  );
}
