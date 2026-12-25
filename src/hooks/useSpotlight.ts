import { useCallback, useRef, type MouseEvent } from 'react';

function canSpotlight(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return (
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Direct-DOM cursor spotlight over dark sections (zero React re-renders on mousemove).
 */
export function useSpotlight() {
  const glowRef = useRef<HTMLDivElement | null>(null);

  const onMouseMove = useCallback((e: MouseEvent<HTMLElement>) => {
    if (!glowRef.current || !canSpotlight()) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    glowRef.current.style.opacity = '1';
    glowRef.current.style.background = `radial-gradient(520px circle at ${x.toFixed(1)}% ${y.toFixed(1)}%, rgba(53, 214, 224, 0.12), transparent 70%)`;
  }, []);

  const onMouseLeave = useCallback(() => {
    if (!glowRef.current) return;
    glowRef.current.style.opacity = '0';
  }, []);

  return {
    glowRef,
    handlers: { onMouseMove, onMouseLeave },
  };
}
