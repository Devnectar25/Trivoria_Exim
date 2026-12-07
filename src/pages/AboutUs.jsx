import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { content } from '@/data/content.js';
import Lightbox from '@/components/common/Lightbox.jsx';
import SmoothImage from '@/components/common/SmoothImage.jsx';
import './AboutUs.css';

export default function AboutUs() {
  const { aboutPage } = content;

  // Section 2: About Carousel State & Handlers
  const [aboutSlideIndex, setAboutSlideIndex] = useState(0);
  const [aboutTouchStartX, setAboutTouchStartX] = useState(null);

  const prevAboutSlide = () => {
    setAboutSlideIndex(prev => 
      (prev - 1 + aboutPage.aboutSection.slides.length) % aboutPage.aboutSection.slides.length
    );
  };

  const nextAboutSlide = () => {
    setAboutSlideIndex(prev => 
      (prev + 1) % aboutPage.aboutSection.slides.length
    );
  };

  const handleAboutTouchStart = (e) => {
    setAboutTouchStartX(e.touches[0].clientX);
  };

  const handleAboutTouchEnd = (e) => {
    if (aboutTouchStartX === null) return;
    const diff = aboutTouchStartX - e.changedTouches[0].clientX;
    if (diff > 45) {
      nextAboutSlide();
    } else if (diff < -45) {
      prevAboutSlide();
    }
    setAboutTouchStartX(null);
  };

  // Section 4: Why Choose Us Carousel & Lightbox State
  const [whyChooseSlideIndex, setWhyChooseSlideIndex] = useState(0);
  const [whyChooseLightboxOpen, setWhyChooseLightboxOpen] = useState(false);
  const [whyTouchStartX, setWhyTouchStartX] = useState(null);

  const prevWhySlide = () => {
    setWhyChooseSlideIndex(prev => 
      (prev - 1 + aboutPage.whyChooseSection.slides.length) % aboutPage.whyChooseSection.slides.length
    );
  };

  const nextWhySlide = () => {
    setWhyChooseSlideIndex(prev => 
      (prev + 1) % aboutPage.whyChooseSection.slides.length
    );
  };

  const handleWhyTouchStart = (e) => {
    setWhyTouchStartX(e.touches[0].clientX);
  };

  const handleWhyTouchEnd = (e) => {
    if (whyTouchStartX === null) return;
    const diff = whyTouchStartX - e.changedTouches[0].clientX;
    if (diff > 45) {
      nextWhySlide();
    } else if (diff < -45) {
      prevWhySlide();
    }
    setWhyTouchStartX(null);
  };

  // Section 6: Certifications Lightbox State
  const [certLightboxOpen, setCertLightboxOpen] = useState(false);
  const [activeCertIndex, setActiveCertIndex] = useState(0);

  const openCertLightbox = (index) => {
    setActiveCertIndex(index);
    setCertLightboxOpen(true);
  };

  const prevCert = () => {
    setActiveCertIndex(prev => 
      (prev - 1 + aboutPage.certificationsSection.certifications.length) % aboutPage.certificationsSection.certifications.length
    );
  };

  const nextCert = () => {
    setActiveCertIndex(prev => 
      (prev + 1) % aboutPage.certificationsSection.certifications.length
    );
  };

  return (
    <main>
      {/* 1. PAGE HERO */}
      <section 
        className="about-hero-section" 
        aria-label="About Page Hero"
      >
        <div
          className="about-hero-bg"
          style={{ backgroundImage: `url(${aboutPage.hero.backgroundImage})` }}
          aria-hidden="true"
        ></div>
        <div className="about-hero-overlay" aria-hidden="true"></div>
        <div className="container about-hero-content">
          <span className="about-hero-label">{aboutPage.hero.label}</span>
          <div className="about-hero-rule" aria-hidden="true"></div>
          <h1 className="about-hero-title">
            <span className="title-dark">{aboutPage.hero.titleLine1}</span>
            <span className="title-orange">{aboutPage.hero.titleLine2}</span>
          </h1>
        </div>
      </section>

      {/* 2. ABOUT TRIVORIA EXIM */}
      <section className="section section-white" aria-labelledby="about-trivoria-heading">
        <div className="container about-company-grid">
          {/* Left: Carousel with Dots */}
          <div 
            className="carousel-frame"
            onTouchStart={handleAboutTouchStart}
            onTouchEnd={handleAboutTouchEnd}
          >
            <div className="carousel-slide-img-wrapper media-skeleton-surface">
              {aboutPage.aboutSection.slides.map((slide, index) => (
                <SmoothImage
                  key={slide.src}
                  src={slide.src}
                  alt={slide.alt}
                  className={`carousel-slide-img ${index === aboutSlideIndex ? 'active' : ''}`}
                  aria-hidden={index !== aboutSlideIndex}
                  width="600"
                  height="450"
                  loading={index === 0 ? 'eager' : 'lazy'}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              ))}
            </div>
            {/* Dots */}
            <div className="carousel-dots-row" role="tablist" aria-label="About slides">
              {aboutPage.aboutSection.slides.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  className={`carousel-dot-btn ${index === aboutSlideIndex ? 'active' : ''}`}
                  onClick={() => setAboutSlideIndex(index)}
                  aria-label={`Slide ${index + 1}`}
                  role="tab"
                  aria-selected={index === aboutSlideIndex}
                ></button>
              ))}
            </div>
          </div>

          {/* Right: Text */}
          <div className="about-company-text">
            <h2 id="about-trivoria-heading">{aboutPage.aboutSection.heading}</h2>
            {aboutPage.aboutSection.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* 3. MEET OUR FOUNDERS */}
      <section className="section section-cream" aria-labelledby="founders-heading">
        <div className="container">
          <div className="founders-header">
            <h2 id="founders-heading">{aboutPage.foundersSection.heading}</h2>
            {aboutPage.foundersSection.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          {/* Three Founder Cards */}
          <div className="founders-grid">
            {aboutPage.foundersSection.founders.map((founder, idx) => (
              <div key={idx} className="founder-card">
                <div className="founder-img-frame media-skeleton-surface">
                  <SmoothImage
                    src={founder.image}
                    alt={founder.alt}
                    className="founder-img"
                    width="400"
                    height="500"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
                <div className="founder-info">
                  <h3 className="founder-name">{founder.name}</h3>
                  <p className="founder-role">{founder.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US */}
      <section className="section section-white" aria-labelledby="why-choose-heading">
        <div className="container why-choose-grid">
          {/* Left: Checklist */}
          <div className="why-choose-text">
            <h2 id="why-choose-heading">{aboutPage.whyChooseSection.heading}</h2>
            <ul className="checklist">
              {aboutPage.whyChooseSection.checklist.map((item, idx) => (
                <li key={idx} className="checklist-item">
                  <svg className="checklist-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" stroke="#9CD83C" strokeWidth="2" fill="none" />
                    <path d="M8 12.5L10.5 15L16 9.5" stroke="#9CD83C" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Warehouse Carousel with Arrows */}
          <div 
            className="why-choose-carousel-container"
            onTouchStart={handleWhyTouchStart}
            onTouchEnd={handleWhyTouchEnd}
          >
            <button
              type="button"
              className="why-choose-slide-btn"
              onClick={() => setWhyChooseLightboxOpen(true)}
              aria-label={`Open full size view for ${aboutPage.whyChooseSection.slides[whyChooseSlideIndex].alt}`}
            >
              <div className="why-choose-slides-stack media-skeleton-surface">
                {aboutPage.whyChooseSection.slides.map((slide, index) => (
                  <SmoothImage
                    key={slide.src}
                    src={slide.src}
                    alt={slide.alt}
                    className={`why-choose-img ${index === whyChooseSlideIndex ? 'active' : ''}`}
                    aria-hidden={index !== whyChooseSlideIndex}
                    width="600"
                    height="450"
                    loading={index === 0 ? 'eager' : 'lazy'}
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                ))}
              </div>
              <span className="why-choose-zoom-hint">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
                <span>View Full Size</span>
              </span>
            </button>

            {/* Prev/Next Navigation Arrows */}
            <button
              type="button"
              className="carousel-arrow-btn prev"
              onClick={prevWhySlide}
              aria-label="Previous slide"
            >
              &#10094;
            </button>
            <button
              type="button"
              className="carousel-arrow-btn next"
              onClick={nextWhySlide}
              aria-label="Next slide"
            >
              &#10095;
            </button>
          </div>
        </div>
      </section>

      {/* 5. OUR VISION and OUR MISSION */}
      <section className="section section-cream" aria-labelledby="vision-heading">
        <div className="container vision-mission-grid">
          {/* Left: Image */}
          <div className="vision-mission-img-wrapper media-skeleton-surface">
            <SmoothImage
              src={aboutPage.visionMissionSection.image.src}
              alt={aboutPage.visionMissionSection.image.alt}
              className="vision-mission-img"
              width="600"
              height="450"
              loading="lazy"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>

          {/* Right: Vision & Mission Copy */}
          <div className="vision-mission-text">
            <div className="vm-block">
              <h2 id="vision-heading">{aboutPage.visionMissionSection.visionHeading}</h2>
              <p>{aboutPage.visionMissionSection.visionText}</p>
            </div>
            <div className="vm-block">
              <h2>{aboutPage.visionMissionSection.missionHeading}</h2>
              <p>{aboutPage.visionMissionSection.missionText}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. OUR CERTIFICATIONS */}
      <section className="section section-white certifications-section" aria-labelledby="certifications-heading">
        <div className="container">
          <h2 id="certifications-heading">{aboutPage.certificationsSection.heading}</h2>

          <div className="certs-grid">
            {aboutPage.certificationsSection.certifications.map((cert, idx) => (
              <button
                key={idx}
                type="button"
                className="cert-tile"
                onClick={() => openCertLightbox(idx)}
                aria-label={`View ${cert.alt} certificate logo in full size`}
              >
                <SmoothImage
                  src={cert.image}
                  alt={cert.alt}
                  className="cert-logo"
                  width="180"
                  height="80"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CTA BAND */}
      <section className="section section-cream cta-band" aria-labelledby="cta-heading">
        <div className="container cta-band-content">
          <h2 id="cta-heading">{aboutPage.ctaSection.heading}</h2>
          <p>{aboutPage.ctaSection.text}</p>
          <Link to={aboutPage.ctaSection.buttonLink} className="btn btn-primary cta-btn">
            {aboutPage.ctaSection.button}
          </Link>
        </div>
      </section>

      {/* Lightbox for Section 4 (Why Choose Us Carousel) */}
      <Lightbox
        isOpen={whyChooseLightboxOpen}
        images={aboutPage.whyChooseSection.slides}
        currentIndex={whyChooseSlideIndex}
        onClose={() => setWhyChooseLightboxOpen(false)}
        onPrev={prevWhySlide}
        onNext={nextWhySlide}
      />

      {/* Lightbox for Section 6 (Certifications) */}
      <Lightbox
        isOpen={certLightboxOpen}
        images={aboutPage.certificationsSection.certifications.map(c => ({
          src: c.image,
          alt: c.alt
        }))}
        currentIndex={activeCertIndex}
        onClose={() => setCertLightboxOpen(false)}
        onPrev={prevCert}
        onNext={nextCert}
      />
    </main>
  );
}
