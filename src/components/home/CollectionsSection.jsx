import React from 'react';
import { content } from '@/data/content.js';
import SmoothImage from '@/components/common/SmoothImage.jsx';
import './CollectionsSection.css';

export default function CollectionsSection() {
  return (
    <section className="section section-cream" id="collections" aria-labelledby="collections-heading">
      <div className="container">
        <h2 id="collections-heading">{content.collections.heading}</h2>

        <div className="collections-grid">
          {/* Left Column: Image (70% on desktop, 60% on tablet, 100% on mobile) */}
          <div className="collections-image-wrapper">
            <a href="#" onClick={(e) => e.preventDefault()} className="collections-image-link media-skeleton-surface" aria-label={content.collections.heading}>
              <SmoothImage
                src={content.images.collections.src}
                alt={content.images.collections.alt}
                className="collections-image"
                width="800"
                height="450"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </a>
          </div>

          {/* Right Column: 11 Categories List & View More CTA (30% on desktop, 40% on tablet) */}
          <div className="collections-list-wrapper">
            <ul className="collections-list">
              {content.collections.categories.map((category, index) => {
                return (
                  <li key={index} className="collection-item">
                    <a href="#" onClick={(e) => e.preventDefault()} className="collection-link">
                      <span className="bullet-icon" aria-hidden="true"></span>
                      <span className="collection-name">{category}</span>
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="collections-cta">
              <a href="#" onClick={(e) => e.preventDefault()} className="btn btn-primary collections-btn">
                {content.collections.button}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
