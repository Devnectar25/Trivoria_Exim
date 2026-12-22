import React, { useEffect, useState } from 'react';
import { SCROLL_ANIMATIONS_ENABLED, REDUCED_MOTION_QUERY } from '@/config/animations.js';
import SmoothImage from '@/components/common/SmoothImage.jsx';
import './Lightbox.css';

export default function Lightbox({
  isOpen,
  images = [],
  currentIndex = 0,
  onClose,
  onPrev,
  onNext,
}) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [shouldRender, setShouldRender] = useState(isOpen);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      setIsClosing(false);
      return;
    }

    if (!shouldRender) return;

    if (!SCROLL_ANIMATIONS_ENABLED || prefersReducedMotion) {
      setShouldRender(false);
      setIsClosing(false);
      return;
    }

    setIsClosing(true);
    const timer = setTimeout(() => {
      setShouldRender(false);
      setIsClosing(false);
    }, 200);

    return () => clearTimeout(timer);
  }, [isOpen, shouldRender, prefersReducedMotion]);

  // Lock body scroll when open
  useEffect(() => {
    if (!shouldRender) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [shouldRender]);

  // Keyboard navigation: ESC, Left, Right
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        if (onPrev) onPrev();
      } else if (e.key === 'ArrowRight') {
        if (onNext) onNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onPrev, onNext]);

  if (!shouldRender || images.length === 0) return null;

  const currentImage = images[currentIndex] || images[0];

  return (
    <div
      className={`lightbox-backdrop ${isClosing ? 'is-closing' : ''}`}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Image Lightbox"
    >
      <div
        className={`lightbox-modal ${isClosing ? 'is-closing' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          className="lightbox-close-btn"
          onClick={onClose}
          aria-label="Close Lightbox"
        >
          &times;
        </button>

        {/* Previous Button */}
        {images.length > 1 && (
          <button
            type="button"
            className="lightbox-arrow lightbox-prev"
            onClick={onPrev}
            aria-label="Previous Image"
          >
            &#10094;
          </button>
        )}

        {/* Lightbox Media Stage */}
        <div className="lightbox-image-stage media-skeleton-surface" key={currentIndex}>
          {currentImage.video && !prefersReducedMotion ? (
            <video
              key={currentImage.video}
              src={currentImage.video}
              poster={currentImage.poster || currentImage.image || currentImage.src}
              autoPlay
              muted
              loop
              playsInline
              aria-label={currentImage.alt || currentImage.title || 'Full size product video showcase'}
              className="lightbox-active-video"
            />
          ) : (
            <SmoothImage
              src={currentImage.poster || currentImage.image || currentImage.src}
              alt={currentImage.alt || 'Full size product showcase'}
              className="lightbox-active-img"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          )}
        </div>

        {/* Next Button */}
        {images.length > 1 && (
          <button
            type="button"
            className="lightbox-arrow lightbox-next"
            onClick={onNext}
            aria-label="Next Image"
          >
            &#10095;
          </button>
        )}

        {/* Caption & Counter */}
        <div className="lightbox-caption-bar">
          <p className="lightbox-caption-text">
            {currentImage.alt || currentImage.title || ''}
          </p>
          {images.length > 1 && (
            <span className="lightbox-counter-badge">
              {currentIndex + 1} / {images.length}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
