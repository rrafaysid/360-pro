import { useEffect, useMemo, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface ParticlesBackgroundProps {
  id: string;
  density?: 'hero' | 'band';
  className?: string;
}

type ParticlesComponentType = typeof import('@tsparticles/react').default;

let enginePromise: Promise<ParticlesComponentType> | null = null;

function loadParticlesOnce(): Promise<ParticlesComponentType> {
  if (!enginePromise) {
    enginePromise = Promise.all([
      import('@tsparticles/react'),
      import('@tsparticles/slim'),
    ]).then(async ([{ default: Particles, initParticlesEngine }, { loadSlim }]) => {
      await initParticlesEngine(async (engine) => {
        await loadSlim(engine);
      });
      return Particles;
    });
  }
  return enginePromise;
}

/**
 * Lazy-loaded, non-blocking ambient particle field ("clean air / sanitized space").
 * Loads dynamically after first user interaction or idle timeout after load so LCP/TBT
 * stay fast; reduces particle count on mobile; disables completely under prefers-reduced-motion.
 */
export function ParticlesBackground({
  id,
  density = 'hero',
  className = '',
}: ParticlesBackgroundProps) {
  const reducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);
  const { ref, inView } = useInView({
    triggerOnce: true,
    rootMargin: '200px 0px',
  });
  const [ParticlesComp, setParticlesComp] = useState<ParticlesComponentType | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (reducedMotion || !inView || typeof window === 'undefined') return;
    let cancelled = false;
    let started = false;

    const triggerLoad = () => {
      if (started || cancelled) return;
      started = true;
      cleanupListeners();
      setIsMobile(window.innerWidth < 768);
      void loadParticlesOnce()
        .then((Comp) => {
          if (!cancelled) {
            setParticlesComp(() => Comp);
            setReady(true);
          }
        })
        .catch(() => {
          // Fail silently — dark gradient mesh remains clean without particles
        });
    };

    const events: Array<keyof WindowEventMap> = [
      'scroll',
      'pointerdown',
      'mousemove',
      'touchstart',
      'keydown',
    ];
    const cleanupListeners = () => {
      events.forEach((ev) => window.removeEventListener(ev, triggerLoad));
    };

    events.forEach((ev) => window.addEventListener(ev, triggerLoad, { passive: true, once: true }));
    const timer = window.setTimeout(triggerLoad, 6500);

    return () => {
      cancelled = true;
      cleanupListeners();
      window.clearTimeout(timer);
    };
  }, [reducedMotion, inView]);

  const options = useMemo(() => {
    const baseCount = density === 'hero' ? (isMobile ? 14 : 34) : isMobile ? 10 : 22;
    return {
      fullScreen: { enable: false },
      fpsLimit: isMobile ? 30 : 60,
      detectRetina: true,
      background: { color: 'transparent' },
      particles: {
        number: {
          value: baseCount,
          density: { enable: true, width: 1000, height: 700 },
        },
        color: { value: ['#35D6E0', '#00A8B5', '#E8EFF6'] },
        opacity: {
          value: { min: 0.14, max: 0.42 },
        },
        size: {
          value: { min: 1.2, max: 2.8 },
        },
        links: {
          enable: true,
          distance: isMobile ? 100 : 140,
          color: '#35D6E0',
          opacity: 0.12,
          width: 1,
        },
        move: {
          enable: true,
          speed: 0.45,
          direction: 'none' as const,
          random: true,
          straight: false,
          outModes: { default: 'out' as const },
        },
      },
      interactivity: {
        events: {
          onHover: { enable: !isMobile, mode: 'grab' },
        },
        modes: {
          grab: { distance: 150, links: { opacity: 0.25 } },
        },
      },
    };
  }, [density, isMobile]);

  if (reducedMotion) {
    return null;
  }

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {ready && ParticlesComp ? <ParticlesComp id={id} options={options} className="h-full w-full" /> : null}
    </div>
  );
}
