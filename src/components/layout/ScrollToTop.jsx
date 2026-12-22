import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SCROLL_ANIMATIONS_ENABLED, REDUCED_MOTION_QUERY } from '@/config/animations.js';
import { useScrollReveal } from '@/hooks/useScrollReveal.js';

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const timer = setTimeout(() => {
        const id = hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          const prefersReduced =
            typeof window !== 'undefined' &&
            window.matchMedia &&
            window.matchMedia(REDUCED_MOTION_QUERY).matches;
          element.scrollIntoView({
            behavior: SCROLL_ANIMATIONS_ENABLED && !prefersReduced ? 'smooth' : 'auto',
          });
        }
      }, 100);
      return () => clearTimeout(timer);
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash]);

  useScrollReveal();

  return null;
}
