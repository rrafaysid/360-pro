import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { LazyMotion } from 'framer-motion';
import { useIsFinePointer } from '@/hooks/useMediaQuery';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ErrorBoundary } from './ErrorBoundary';
import { Footer } from './Footer';
import { Header } from './Header';
import { MobileActionBar } from './MobileActionBar';
import { MobileDrawer } from './MobileDrawer';
import { ScrollProgress } from './ScrollProgress';
import { UtilityBar } from './UtilityBar';

const loadMotionFeatures = () =>
  new Promise<typeof import('framer-motion').domAnimation>((resolve) => {
    if (typeof window === 'undefined') {
      void import('framer-motion').then((m) => resolve(m.domAnimation));
      return;
    }
    let loaded = false;
    const go = () => {
      if (loaded) return;
      loaded = true;
      window.removeEventListener('scroll', go);
      window.removeEventListener('pointerdown', go);
      window.removeEventListener('touchstart', go);
      window.removeEventListener('keydown', go);
      void import('framer-motion').then((m) => resolve(m.domAnimation));
    };
    window.addEventListener('scroll', go, { passive: true, once: true });
    window.addEventListener('pointerdown', go, { passive: true, once: true });
    window.addEventListener('touchstart', go, { passive: true, once: true });
    window.addEventListener('keydown', go, { passive: true, once: true });
    window.setTimeout(go, 6500);
  });

export function Layout() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const reducedMotion = useReducedMotion();
  const finePointer = useIsFinePointer();

  // Scroll to top (or hash element) on navigation
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [location.pathname, location.hash, reducedMotion]);

  // Lenis smooth scroll on desktop pointer devices only; disabled on touch and reduced motion
  useEffect(() => {
    if (reducedMotion || !finePointer || typeof window === 'undefined') return;
    let lenisInstance: { raf: (t: number) => void; destroy: () => void } | null = null;
    let rafId = 0;
    let cancelled = false;

    const initLenis = async () => {
      try {
        const { default: Lenis } = await import('lenis');
        if (cancelled) return;
        const lenis = new Lenis({
          duration: 1.05,
          smoothWheel: true,
        });
        lenisInstance = lenis;
        const raf = (time: number) => {
          lenis.raf(time);
          rafId = window.requestAnimationFrame(raf);
        };
        rafId = window.requestAnimationFrame(raf);
      } catch {
        // Native scroll fallback
      }
    };

    void initLenis();

    return () => {
      cancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      if (lenisInstance) lenisInstance.destroy();
    };
  }, [reducedMotion, finePointer]);

  return (
    <ErrorBoundary>
      <div className="flex min-h-screen flex-col bg-white text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-ink-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <ScrollProgress />
        <UtilityBar />
        <Header onOpenMobileMenu={() => setMobileMenuOpen(true)} />
        <MobileDrawer open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

        <main id="main-content" className="flex-1">
          <LazyMotion features={loadMotionFeatures}>
            <div key={location.pathname}>
              <Outlet />
            </div>
          </LazyMotion>
        </main>

        <Footer />
        <MobileActionBar />
      </div>
    </ErrorBoundary>
  );
}
