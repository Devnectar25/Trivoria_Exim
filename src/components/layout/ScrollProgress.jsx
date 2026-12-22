import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { SCROLL_ANIMATIONS_ENABLED, SCROLL_PROGRESS_ENABLED, REDUCED_MOTION_QUERY } from '@/config/animations.js';
import './ScrollProgress.css';

/**
 * Editorial top scroll progress bar rendered with GPU-composited scaleX().
 * Automatically hides when animations are disabled or prefers-reduced-motion is active.
 */
export default function ScrollProgress() {
  const { pathname } = useLocation();
  const barRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!SCROLL_ANIMATIONS_ENABLED || !SCROLL_PROGRESS_ENABLED || typeof window === 'undefined') {
      setEnabled(false);
      return;
    }

    const mediaQuery = window.matchMedia ? window.matchMedia(REDUCED_MOTION_QUERY) : null;
    if (mediaQuery && mediaQuery.matches) {
      setEnabled(false);
      return;
    }

    setEnabled(true);

    const handleMotionChange = (e) => {
      setEnabled(!e.matches);
    };

    if (mediaQuery && mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleMotionChange);
    }

    return () => {
      if (mediaQuery && mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', handleMotionChange);
      }
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let rafId = null;

    const updateProgress = () => {
      rafId = null;
      const bar = barRef.current;
      if (!bar) return;

      const docEl = document.documentElement;
      const maxScroll = docEl.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;

      bar.style.transform = `scaleX(${ratio})`;
      bar.style.opacity = ratio > 0.005 ? '1' : '0';
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(scheduleUpdate) : null;
    if (resizeObserver) {
      resizeObserver.observe(document.body);
    }

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (resizeObserver) resizeObserver.disconnect();
    };
  }, [enabled, pathname]);

  if (!enabled) return null;

  return <div ref={barRef} className="scroll-progress-bar" aria-hidden="true" />;
}
