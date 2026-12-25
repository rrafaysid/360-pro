import { useCallback, useRef, type CSSProperties, type MouseEvent } from 'react';

function canAnimatePointer(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return (
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function useMagnetic(strength = 0.22) {
  const ref = useRef<HTMLElement | null>(null);

  const onMouseMove = useCallback(
    (e: MouseEvent<HTMLElement>) => {
      if (!strength || !ref.current || !canAnimatePointer()) return;
      const rect = ref.current.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      const x = Math.max(-10, Math.min(10, relX * strength));
      const y = Math.max(-8, Math.min(8, relY * strength));
      ref.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    },
    [strength],
  );

  const onMouseLeave = useCallback(() => {
    if (!ref.current) return;
    ref.current.style.transform = 'translate3d(0px, 0px, 0)';
  }, []);

  const style: CSSProperties = {
    transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
  };

  return {
    ref,
    style,
    handlers: strength ? { onMouseMove, onMouseLeave } : {},
  };
}
