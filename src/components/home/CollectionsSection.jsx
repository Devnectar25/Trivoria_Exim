import React from 'react';
import { Link } from 'react-router-dom';
import { content } from '@/data/content.js';
import SmoothImage from '@/components/common/SmoothImage.jsx';
import './CollectionsSection.css';

const categoryIdMap = {
  "Signature Collection": "signature",
  "Dining Collection": "dining",
  "Kitchen Collection": "kitchen",
  "Office Collection": "office",
  "Home Décor Collection": "home-decor",
  "Home Decor Collection": "home-decor",
  "Hospitality Collection": "hospitality",
  "Corporate Gifting Collection": "corporate-gifting",
  "Wellness Collection": "wellness",
  "Storage Collection": "storage",
  "Outdoor Collection": "outdoor",
  "Kids Collection": "kids"
};

export default function CollectionsSection() {
  return (
    <section className="section section-cream" id="collections" aria-labelledby="collections-heading">
      <div className="container">
        <h2 id="collections-heading">{content.collections.heading}</h2>

        <div className="collections-grid">
          {/* Left Column: Image (70% on desktop, 60% on tablet, 100% on mobile) */}
          <div className="collections-image-wrapper">
            <Link to="/our-products" className="collections-image-link media-skeleton-surface" aria-label={content.collections.heading}>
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
            </Link>
          </div>

          {/* Right Column: 11 Categories List & View More CTA (30% on desktop, 40% on tablet) */}
          <div className="collections-list-wrapper">
            <ul className="collections-list">
              {content.collections.categories.map((category, index) => {
                const targetId = categoryIdMap[category] || category.toLowerCase().replace(/ collection/i, '').replace(/[^a-z0-9]/g, '-');
                return (
                  <li key={index} className="collection-item">
                    <Link to={`/our-products#${targetId}`} className="collection-link">
                      <span className="bullet-icon" aria-hidden="true"></span>
                      <span className="collection-name">{category}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="collections-cta">
              <Link to="/our-products" className="btn btn-primary collections-btn">
                {content.collections.button}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
