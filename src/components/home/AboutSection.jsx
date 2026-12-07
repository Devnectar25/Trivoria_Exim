import React from 'react';
import { Link } from 'react-router-dom';
import { content } from '@/data/content.js';
import SmoothImage from '@/components/common/SmoothImage.jsx';
import './AboutSection.css';

export default function AboutSection() {
  return (
    <section className="section section-white" id="about" aria-labelledby="about-heading">
      <div className="container about-grid">
        {/* Left Column: Image */}
        <div className="about-image-wrapper">
          <div className="about-image-frame media-skeleton-surface">
            <SmoothImage
              src={content.images.about.src}
              srcSet={content.images.about.srcSet}
              sizes="(min-width: 1024px) 600px, 100vw"
              alt={content.images.about.alt}
              className="about-image"
              width="1400"
              height="1400"
              loading="lazy"
              decoding="async"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
        </div>

        {/* Right Column: Content */}
        <div className="about-content">
          <h2 id="about-heading" className="about-title">{content.about.heading}</h2>

          {content.about.paragraphs.map((p, index) => (
            <p key={index} className="about-text">{p}</p>
          ))}

          <ul className="about-features" aria-label="Key Features">
            {content.about.features.map((feature, index) => (
              <li key={index} className="feature-item">
                <span className="bullet-icon" aria-hidden="true"></span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <Link to="/about-us" className="btn btn-primary">
            {content.about.button}
          </Link>
        </div>
      </div>
    </section>
  );
}
