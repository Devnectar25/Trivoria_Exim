import React, { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { content } from '@/data/content.js';
import SmoothImage from '@/components/common/SmoothImage.jsx';
import './KitchenwareSection.css';

import { REDUCED_MOTION_QUERY } from '@/config/animations.js';
export default function KitchenwareSection() {
  const videoRef = useRef(null);
  const [hasError, setHasError] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const kitchenwareImg = content.images.kitchenware;
  const videoSrc = kitchenwareImg?.video || content.kitchenware?.video;
  const posterSrc = kitchenwareImg?.poster || kitchenwareImg?.src || content.kitchenware?.poster;
  const altText = kitchenwareImg?.alt || content.kitchenware?.heading;

  // Check prefers-reduced-motion
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
    setPrefersReducedMotion(mediaQuery.matches);

    const handler = (e) => setPrefersReducedMotion(e.matches);
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handler);
      return () => mediaQuery.removeEventListener('change', handler);
    } else if (mediaQuery.addListener) {
      mediaQuery.addListener(handler);
      return () => mediaQuery.removeListener(handler);
    }
  }, []);

  // IntersectionObserver to play/pause video only when visible on screen
  useEffect(() => {
    if (!videoSrc || hasError || prefersReducedMotion) return;

    const videoEl = videoRef.current;
    if (!videoEl) return;

    // Ensure audio is muted
    videoEl.muted = true;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const playPromise = videoEl.play();
            if (playPromise !== undefined) {
              playPromise.catch(() => {
                // Ignore autoplay rejection
              });
            }
          } else {
            videoEl.pause();
          }
        });
      },
      {
        threshold: 0.25
      }
    );

    observer.observe(videoEl);

    return () => {
      observer.disconnect();
    };
  }, [videoSrc, hasError, prefersReducedMotion]);

  return (
    <section className="section section-cream" aria-labelledby="kitchenware-heading">
      <div className="container kitchenware-grid">
        {/* Left Column: Video */}
        <div className="kitchenware-image-wrapper">
          <Link
            to="/our-products"
            className="kitchenware-media-link"
            aria-label={content.kitchenware.heading}
          >
            <div className="kitchenware-media-frame media-skeleton-surface">
              {videoSrc && !hasError && !prefersReducedMotion ? (
                <video
                  ref={videoRef}
                  src={videoSrc}
                  poster={posterSrc}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label={altText}
                  className="kitchenware-video"
                  onError={() => setHasError(true)}
                >
                  <source src={videoSrc} type="video/mp4" />
                  <img
                    src={posterSrc}
                    alt={altText}
                    className="kitchenware-img"
                    width="600"
                    height="338"
                    loading="lazy"
                  />
                </video>
              ) : (
                <SmoothImage
                  src={posterSrc || kitchenwareImg.src}
                  alt={altText}
                  className="kitchenware-img"
                  width="600"
                  height="338"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              )}
            </div>
          </Link>
        </div>

        {/* Right Column: Copy */}
        <div className="kitchenware-content">
          <h2 id="kitchenware-heading" className="kitchenware-title">{content.kitchenware.heading}</h2>
          <p className="kitchenware-subheading">{content.kitchenware.subheading}</p>

          {content.kitchenware.paragraphs.map((p, index) => (
            <p key={index} className="kitchenware-text">{p}</p>
          ))}

          <div className="kitchenware-cta">
            <a href="#" className="btn btn-primary" onClick={(e) => e.preventDefault()}>
              {content.kitchenware.button}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
