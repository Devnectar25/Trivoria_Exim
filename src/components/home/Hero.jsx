import React, { useState, useEffect, useRef, useCallback } from 'react';
import { content } from '@/data/content.js';
import { SCROLL_ANIMATIONS_ENABLED, REDUCED_MOTION_QUERY } from '@/config/animations.js';
import './Hero.css';

// Constant to control whether hero1 loops continuously (true = loops continuously, false = plays once on visit)
export const HERO_INTRO_REPEAT = true;

const SLIDE_LABELS = [
  'Handcrafted Acacia Tableware',
  'Wellness & Spa Woodware',
  'Artisan Home Décor Set',
];

export default function Hero() {
  const introVideo = content.images.heroIntroVideo;
  const imageSlides = content.images.heroSlides || [];
  const SLIDE_INTERVAL_MS = 6000;
  // Mobile networks can take a few seconds to start the intro video
  const WATCHDOG_MS = 4000;

  // Background intro state: 0 = intro video (hero1.mp4), 1 = ambient backdrop slide
  const [bgSlide, setBgSlide] = useState(introVideo ? 0 : 1);
  const [showcaseIdx, setShowcaseIdx] = useState(0);

  const [isIntroEligible, setIsIntroEligible] = useState(true);
  const [videoError, setVideoError] = useState(false);
  const [isOnScreen, setIsOnScreen] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(true);

  const heroRef = useRef(null);
  const videoRef = useRef(null);
  const watchdogTimerRef = useRef(null);
  const slideTimerRef = useRef(null);

  // 1. Accessibility & Network checks on mount
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia
      ? window.matchMedia(REDUCED_MOTION_QUERY).matches
      : false;
    const isDataSaver = !!(navigator.connection && navigator.connection.saveData);

    if (prefersReducedMotion || isDataSaver) {
      setIsIntroEligible(false);
      setBgSlide(1);
    }
  }, []);

  // 2. Preload showcase images
  useEffect(() => {
    imageSlides.forEach((slide) => {
      const img = new Image();
      img.src = slide.src;
    });
  }, [imageSlides]);

  // 3. Tab visibility listener
  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsTabVisible(!document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  // 4. Hero on-screen observer
  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsOnScreen(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    observer.observe(heroEl);
    return () => observer.disconnect();
  }, []);

  const finishIntroToBackdrop = useCallback(() => {
    setBgSlide(1);
  }, []);

  // 5. Video Playback & Watchdog (when bgSlide === 0)
  useEffect(() => {
    if (bgSlide !== 0 || !isIntroEligible || videoError) return;

    const vid = videoRef.current;
    if (!vid) return;

    const canPlay = isOnScreen && isTabVisible;

    if (canPlay) {
      // Required for inline autoplay on iOS / Android
      vid.muted = true;
      watchdogTimerRef.current = setTimeout(() => {
        if (vid.paused || vid.currentTime === 0) {
          finishIntroToBackdrop();
        }
      }, WATCHDOG_MS);

      const playPromise = vid.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          finishIntroToBackdrop();
        });
      }
    } else {
      vid.pause();
    }

    return () => {
      if (watchdogTimerRef.current) {
        clearTimeout(watchdogTimerRef.current);
        watchdogTimerRef.current = null;
      }
    };
  }, [bgSlide, isIntroEligible, videoError, isOnScreen, isTabVisible, finishIntroToBackdrop]);

  // 6. Showcase Card Auto-Advance Timer
  useEffect(() => {
    if (imageSlides.length <= 1 || !isOnScreen || !isTabVisible) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' && window.matchMedia
        ? window.matchMedia(REDUCED_MOTION_QUERY).matches
        : false;

    if (prefersReducedMotion) return;

    slideTimerRef.current = setInterval(() => {
      setShowcaseIdx((prev) => (prev + 1) % imageSlides.length);
    }, SLIDE_INTERVAL_MS);

    return () => {
      if (slideTimerRef.current) {
        clearInterval(slideTimerRef.current);
        slideTimerRef.current = null;
      }
    };
  }, [imageSlides.length, isOnScreen, isTabVisible, showcaseIdx]);

  const handleVideoPlaying = () => {
    if (watchdogTimerRef.current) {
      clearTimeout(watchdogTimerRef.current);
      watchdogTimerRef.current = null;
    }
  };

  const handleVideoTimeUpdate = () => {
    if (watchdogTimerRef.current && videoRef.current && videoRef.current.currentTime > 0) {
      clearTimeout(watchdogTimerRef.current);
      watchdogTimerRef.current = null;
    }
  };

  const handleVideoEnded = () => {
    if (HERO_INTRO_REPEAT && isIntroEligible && !videoError && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => finishIntroToBackdrop());
    } else {
      finishIntroToBackdrop();
    }
  };

  const handleVideoError = () => {
    setVideoError(true);
    if (watchdogTimerRef.current) {
      clearTimeout(watchdogTimerRef.current);
      watchdogTimerRef.current = null;
    }
    finishIntroToBackdrop();
  };

  const handleExploreScroll = () => {
    const aboutEl = document.getElementById('about');
    if (aboutEl) {
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia(REDUCED_MOTION_QUERY).matches;
      aboutEl.scrollIntoView({
        behavior: SCROLL_ANIMATIONS_ENABLED && !prefersReduced ? 'smooth' : 'auto',
      });
    }
  };

  const isVideoSlideActive = bgSlide === 0;
  const ambientBackdrop = imageSlides[0];
  const collectionsCount = content.collections?.categories?.length || 11;
  const marketsCount = content.countries?.list?.length || 8;
  const activeSlide = imageSlides[showcaseIdx] || ambientBackdrop;
  const activeSlideLabel = SLIDE_LABELS[showcaseIdx] || activeSlide?.title || 'Handcrafted Acacia Woodware';

  return (
    <section className="hero-section" ref={heroRef} aria-label="Hero Banner">
      {/* Ambient Full-Bleed Background Media */}
      <div className="hero-slideshow-container">
        {introVideo && isIntroEligible && !videoError && (
          <div
            className={`hero-slide-video ${isVideoSlideActive ? 'active' : ''}`}
            aria-hidden={!isVideoSlideActive}
          >
            <video
              ref={videoRef}
              src={introVideo.src}
              poster={introVideo.poster}
              muted
              playsInline
              loop={HERO_INTRO_REPEAT}
              preload="auto"
              aria-label={introVideo.alt}
              className="hero-video-element"
              onPlaying={handleVideoPlaying}
              onTimeUpdate={handleVideoTimeUpdate}
              onEnded={handleVideoEnded}
              onError={handleVideoError}
            />
          </div>
        )}

        {ambientBackdrop && (
          <img
            src={ambientBackdrop.src}
            alt=""
            aria-hidden="true"
            className={`hero-slide-img ${!isVideoSlideActive || !isIntroEligible || videoError ? 'active' : ''}`}
            width="1920"
            height="1080"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        )}

        {/* Editorial Warm-Espresso Directional Scrim */}
        <div
          className={`hero-gradient-overlay ${isVideoSlideActive ? 'is-video-active' : ''}`}
          aria-hidden="true"
        />
      </div>

      {/* Main Split Editorial Layout */}
      <div className="container hero-layout-container">
        <div className="hero-grid">
          {/* Left Column: Brand Value Proposition & Dual CTAs */}
          <div className="hero-editorial">
            <div className="eyebrow-container hero-eyebrow">
              <span className="eyebrow-dot" aria-hidden="true"></span>
              <span className="eyebrow-text">{content.hero.eyebrow}</span>
            </div>

            <h1 className="hero-headline">{content.hero.heading}</h1>

            <p className="hero-subtext">{content.hero.subtext}</p>

            <div className="hero-cta-group">
              <a href="#" className="btn btn-primary hero-btn" onClick={(e) => e.preventDefault()}>
                <span>{content.hero.button}</span>
                <svg
                  className="hero-btn-arrow"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>

              <a href="#" className="btn hero-btn-secondary" onClick={(e) => e.preventDefault()}>
                Explore Collections
              </a>
            </div>

            {/* Grounded Export Highlights Strip */}
            <div className="hero-trust-strip" aria-label="Export highlights">
              <div className="hero-trust-item">
                <span className="hero-trust-value">{collectionsCount}</span>
                <span className="hero-trust-label">Curated Collections</span>
              </div>
              <div className="hero-trust-divider" aria-hidden="true" />
              <div className="hero-trust-item">
                <span className="hero-trust-value">{marketsCount}+</span>
                <span className="hero-trust-label">Global Markets</span>
              </div>
              <div className="hero-trust-divider" aria-hidden="true" />
              <div className="hero-trust-item">
                <span className="hero-trust-value">100%</span>
                <span className="hero-trust-label">Sustainable Acacia</span>
              </div>
            </div>
          </div>

          {/* Right Column: Curated Product Showcase Card */}
          {imageSlides.length > 0 && (
            <div className="hero-showcase">
              <div className="hero-showcase-card">
                <div className="hero-showcase-frame">
                  {imageSlides.map((slide, index) => {
                    const isActive = index === showcaseIdx;
                    const isStudioCutout = index > 0;
                    return (
                      <img
                        key={slide.src}
                        src={slide.src}
                        alt={slide.alt}
                        className={`hero-showcase-img ${isStudioCutout ? 'is-contain' : ''} ${
                          isActive ? 'active' : ''
                        }`}
                        loading={index === 0 ? 'eager' : 'lazy'}
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    );
                  })}

                  <span className="hero-showcase-badge">Export Standard</span>
                </div>

                <div className="hero-showcase-footer">
                  <div className="hero-showcase-meta">
                    <span className="hero-showcase-kicker">Featured Craft</span>
                    <p className="hero-showcase-title">{activeSlideLabel}</p>
                  </div>

                  {imageSlides.length > 1 && (
                    <div className="hero-showcase-controls" role="group" aria-label="Showcase slides">
                      {imageSlides.map((slide, idx) => (
                        <button
                          key={slide.src}
                          type="button"
                          className={`hero-showcase-dot ${idx === showcaseIdx ? 'is-active' : ''}`}
                          onClick={() => setShowcaseIdx(idx)}
                          aria-label={`View showcase slide ${idx + 1}: ${SLIDE_LABELS[idx] || slide.alt}`}
                          aria-pressed={idx === showcaseIdx}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Scroll Down Cue */}
      <button
        type="button"
        className="hero-scroll-cue"
        onClick={handleExploreScroll}
        aria-label="Scroll down to explore"
      >
        <span className="hero-scroll-cue-label">Explore</span>
        <svg
          className="hero-scroll-cue-icon"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
    </section>
  );
}
