import React from 'react';
import { Link } from 'react-router-dom';
import { content } from '@/data/content.js';
import SmoothImage from '@/components/common/SmoothImage.jsx';
import './CountriesSection.css';

export default function CountriesSection() {
  const getFlagSrc = (country) => {
    if (content.images.flags[country]) {
      return content.images.flags[country];
    }
    const slug = country.toLowerCase().replace(/\s+/g, '-');
    return `/images/flags/flag-${slug}.png`;
  };

  return (
    <section className="section section-white" aria-labelledby="countries-heading">
      <div className="container">
        <h2 id="countries-heading">{content.countries.heading}</h2>

        <div className="countries-grid">
          {content.countries.list.map((country, index) => (
            <Link
              key={index}
              to="/contact"
              className="country-card"
              aria-label={`Export inquiries for ${country}`}
            >
              <div className="country-flag-box media-skeleton-surface">
                <SmoothImage
                  src={getFlagSrc(country)}
                  alt={`Flag of ${country}`}
                  className="country-flag-img"
                  width="64"
                  height="44"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
              <span className="country-name">{country}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
