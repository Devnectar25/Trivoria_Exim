import React, { useState, useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { content } from '@/data/content.js';
import { SCROLL_ANIMATIONS_ENABLED, REDUCED_MOTION_QUERY } from '@/config/animations.js';
import LocationSection from '@/components/home/LocationSection.jsx';
import './Contact.css';

function validateField(field, value) {
  const trimmed = value.trim();
  if (!trimmed) {
    if (field === 'name') return 'Please enter your name.';
    if (field === 'email') return 'Please enter your email address.';
    if (field === 'phone') return 'Please enter your phone number.';
    return 'Please write a short message.';
  }
  if (field === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return 'Please enter a valid email address.';
  }
  if (field === 'phone' && trimmed.replace(/[^0-9]/g, '').length < 7) {
    return 'Please enter a valid phone number.';
  }
  if (field === 'name' && trimmed.length < 2) {
    return 'Please enter at least 2 characters.';
  }
  return '';
}

export default function Contact() {
  const { hash } = useLocation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState(null);

  useEffect(() => {
    if (hash === '#inquiry-form') {
      const timer = setTimeout(() => {
        const el = document.getElementById('inquiry-form');
        if (el) {
          const prefersReduced =
            typeof window !== 'undefined' &&
            window.matchMedia &&
            window.matchMedia(REDUCED_MOTION_QUERY).matches;
          el.scrollIntoView({
            behavior: SCROLL_ANIMATIONS_ENABLED && !prefersReduced ? 'smooth' : 'auto',
          });
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [hash]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);

    if (touched[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: validateField(name, value),
      }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const nextErrors = {
      name: validateField('name', formData.name),
      email: validateField('email', formData.email),
      phone: validateField('phone', formData.phone),
      message: validateField('message', formData.message),
    };
    setTouched({ name: true, email: true, phone: true, message: true });
    setErrors(nextErrors);

    if (Object.values(nextErrors).some(Boolean)) return;

    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', phone: '', message: '' });
    setTouched({});
    setErrors({});
    setSubmitted(false);
  };

  const handleWhatsAppSend = () => {
    const text = encodeURIComponent(
      `Hello ${content.brand.name},\n\nName: ${formData.name || 'Visitor'}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nMessage: ${formData.message}`
    );
    window.open(`${content.contact.whatsappUrl}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  const handleCopy = useCallback(async (key, value) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(value);
      }
      setCopiedField(key);
      setTimeout(() => {
        setCopiedField((curr) => (curr === key ? null : curr));
      }, 2000);
    } catch {
      // Clipboard blocked in restricted context; fail silently
    }
  }, []);

  const isFieldValid = (field) =>
    touched[field] && !errors[field] && formData[field].trim().length > 0;

  return (
    <main>
      <section className="section section-white contact-hero-section">
        <div className="container contact-page-grid">
          {/* Left Column: Direct Coordinates */}
          <div className="contact-details-box">
            <h1>{content.navigation.contact}</h1>
            <p className="contact-brand-summary">{content.brand.description}</p>

            <div className="contact-info-list">
              {/* Email Card */}
              <div className="contact-card">
                <div className="contact-card-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </div>
                <div className="contact-card-body">
                  <span className="contact-card-label">{content.contact.emailLabel}</span>
                  <a href={`mailto:${content.contact.email}`} className="contact-card-val anim-underline-link">
                    {content.contact.email}
                  </a>
                </div>
                <button
                  type="button"
                  className={`contact-copy-btn ${copiedField === 'email' ? 'is-copied' : ''}`}
                  onClick={() => handleCopy('email', content.contact.email)}
                  aria-label="Copy email address"
                >
                  {copiedField === 'email' ? 'Copied' : 'Copy'}
                </button>
              </div>

              {/* Phone Card */}
              <div className="contact-card">
                <div className="contact-card-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div className="contact-card-body">
                  <span className="contact-card-label">{content.contact.callLabel}</span>
                  <a href={`tel:${content.contact.phone.replace(/[^0-9+]/g, '')}`} className="contact-card-val anim-underline-link">
                    {content.contact.phone}
                  </a>
                </div>
                <button
                  type="button"
                  className={`contact-copy-btn ${copiedField === 'phone' ? 'is-copied' : ''}`}
                  onClick={() => handleCopy('phone', content.contact.phone)}
                  aria-label="Copy phone number"
                >
                  {copiedField === 'phone' ? 'Copied' : 'Copy'}
                </button>
              </div>

              {/* Address Card */}
              <div className="contact-card">
                <div className="contact-card-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div className="contact-card-body">
                  <span className="contact-card-label">{content.contact.addressLabel || 'Address'}</span>
                  <p className="contact-card-address">{content.contact.address}</p>
                </div>
              </div>
            </div>

            <div className="whatsapp-action-box">
              <a
                href={content.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary contact-direct-whatsapp"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
                </svg>
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Column: Simple & Friendly Inquiry Form */}
          <div className="contact-form-box" id="inquiry-form" style={{ scrollMarginTop: '96px' }}>
            <div className="contact-form-header">
              <h2 className="contact-form-title">Send Us a Message</h2>
              <p className="contact-form-subtitle">
                Fill in your details below and we will get back to you soon.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="inquiry-form" noValidate>
              {/* Your Name */}
              <div className={`form-group ${errors.name ? 'has-error' : ''} ${isFieldValid('name') ? 'is-valid' : ''}`}>
                <label htmlFor="contact-name" className="field-label">
                  Your Name
                </label>
                <div className="input-shell">
                  <span className="input-icon" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </span>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Enter your name"
                    required
                    className="form-input with-icon"
                  />
                  {isFieldValid('name') && <span className="input-valid-dot" aria-hidden="true">✓</span>}
                </div>
                {errors.name && <span className="field-error">{errors.name}</span>}
              </div>

              {/* Email & Phone Row */}
              <div className="form-row-2col">
                <div className={`form-group ${errors.email ? 'has-error' : ''} ${isFieldValid('email') ? 'is-valid' : ''}`}>
                  <label htmlFor="contact-email" className="field-label">
                    Email
                  </label>
                  <div className="input-shell">
                    <span className="input-icon" aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="4" width="20" height="16" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                    </span>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Enter your email"
                      required
                      className="form-input with-icon"
                    />
                    {isFieldValid('email') && <span className="input-valid-dot" aria-hidden="true">✓</span>}
                  </div>
                  {errors.email && <span className="field-error">{errors.email}</span>}
                </div>

                <div className={`form-group ${errors.phone ? 'has-error' : ''} ${isFieldValid('phone') ? 'is-valid' : ''}`}>
                  <label htmlFor="contact-phone" className="field-label">
                    Phone Number
                  </label>
                  <div className="input-shell">
                    <span className="input-icon" aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </span>
                    <input
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Enter your phone number"
                      required
                      className="form-input with-icon"
                    />
                    {isFieldValid('phone') && <span className="input-valid-dot" aria-hidden="true">✓</span>}
                  </div>
                  {errors.phone && <span className="field-error">{errors.phone}</span>}
                </div>
              </div>

              {/* Message */}
              <div className={`form-group ${errors.message ? 'has-error' : ''} ${isFieldValid('message') ? 'is-valid' : ''}`}>
                <label htmlFor="contact-message" className="field-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="How can we help you?"
                  rows="4"
                  required
                  className="form-textarea"
                ></textarea>
                {errors.message && <span className="field-error">{errors.message}</span>}
              </div>

              {/* Action Buttons */}
              <div className="form-actions">
                <button type="submit" className="btn btn-primary submit-inquiry-btn">
                  <span>Send Message</span>
                  <svg className="btn-arrow-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={handleWhatsAppSend}
                  className="btn btn-white whatsapp-send-btn"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
                  </svg>
                  <span>WhatsApp</span>
                </button>
              </div>

              {/* Animated Success Confirmation */}
              {submitted && (
                <div className="form-feedback" role="alert">
                  <svg
                    className="form-feedback-check"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle className="check-circle" cx="12" cy="12" r="10" />
                    <path className="check-tick" d="M8 12.5L10.8 15.3L16.5 9.5" />
                  </svg>
                  <div className="form-feedback-content">
                    <span className="form-feedback-title">
                      Thank you! Your inquiry has been received.
                    </span>
                  </div>
                  <button
                    type="button"
                    className="form-reset-btn"
                    onClick={handleReset}
                  >
                    Send another
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      <LocationSection />
    </main>
  );
}
