import React, { useState, useRef, useEffect } from 'react';
import { content } from '@/data/content.js';
import Lightbox from '@/components/common/Lightbox.jsx';
import SmoothImage from '@/components/common/SmoothImage.jsx';
import './TablewareSection.css';

import { REDUCED_MOTION_QUERY } from '@/config/animations.js';
export default function TablewareSection() {
  const slides = content.images.tableware;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [isNearViewport, setIsNearViewport] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const carouselRef = useRef(null);
  const videoRefs = useRef([]);
  const prevIndexRef = useRef(currentIndex);

  // Swipe support for mobile and touch devices
  const touchStartX = useRef(null);
  const touchEndX = useRef(null);
  const minSwipeDistance = 45;

  const prevSlide = () => {
    setCurrentIndex(prev => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setCurrentIndex(prev => (prev + 1) % slides.length);
  };

  const handleTouchStart = (e) => {
    touchEndX.current = null;
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > minSwipeDistance) {
      nextSlide();
    } else if (distance < -minSwipeDistance) {
      prevSlide();
    }
  };

  // Check prefers-reduced-motion
  useEffect(() => {
    const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // IntersectionObserver to observe viewport proximity and visibility
  useEffect(() => {
    const target = carouselRef.current;
    if (!target) return;

    // Preload when within 250px of viewport
    const nearObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsNearViewport(true);
        }
      },
      { rootMargin: '250px 0px' }
    );
    nearObserver.observe(target);

    // Playback visibility observer (threshold 0.25)
    const activeObserver = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting);
      },
      { threshold: 0.25 }
    );
    activeObserver.observe(target);

    return () => {
      nearObserver.disconnect();
      activeObserver.disconnect();
    };
  }, []);

  // Playback control:
  // - Only active slide plays, from start (currentTime = 0)
  // - Inactive slides pause & currentTime = 0
  // - Pauses when offscreen (or lightbox open)
  // - Resumes when onscreen
  useEffect(() => {
    const slideChanged = prevIndexRef.current !== currentIndex;
    prevIndexRef.current = currentIndex;

    videoRefs.current.forEach((video, index) => {
      if (!video) return;

      if (index === currentIndex) {
        if (slideChanged) {
          try {
            video.currentTime = 0;
          } catch (_) {}
        }
        if (isIntersecting && !prefersReducedMotion && !lightboxOpen) {
          const playPromise = video.play();
          if (playPromise !== undefined) {
            playPromise.catch(() => {});
          }
        } else {
          video.pause();
        }
      } else {
        video.pause();
        try {
          video.currentTime = 0;
        } catch (_) {}
      }
    });
  }, [currentIndex, isIntersecting, prefersReducedMotion, lightboxOpen]);

  // When active video ends, auto-advance to next slide (loops from 4 back to 1)
  const handleVideoEnded = (index) => {
    if (index === currentIndex && !prefersReducedMotion) {
      nextSlide();
    }
  };

  // Smart Preloading:
  // preload="auto" only for active slide
  // preload="metadata" for next slide
  // preload="none" for others
  // and only fetch when near viewport
  const getPreload = (index) => {
    if (!isNearViewport) return "none";
    if (index === currentIndex) return "auto";
    if (index === (currentIndex + 1) % slides.length) return "metadata";
    return "none";
  };

  return (
    <section className="section section-white tableware-section" id="tableware" aria-labelledby="tableware-heading">
      <div className="container tableware-header-container">
        <h2 id="tableware-heading" className="tableware-heading">{content.tableware.heading}</h2>
      </div>

      {/* Full-width Carousel: Edge to Edge of Viewport */}
      <div className="tableware-carousel" ref={carouselRef}>
        {/* Full-width Blurred Backdrop Layer */}
        <div className="tableware-backdrop-container" aria-hidden="true">
          {slides.map((slide, index) => (
            <img
              key={`backdrop-${index}`}
              src={slide.poster || slide.image || slide.src}
              alt=""
              className={`tableware-backdrop-img ${index === currentIndex ? 'active' : ''}`}
              loading={index === 0 ? "eager" : "lazy"}
              draggable="false"
            />
          ))}
          <div className="tableware-backdrop-overlay" />
        </div>

        {/* Foreground Carousel Stage */}
        <div className="tableware-carousel-stage">
          {/* Previous Navigation Arrow */}
          <button
            type="button"
            className="carousel-arrow prev"
            onClick={prevSlide}
            aria-label="Previous slide"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          {/* Main Picture Frame */}
          <div
            className="tableware-slide-wrapper media-skeleton-surface"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <button
              type="button"
              className="tableware-slide-btn"
              onClick={() => setLightboxOpen(true)}
              aria-label={`Open full size view for ${slides[currentIndex].alt}`}
            >
              <div className="tableware-slides-stack">
                {slides.map((slide, index) => {
                  const isActive = index === currentIndex;

                  if (slide.video && !prefersReducedMotion) {
                    return (
                      <video
                        key={slide.video}
                        ref={(el) => {
                          videoRefs.current[index] = el;
                        }}
                        src={slide.video}
                        poster={slide.poster || slide.image || slide.src}
                        muted
                        playsInline
                        preload={getPreload(index)}
                        aria-label={slide.alt}
                        className={`tableware-slide-img tableware-slide-video ${isActive ? 'active' : ''}`}
                        onEnded={() => handleVideoEnded(index)}
                      />
                    );
                  }

                  return (
                    <SmoothImage
                      key={slide.src}
                      src={slide.poster || slide.image || slide.src}
                      alt={slide.alt}
                      className={`tableware-slide-img ${isActive ? 'active' : ''}`}
                      width="1280"
                      height="720"
                      loading={index === 0 ? "eager" : "lazy"}
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  );
                })}
              </div>
              <span className="tableware-slide-caption" key={`cap-${currentIndex}`}>
                <span className="tableware-slide-counter">
                  {String(currentIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                </span>
                {slides[currentIndex].title && (
                  <span className="tableware-slide-title">{slides[currentIndex].title}</span>
                )}
              </span>
              <span className="tableware-zoom-badge">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                  <line x1="11" y1="8" x2="11" y2="14"></line>
                  <line x1="8" y1="11" x2="14" y2="11"></line>
                </svg>
                <span>View Full Size</span>
              </span>
            </button>
          </div>

          {/* Next Navigation Arrow */}
          <button
            type="button"
            className="carousel-arrow next"
            onClick={nextSlide}
            aria-label="Next slide"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </div>

      <div className="container tableware-controls-container">
        {/* Carousel Dots */}
        <div className="carousel-dots" role="tablist" aria-label="Tableware Collection Slides">
          {slides.map((_, index) => (
            <button
              key={index}
              type="button"
              className={`carousel-dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === currentIndex ? 'true' : undefined}
              role="tab"
              aria-selected={index === currentIndex}
            ></button>
          ))}
        </div>

        {/* Action Button */}
        <div className="tableware-cta">
          <a href="#" className="btn btn-primary tableware-btn" onClick={(e) => e.preventDefault()}>
            {content.tableware.button}
          </a>
        </div>
      </div>

      {/* Lightbox Modal */}
      <Lightbox
        isOpen={lightboxOpen}
        images={slides}
        currentIndex={currentIndex}
        onClose={() => setLightboxOpen(false)}
        onPrev={prevSlide}
        onNext={nextSlide}
      />
    </section>
  );
}
