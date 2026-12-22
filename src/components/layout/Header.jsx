import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { content } from '@/data/content.js';
import SmoothImage from '@/components/common/SmoothImage.jsx';
import { scrollToTopIfHome } from '@/utils/helpers.js';
import './Header.css';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu cleanly on route navigation
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Close mobile menu on Escape key
  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const navItems = [
    { label: content.navigation.home, to: '/', end: true },
    // Placeholder links: only the home page is live for now
    { label: content.navigation.products, to: '#' },
    { label: content.navigation.about, to: '#' },
    { label: content.navigation.blog, to: '#' },
    { label: content.navigation.contact, to: '#' },
  ];

  const preventNav = (e) => e.preventDefault();

  return (
    <header className={`site-header ${isScrolled ? 'site-header--scrolled' : ''}`}>
      <div className="container header-container">
        {/* Brand Logo - Compact horizontal lockup for sleeker navbar */}
        <Link
          to="/"
          className="brand-logo"
          onClick={() => {
            closeMenu();
            scrollToTopIfHome();
          }}
          aria-label={`${content.brand.name} - Home`}
        >
          <div className="logo-icon-wrapper">
            <SmoothImage
              src={content.images.headerLogo || content.images.logo}
              alt={content.brand.name}
              className="header-logo-img"
              width="120"
              height="42"
              loading="eager"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="desktop-nav" aria-label="Main Navigation">
          {navItems.map((item) =>
            item.to === '#' ? (
              <a key={item.label} href="#" className="nav-link" onClick={preventNav}>
                {item.label}
              </a>
            ) : (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.end}
                className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              >
                {item.label}
              </NavLink>
            )
          )}
        </nav>

        {/* Header Action Button & Mobile Toggle */}
        <div className="header-actions">
          <a href="#" className="btn btn-primary header-contact-btn" onClick={preventNav}>
            {content.navigation.contactButton}
          </a>

          <button
            type="button"
            className="mobile-hamburger"
            onClick={toggleMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Toggle navigation menu"
          >
            <span className={`hamburger-bar ${menuOpen ? 'open' : ''}`}></span>
            <span className={`hamburger-bar ${menuOpen ? 'open' : ''}`}></span>
            <span className={`hamburger-bar ${menuOpen ? 'open' : ''}`}></span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer (kept mounted for smooth open & close transitions) */}
      <div
        id="mobile-nav-drawer"
        className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-hidden={!menuOpen}
        aria-label="Mobile Navigation"
      >
        <nav className="mobile-nav">
          {navItems.map((item) =>
            item.to === '#' ? (
              <a
                key={item.label}
                href="#"
                tabIndex={menuOpen ? 0 : -1}
                className="mobile-link"
                onClick={(e) => {
                  preventNav(e);
                  closeMenu();
                }}
              >
                {item.label}
              </a>
            ) : (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.end}
                tabIndex={menuOpen ? 0 : -1}
                className={({ isActive }) => (isActive ? 'mobile-link active' : 'mobile-link')}
                onClick={closeMenu}
              >
                {item.label}
              </NavLink>
            )
          )}
          <a
            href="#"
            tabIndex={menuOpen ? 0 : -1}
            className="btn btn-primary mobile-contact-btn"
            onClick={(e) => {
              preventNav(e);
              closeMenu();
            }}
          >
            {content.navigation.contactButton}
          </a>
        </nav>
      </div>
    </header>
  );
}
