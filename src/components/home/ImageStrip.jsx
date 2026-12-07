import React, { useState } from 'react';
import { content } from '@/data/content.js';
import Lightbox from '@/components/common/Lightbox.jsx';
import SmoothImage from '@/components/common/SmoothImage.jsx';
import './ImageStrip.css';

export default function ImageStrip() {
  const images = content.images.strip;
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openLightbox = (index) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const prevImage = () => {
    setCurrentIndex(prev => (prev - 1 + images.length) % images.length);
  };

  const nextImage = () => {
    setCurrentIndex(prev => (prev + 1) % images.length);
  };

  return (
    <section className="section section-white strip-section" aria-label="Product Showcase Gallery">
      <div className="container">
        <div className="strip-grid">
          {images.map((item, index) => (
            <button
              key={index}
              type="button"
              className="strip-item-btn media-skeleton-surface"
              onClick={() => openLightbox(index)}
              aria-label={`Open full size preview: ${item.alt}`}
            >
              <SmoothImage
                src={item.src}
                alt={item.alt}
                className="img-standard strip-img"
                width="240"
                height="240"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <span className="strip-zoom-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <Lightbox
        isOpen={lightboxOpen}
        images={images}
        currentIndex={currentIndex}
        onClose={() => setLightboxOpen(false)}
        onPrev={prevImage}
        onNext={nextImage}
      />
    </section>
  );
}
