import React from 'react';
import { content } from '@/data/content.js';
import './LocationSection.css';

export default function LocationSection() {
  return (
    <section className="section-location" aria-label="Office Location Map">
      <div className="container">
        <div className="map-wrapper">
          {/* Stylized Clean Vector Map Layout */}
          <svg className="map-vector" preserveAspectRatio="none" viewBox="0 0 1000 450" aria-hidden="true">
            <rect fill="#e9eff2" height="450" width="1000" />
            <path d="M 0,220 C 180,210 280,260 410,230 C 520,200 620,170 780,210 C 880,230 960,260 1000,280 L 1000,340 C 920,320 830,290 750,280 C 600,260 480,310 360,330 C 240,350 120,330 0,340 Z" fill="#d2e3ee" />
            <path d="M 0,90 L 1000,110" stroke="#ffffff" strokeWidth="8" />
            <path d="M 0,90 L 1000,110" stroke="#f6c28b" strokeWidth="4" />
            <path d="M 120,0 L 160,450" stroke="#ffffff" strokeWidth="7" />
            <path d="M 120,0 L 160,450" stroke="#ffd199" strokeWidth="3" />
            <path d="M 450,0 L 520,450" stroke="#ffffff" strokeWidth="10" />
            <path d="M 450,0 L 520,450" stroke="#f49c52" strokeWidth="6" />
            <path d="M 0,380 L 1000,390" stroke="#ffffff" strokeWidth="6" />
            <path d="M 720,0 L 760,450" stroke="#ffffff" strokeWidth="7" />
            <path d="M 720,0 L 760,450" stroke="#f5cb98" strokeWidth="3" />
            <path d="M 300,100 L 700,350" stroke="#ffffff" strokeWidth="5" />
            <path d="M 0,280 L 400,280" stroke="#ffffff" strokeWidth="5" />
            <rect fill="#e0e8dc" height="60" rx="8" width="120" x="320" y="30" />
            <rect fill="#dce6eb" height="70" rx="8" width="140" x="580" y="40" />
            <rect fill="#e3ecdf" height="50" rx="8" width="90" x="200" y="140" />
            <rect fill="#dee7e2" height="65" rx="8" width="130" x="600" y="290" />
            {/* Location Marker Pulse */}
            <circle className="map-pulse-ring" cx="510" cy="190" fill="#E46424" fillOpacity="0.28" r="28" />
            <circle className="map-pulse-ring map-pulse-ring--delayed" cx="510" cy="190" fill="#E46424" fillOpacity="0.18" r="28" />
            {/* Pin Shape */}
            <g className="map-pin-marker">
              <path d="M 510,165 C 499,165 490,174 490,185 C 490,198 510,215 510,215 C 510,215 530,198 530,185 C 530,174 521,165 510,165 Z" fill="#E46424" />
              <circle cx="510" cy="184" fill="#ffffff" r="5" />
            </g>
          </svg>

          {/* Location Info Overlay Card */}
          <div className="location-card">
            <div className="location-card-header">
              <span className="location-card-dot" aria-hidden="true"></span>
              <h3 className="location-card-title">{content.location.title}</h3>
            </div>
            <p className="location-card-address">{content.location.address}</p>
            <a
              href={content.location.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="location-card-btn"
            >
              <svg className="location-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>{content.location.button}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
