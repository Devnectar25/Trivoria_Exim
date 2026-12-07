import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { content } from '@/data/content.js';
import { SCROLL_ANIMATIONS_ENABLED } from '@/config/animations.js';
import Lightbox from '@/components/common/Lightbox.jsx';
import SmoothImage from '@/components/common/SmoothImage.jsx';
import './OurProducts.css';

const COLLECTION_CONFIG = {
  signature: {
    bgColor: '#FFFFFF',
    blend: 'multiply'
  },
  dining: {
    bgColor: '#F0F0EC',
    blend: 'normal'
  },
  kitchen: {
    bgColor: '#FFFFFF',
    blend: 'multiply'
  },
  office: {
    bgColor: '#FFFFFF',
    blend: 'multiply'
  },
  storage: {
    bgColor: '#EFEFEE',
    blend: 'normal'
  },
  outdoor: {
    bgColor: '#FFFFFF',
    blend: 'multiply'
  },
  kids: {
    bgColor: '#DAD8D1',
    blend: 'normal'
  },
  hospitality: {
    bgColor: '#EDEDEC',
    blend: 'normal'
  },
  wellness: {
    bgColor: '#FFFFFF',
    blend: 'multiply'
  },
  'home-decor': {
    bgColor: '#FFFFFF',
    blend: 'multiply'
  },
  'corporate-gifting': {
    bgColor: '#FFFFFF',
    blend: 'multiply'
  }
};

function CollectionCardMedia({ col, isFirstInView }) {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const isIntersectingRef = useRef(false);
  const [shouldLoad, setShouldLoad] = useState(isFirstInView || false);
  const [hasError, setHasError] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });

  const config = COLLECTION_CONFIG[col.id] || {
    bgColor: '#FFFFFF',
    blend: 'multiply'
  };

  // Watch prefers-reduced-motion
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // 1. Observer for lazy loading: rootMargin 300px 0px
  useEffect(() => {
    if (!col.video || shouldLoad) return;
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      return;
    }

    const loadObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShouldLoad(true);
            loadObserver.disconnect();
          }
        });
      },
      { rootMargin: '300px 0px' }
    );

    loadObserver.observe(el);
    return () => loadObserver.disconnect();
  }, [col.video, shouldLoad]);

  // 2. Observer for playing while on screen (threshold 0.25) and pausing off screen
  useEffect(() => {
    if (!col.video || hasError || prefersReducedMotion) return;
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const playObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const videoEl = videoRef.current;
          const isVisible = entry.isIntersecting && entry.intersectionRatio >= 0.25;
          isIntersectingRef.current = isVisible;

          if (!videoEl) return;

          if (isVisible) {
            videoEl.muted = true;
            const playPromise = videoEl.play();
            if (playPromise !== undefined) {
              playPromise.catch(() => { });
            }
          } else {
            videoEl.pause();
          }
        });
      },
      { threshold: 0.25 }
    );

    playObserver.observe(el);
    return () => playObserver.disconnect();
  }, [col.video, hasError, prefersReducedMotion]);

  // When shouldLoad turns true and card is already in view, trigger play
  useEffect(() => {
    if (shouldLoad && isIntersectingRef.current && videoRef.current && !prefersReducedMotion) {
      videoRef.current.muted = true;
      videoRef.current.play().catch(() => { });
    }
  }, [shouldLoad, prefersReducedMotion]);

  const mediaStyle = {
    backgroundColor: config.bgColor,
    mixBlendMode: config.blend,
    width: '100%',
    height: '100%',
    maxWidth: '100%',
    maxHeight: '100%',
    objectFit: 'contain'
  };

  if (prefersReducedMotion || hasError || !col.video) {
    return (
      <div ref={containerRef} className="card-image-frame-inner" style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
        <SmoothImage
          src={col.image}
          alt={col.alt}
          className="card-product-img card-product-media-poster"
          style={mediaStyle}
          width="500"
          height="375"
          loading="lazy"
          onError={(e) => {
            if (!col.video) e.currentTarget.style.display = 'none';
          }}
        />
      </div>
    );
  }

  return (
    <div ref={containerRef} className="card-image-frame-inner" style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
      <video
        ref={videoRef}
        src={col.video}
        poster={col.image}
        autoPlay={!prefersReducedMotion}
        muted
        loop
        playsInline
        preload={isFirstInView ? 'metadata' : shouldLoad ? 'auto' : 'none'}
        aria-label={col.title}
        className="card-product-img card-product-video"
        style={mediaStyle}
        onLoadedData={() => {
          if (isIntersectingRef.current && !prefersReducedMotion && videoRef.current) {
            videoRef.current.play().catch(() => { });
          }
        }}
        onError={() => setHasError(true)}
      >
        <source src={col.video} type="video/mp4" />
        <img
          src={col.image}
          alt={col.alt}
          className="card-product-img card-product-media-poster"
          style={mediaStyle}
          width="500"
          height="375"
          loading="lazy"
        />
      </video>
    </div>
  );
}

export default function OurProducts() {
  const { hash } = useLocation();
  const { productsPage } = content;

  // Handle hash scrolling on page load or hash change
  useEffect(() => {
    if (hash) {
      const timer = setTimeout(() => {
        const id = hash.replace('#', '');
        const targetElement = document.getElementById(id);
        if (targetElement) {
          const prefersReduced =
            typeof window !== 'undefined' &&
            window.matchMedia &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          targetElement.scrollIntoView({
            behavior: SCROLL_ANIMATIONS_ENABLED && !prefersReduced ? 'smooth' : 'auto',
          });
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [hash]);

  // Active collection tracking & jump target highlight for sticky jump bar
  const [activeCollectionId, setActiveCollectionId] = useState(
    productsPage.collections[0]?.id || 'signature'
  );
  const [highlightedId, setHighlightedId] = useState(null);
  const highlightTimerRef = useRef(null);
  const jumpNavInnerRef = useRef(null);

  const triggerTargetHighlight = (id) => {
    if (!id) return;
    setActiveCollectionId(id);
    setHighlightedId(null);
    requestAnimationFrame(() => {
      setHighlightedId(id);
    });
    if (highlightTimerRef.current) clearTimeout(highlightTimerRef.current);
    highlightTimerRef.current = setTimeout(() => {
      setHighlightedId(null);
      highlightTimerRef.current = null;
    }, 1400);
  };

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      setTimeout(() => triggerTargetHighlight(id), 180);
    }
    return () => {
      if (highlightTimerRef.current) clearTimeout(highlightTimerRef.current);
    };
  }, [hash]);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const cards = document.querySelectorAll('.collection-card[id]');
    if (!cards.length) return;

    const spyObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveCollectionId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-22% 0px -60% 0px',
        threshold: 0
      }
    );

    cards.forEach((card) => spyObserver.observe(card));
    return () => spyObserver.disconnect();
  }, []);

  useEffect(() => {
    const navEl = jumpNavInnerRef.current;
    if (!navEl) return;
    const activePill = navEl.querySelector(`.jump-link-pill[href="#${activeCollectionId}"]`);
    if (activePill) {
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const targetLeft = activePill.offsetLeft - navEl.clientWidth / 2 + activePill.clientWidth / 2;
      navEl.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: SCROLL_ANIMATIONS_ENABLED && !prefersReduced ? 'smooth' : 'auto',
      });
    }
  }, [activeCollectionId]);

  // Gallery Carousel State
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [galleryDirection, setGalleryDirection] = useState('next');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxActiveIndex, setLightboxActiveIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState(null);

  const totalSlides = productsPage.gallerySlides.length;

  const prevSlide = () => {
    setGalleryDirection('prev');
    setGalleryIndex(prev => (prev - 1 + totalSlides) % totalSlides);
  };

  const nextSlide = () => {
    setGalleryDirection('next');
    setGalleryIndex(prev => (prev + 1) % totalSlides);
  };

  const goToSlide = (dotIdx) => {
    setGalleryDirection(dotIdx >= galleryIndex ? 'next' : 'prev');
    setGalleryIndex(dotIdx);
  };

  const openLightboxAt = (index) => {
    setLightboxActiveIndex(index);
    setLightboxOpen(true);
  };

  const handleTouchStart = (e) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    if (touchStartX === null) return;
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (diff > 50) {
      nextSlide();
    } else if (diff < -50) {
      prevSlide();
    }
    setTouchStartX(null);
  };

  // Determine window width for desktop (3 slides) vs mobile (1 slide)
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Compute visible slides
  const visibleIndices = isDesktop
    ? [
      galleryIndex,
      (galleryIndex + 1) % totalSlides,
      (galleryIndex + 2) % totalSlides
    ]
    : [galleryIndex];

  return (
    <main>
      {/* 1. PAGE HERO */}
      <section
        className="products-hero-section"
        aria-label="Products Hero"
      >
        <div
          className="products-hero-bg"
          style={{ backgroundImage: `url(${productsPage.hero.backgroundImage})` }}
          aria-hidden="true"
        ></div>
        <div className="products-hero-overlay" aria-hidden="true"></div>
        <div className="container products-hero-content">
          <h1 className="products-hero-title">{productsPage.hero.heading}</h1>
          <p className="products-hero-text">{productsPage.hero.text}</p>
        </div>
      </section>

      {/* Horizontal Collection Jump Bar */}
      <nav className="collection-jump-nav" aria-label="Collections Quick Links">
        <div className="container jump-nav-inner" ref={jumpNavInnerRef}>
          {productsPage.collections.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`jump-link-pill ${activeCollectionId === item.id ? 'active' : ''}`}
              onClick={() => triggerTargetHighlight(item.id)}
            >
              {item.title}
            </a>
          ))}
        </div>
      </nav>

      {/* 2. EXPLORE OUR COLLECTIONS */}
      <section className="section section-white" aria-labelledby="collections-heading">
        <div className="container">
          <div className="collections-page-header">
            <h2 id="collections-heading">{productsPage.collectionsHeading}</h2>
          </div>

          <div className="collection-cards-grid">
            {productsPage.collections.map((col, index) => {
              const isLast = index === productsPage.collections.length - 1;
              return (
                <article
                  key={col.id}
                  id={col.id}
                  className={`collection-card ${isLast ? 'span-full' : ''} ${highlightedId === col.id ? 'is-targeted' : ''}`}
                  aria-labelledby={`heading-${col.id}`}
                >
                  {/* Image Frame */}
                  <div
                    className="card-image-tile"
                    style={{
                      backgroundColor: (COLLECTION_CONFIG[col.id] || {}).blend === 'multiply'
                        ? 'var(--color-bg-cream)'
                        : (COLLECTION_CONFIG[col.id] || {}).bgColor
                    }}
                  >
                    <div
                      className={`card-image-frame${col.video ? ' has-video' : ''}`}
                      style={{
                        backgroundColor: (COLLECTION_CONFIG[col.id] || {}).blend === 'multiply'
                          ? 'transparent'
                          : (COLLECTION_CONFIG[col.id] || {}).bgColor
                      }}
                    >
                      <CollectionCardMedia col={col} isFirstInView={index === 0} />
                    </div>
                  </div>

                  {/* Content Body */}
                  <div className="card-content-body">
                    <h2 id={`heading-${col.id}`} className="card-collection-title">
                      {col.title}
                    </h2>

                    <div className="card-desc-wrap">
                      <span className="card-block-label">Description:</span>
                      <p className="card-description-text">{col.description}</p>
                    </div>

                    <div className="card-products-label-wrap">
                      <span className="card-block-label">Products:</span>
                    </div>

                    <div className="chips-container">
                      {col.products.map((prod, pIdx) => (
                        <span key={pIdx} className="product-chip">
                          {prod}
                        </span>
                      ))}
                    </div>

                    <div className="card-cta-footer">
                      <Link
                        to={productsPage.inquiryButtonLink}
                        className="btn btn-primary inquiry-btn"
                      >
                        {productsPage.inquiryButtonText}
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. TWO COLUMNS: WHY CHOOSE & PERFECT FOR INDUSTRIES */}
      <section className="section section-cream" aria-labelledby="why-choose-products-heading">
        <div className="container two-cols-grid">
          {/* Left Column */}
          <div className="feature-col-box">
            <h2 id="why-choose-products-heading" className="feature-col-title">
              {productsPage.twoColumns.leftHeading}
            </h2>
            <ul className="feature-check-list">
              {productsPage.twoColumns.leftItems.map((item, idx) => (
                <li key={idx} className="feature-check-item">
                  <svg className="feature-check-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" stroke="#9CD83C" strokeWidth="2" fill="none" />
                    <path d="M8 12.5L10.5 15L16 9.5" stroke="#9CD83C" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column */}
          <div className="feature-col-box">
            <h2 className="feature-col-title">
              {productsPage.twoColumns.rightHeading}
            </h2>
            <ul className="feature-check-list">
              {productsPage.twoColumns.rightItems.map((item, idx) => (
                <li key={idx} className="feature-check-item">
                  <svg className="feature-check-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" stroke="#9CD83C" strokeWidth="2" fill="none" />
                    <path d="M8 12.5L10.5 15L16 9.5" stroke="#9CD83C" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. PRODUCTS GALLERY */}
      <section className="section section-white" aria-labelledby="gallery-heading">
        <div className="container">
          <div className="gallery-section-header">
            <h2 id="gallery-heading">{productsPage.galleryHeading}</h2>
          </div>

          <div
            className="products-gallery-carousel"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {/* Gallery Slide Items Row */}
            <div className="gallery-slides-row">
              {visibleIndices.map((slideIdx, posIdx) => {
                const slide = productsPage.gallerySlides[slideIdx];
                return (
                  <button
                    key={`${galleryIndex}-${slideIdx}`}
                    type="button"
                    className={`gallery-item-btn media-skeleton-surface gallery-item-enter gallery-item-enter--${galleryDirection}`}
                    style={{ animationDelay: `${posIdx * 55}ms` }}
                    onClick={() => openLightboxAt(slideIdx)}
                    aria-label={`Open full size preview for gallery image ${slideIdx + 1}`}
                  >
                    <SmoothImage
                      src={slide.src}
                      alt={slide.alt || 'Wooden tableware product showcase'}
                      className="gallery-slide-img"
                      width="400"
                      height="300"
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                    <span className="gallery-zoom-badge" aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <circle cx="11" cy="11" r="8"></circle>
                        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                      </svg>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Arrows */}
            <button
              type="button"
              className="gallery-arrow-btn prev"
              onClick={prevSlide}
              aria-label="Previous gallery images"
            >
              &#10094;
            </button>
            <button
              type="button"
              className="gallery-arrow-btn next"
              onClick={nextSlide}
              aria-label="Next gallery images"
            >
              &#10095;
            </button>

            {/* Dots */}
            <div className="gallery-dots-row" role="tablist" aria-label="Gallery slide navigation">
              {productsPage.gallerySlides.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  type="button"
                  className={`gallery-dot ${dotIdx === galleryIndex ? 'active' : ''}`}
                  onClick={() => goToSlide(dotIdx)}
                  aria-label={`Slide ${dotIdx + 1}`}
                  role="tab"
                  aria-selected={dotIdx === galleryIndex}
                ></button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <Lightbox
        isOpen={lightboxOpen}
        images={productsPage.gallerySlides}
        currentIndex={lightboxActiveIndex}
        onClose={() => setLightboxOpen(false)}
        onPrev={() => setLightboxActiveIndex(prev => (prev - 1 + totalSlides) % totalSlides)}
        onNext={() => setLightboxActiveIndex(prev => (prev + 1) % totalSlides)}
      />
    </main>
  );
}
