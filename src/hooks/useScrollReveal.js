import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ANIMATION_CONFIG, SCROLL_ANIMATIONS_ENABLED, REDUCED_MOTION_QUERY } from '@/config/animations.js';

/**
 * Validates if an element should be excluded from scroll reveal tagging.
 * Avoids fixed/sticky bars, raw form controls, carousels' inner slides/controls,
 * videos, iframes, SVGs, and modals.
 */
function isExcluded(el) {
  if (!el || el.nodeType !== 1) return true;

  const tag = el.tagName.toLowerCase();
  if (
    [
      'header',
      'video',
      'iframe',
      'input',
      'textarea',
      'select',
      'form',
      'label',
      'option',
      'svg',
      'path',
      'circle',
      'line',
      'polyline',
      'rect',
    ].includes(tag)
  ) {
    return true;
  }

  if (
    el.closest(
      'header, .site-header, .collection-jump-nav, ' +
        '.floating-widgets-aside, .floating-whatsapp, .chatbot-window, .lightbox-backdrop, .modal, .mobile-drawer, ' +
        '.hero-slideshow-container, .hero-slide-img, .hero-gradient-overlay, ' +
        '.tableware-backdrop-container, .tableware-backdrop-img, .tableware-slide-wrapper, ' +
        '.tableware-slide-btn, .tableware-slides-stack, .tableware-slide-video, ' +
        '.carousel-arrow, .carousel-arrow-btn, .carousel-dots-row, .dots-container, ' +
        '.card-image-tile, .card-image-frame, .card-product-img, .card-product-video, ' +
        '.map-vector, .map-iframe, form, [role="dialog"]'
    )
  ) {
    return true;
  }

  const style = window.getComputedStyle(el);
  if (style.position === 'fixed' || style.position === 'sticky') {
    return true;
  }

  if (el.querySelector('.collection-jump-nav, header, .floating-widgets-aside')) {
    return true;
  }

  return false;
}

function getRevealDurationMs(type) {
  if (type === 'card' || type === 'image' || type === 'block') {
    return ANIMATION_CONFIG.durationSlowMs;
  }
  return ANIMATION_CONFIG.durationBaseMs;
}

/**
 * Reusable page-load stagger and IntersectionObserver scroll-reveal controller.
 * Triggers once per element using transform and opacity only, then cleans up
 * so interactive hover transforms operate cleanly.
 */
export function useScrollReveal() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    if (typeof window === 'undefined') return;
    const root = document.documentElement;

    if (!SCROLL_ANIMATIONS_ENABLED) {
      root.classList.remove('js-anim', 'has-smooth-scroll');
      root.classList.add('no-animations');
      return;
    }

    root.classList.remove('no-animations');

    const prefersReducedMotion =
      window.matchMedia &&
      window.matchMedia(REDUCED_MOTION_QUERY).matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      root.classList.remove('js-anim', 'has-smooth-scroll');
      return;
    }

    root.classList.add('js-anim', 'has-smooth-scroll');

    const observedElements = new Set();
    const completionTimers = new Map();
    const rafIds = [];
    let scrollRafId = null;

    const markComplete = (el) => {
      if (!el) return;
      el.style.willChange = 'auto';
      el.classList.add('reveal-complete');
      if (completionTimers.has(el)) {
        clearTimeout(completionTimers.get(el));
        completionTimers.delete(el);
      }
    };

    const revealElement = (el) => {
      if (!el || el.classList.contains('is-in')) return;

      const type = el.getAttribute('data-reveal') || 'block';
      const delay = parseInt(el.getAttribute('data-reveal-delay') || '0', 10) || 0;
      const duration = getRevealDurationMs(type);

      el.style.willChange = 'opacity, transform';
      el.classList.add('is-in');

      const timer = setTimeout(() => {
        markComplete(el);
      }, delay + duration + 60);
      completionTimers.set(el, timer);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target;
          if (entry.isIntersecting) {
            revealElement(el);
            observer.unobserve(el);
            observedElements.delete(el);
          }
        });
      },
      {
        threshold: ANIMATION_CONFIG.scrollThreshold,
        rootMargin: '0px 0px -24px 0px',
      }
    );

    const tag = (el, type, delay = 0) => {
      if (!el || isExcluded(el) || el.hasAttribute('data-reveal')) return false;
      el.setAttribute('data-reveal', type);
      el.setAttribute('data-reveal-delay', String(delay));
      el.style.setProperty('--reveal-delay', `${delay}ms`);
      return true;
    };

    const tagStaggered = (
      elements,
      type,
      stepMs = ANIMATION_CONFIG.staggerMs,
      maxSteps = ANIMATION_CONFIG.maxStaggerSteps,
      baseDelay = 0
    ) => {
      if (!elements) return;
      Array.from(elements).forEach((el, index) => {
        const step = Math.min(index, maxSteps);
        const delay = baseDelay + step * stepMs;
        tag(el, type, delay);
      });
    };

    const setupElements = () => {
      const main = document.querySelector('main');
      const footer = document.querySelector('footer.site-footer');
      if (!main && !footer) return;

      if (main) {
        // --- PAGE BANNERS ---
        tag(main.querySelector('.about-hero-section .about-hero-label'), 'hero', 0);
        tag(main.querySelector('.about-hero-section .about-hero-rule'), 'rule', 65);
        tag(main.querySelector('.about-hero-section .about-hero-title'), 'hero', 130);

        tag(main.querySelector('.products-hero-section .products-hero-title'), 'hero', 0);
        tag(main.querySelector('.products-hero-section .products-hero-text'), 'hero', 80);

        // --- HOME PAGE SECTIONS ---
        tag(main.querySelector('#about .about-image-frame'), 'image', 65);
        tag(main.querySelector('#about .about-title'), 'heading', 0);
        main.querySelectorAll('#about .about-text').forEach((p, idx) => tag(p, 'text', 65 + idx * 60));
        tagStaggered(main.querySelectorAll('#about .about-features > .feature-item'), 'list-item', 55, 8, 120);
        tag(main.querySelector('#about .about-content > .btn'), 'block', 200);

        tag(main.querySelector('#collections-heading'), 'heading', 0);
        tag(main.querySelector('#collections .collections-image-link'), 'image', 65);
        tagStaggered(main.querySelectorAll('#collections .collections-list > .collection-item'), 'list-item', 45, 11, 65);
        tag(main.querySelector('#collections .collections-cta'), 'block', 200);

        tag(main.querySelector('#tableware-heading'), 'heading', 0);
        tag(main.querySelector('#tableware .tableware-carousel'), 'block', 80);
        tag(main.querySelector('#tableware .tableware-controls-container'), 'block', 140);

        tag(main.querySelector('#reviews-heading'), 'heading', 0);
        tagStaggered(main.querySelectorAll('#reviews .reviews-grid > .review-split-card'), 'card', 80, 4, 50);

        tagStaggered(main.querySelectorAll('.strip-section .strip-grid > .strip-item-btn'), 'scale', 60, 6, 0);

        tag(main.querySelector('.kitchenware-image-wrapper'), 'block', 65);
        tag(main.querySelector('.kitchenware-title, #kitchenware-heading'), 'heading', 0);
        tag(main.querySelector('.kitchenware-subheading'), 'text', 65);
        main.querySelectorAll('.kitchenware-text').forEach((p, idx) => tag(p, 'text', 120 + idx * 60));
        tag(main.querySelector('.kitchenware-cta, .kitchenware-content > .btn'), 'block', 200);

        tag(main.querySelector('#countries-heading'), 'heading', 0);
        tagStaggered(main.querySelectorAll('.countries-grid > .country-card'), 'scale', 50, 9, 40);

        tag(main.querySelector('.section-location .map-wrapper'), 'block', 0);
        tag(main.querySelector('.section-location .location-card'), 'card', 90);

        // --- ABOUT US PAGE ---
        tag(main.querySelector('#about-trivoria-heading'), 'heading', 0);
        main.querySelectorAll('.about-company-text > p').forEach((p, idx) => tag(p, 'text', 65 + idx * 65));
        tag(main.querySelector('.about-company-grid > .carousel-frame'), 'block', 75);

        tag(main.querySelector('#founders-heading'), 'heading', 0);
        main.querySelectorAll('.founders-header > p').forEach((p, idx) => tag(p, 'text', 65 + idx * 65));
        tagStaggered(main.querySelectorAll('.founders-grid > .founder-card'), 'card', 80, 4, 65);

        tag(main.querySelector('#why-choose-heading'), 'heading', 0);
        tagStaggered(main.querySelectorAll('.why-choose-text .checklist > .checklist-item'), 'list-item', 55, 8, 65);
        tag(main.querySelector('.why-choose-carousel-container'), 'block', 100);

        tag(main.querySelector('.vision-mission-img-wrapper'), 'image', 65);
        tagStaggered(main.querySelectorAll('.vision-mission-text > .vm-block'), 'block', 80, 4, 80);

        tag(main.querySelector('#certifications-heading'), 'heading', 0);
        tagStaggered(main.querySelectorAll('.certs-grid > .cert-tile'), 'scale', 75, 4, 65);

        tag(main.querySelector('.cta-band-content > h2'), 'heading', 0);
        tag(main.querySelector('.cta-band-content > p'), 'text', 65);
        tag(main.querySelector('.cta-band-content > .cta-btn'), 'block', 130);

        // --- OUR PRODUCTS PAGE ---
        tag(main.querySelector('.collections-page-header > h2'), 'heading', 0);
        const collectionCards = main.querySelectorAll('.collection-cards-grid > .collection-card');
        const isTwoCol = window.innerWidth >= 900;
        collectionCards.forEach((card, index) => {
          const colDelay = isTwoCol ? (index % 2) * 75 : 0;
          tag(card, 'card', colDelay);
        });

        tagStaggered(main.querySelectorAll('.two-cols-grid > .feature-col-box'), 'card', 85, 3, 0);
        main.querySelectorAll('.two-cols-grid .feature-col-box').forEach((box) => {
          tagStaggered(box.querySelectorAll('.feature-check-item'), 'list-item', 45, 10, 80);
        });

        tag(main.querySelector('.gallery-section-header > h2'), 'heading', 0);
        tag(main.querySelector('.products-gallery-carousel'), 'block', 80);

        // --- BLOG & ARTICLE PAGES ---
        tagStaggered(main.querySelectorAll('.blog-grid > .blog-card'), 'card', 75, 8, 0);

        tag(main.querySelector('.article-header .article-title'), 'heading', 0);
        tag(main.querySelector('.article-header .article-meta'), 'text', 65);
        tag(main.querySelector('.article-header .article-header-rule'), 'rule', 130);
        tag(main.querySelector('.article-featured-frame'), 'image', 180);
        main.querySelectorAll('.article-body > h2, .article-body > h3, .article-body > h4').forEach((h) => tag(h, 'heading', 0));
        main.querySelectorAll('.article-body > p').forEach((p) => tag(p, 'text', 35));
        main.querySelectorAll('.article-body > figure').forEach((f) => tag(f, 'image', 65));
        main.querySelectorAll('.article-body > blockquote').forEach((b) => tag(b, 'block', 65));
        main.querySelectorAll('.article-body > ul').forEach((u) => tag(u, 'block', 50));

        // --- CONTACT PAGE ---
        tag(main.querySelector('.contact-details-box > h1'), 'heading', 0);
        tag(main.querySelector('.contact-brand-summary'), 'text', 65);
        tagStaggered(main.querySelectorAll('.contact-info-list > .contact-card'), 'card', 65, 4, 120);
        tag(main.querySelector('.whatsapp-action-box'), 'block', 260);
        tag(main.querySelector('.contact-form-box'), 'card', 95);

        // --- POLICY & 404 PAGES ---
        tag(main.querySelector('.policy-header .policy-title'), 'heading', 0);
        tag(main.querySelector('.policy-header .policy-rule'), 'rule', 65);
        const policyBlocks = main.querySelectorAll('.policy-body > .policy-heading, .policy-body > .policy-paragraph, .policy-body > .policy-list');
        policyBlocks.forEach((node, idx) => {
          const type = node.classList.contains('policy-heading')
            ? 'heading'
            : node.classList.contains('policy-list')
              ? 'block'
              : 'text';
          const delay = idx < 5 ? 110 + idx * 55 : 35;
          tag(node, type, delay);
        });

        tag(main.querySelector('.not-found-badge'), 'scale', 0);
        tag(main.querySelector('.not-found-title'), 'heading', 65);
        tag(main.querySelector('.not-found-rule'), 'rule', 130);
        tag(main.querySelector('.not-found-desc'), 'text', 180);
        tag(main.querySelector('.not-found-actions'), 'block', 240);

        // Fallback for any untagged section headings
        main
          .querySelectorAll('section:not(.hero-section):not(.about-hero-section):not(.products-hero-section)')
          .forEach((sec) => {
            const heading = sec.querySelector('h1, h2');
            if (heading && !heading.hasAttribute('data-reveal')) {
              tag(heading, 'heading', 0);
            }
          });
      }

      // --- SHARED FOOTER ---
      if (footer) {
        tagStaggered(footer.querySelectorAll('.footer-grid > .footer-col'), 'block', 70, 4, 0);
        tag(footer.querySelector('.footer-bottom'), 'text', 180);
      }

      // --- OBSERVE & ANIMATE INITIAL VIEWPORT ---
      const revealCandidates = document.querySelectorAll('[data-reveal]');
      const initialInView = [];
      const viewportHeight = window.innerHeight;

      revealCandidates.forEach((el) => {
        if (el.classList.contains('is-in')) return;
        const rect = el.getBoundingClientRect();

        if (rect.bottom <= 0) {
          // Already scrolled past above viewport (e.g. hash navigation)
          el.classList.add('is-in', 'is-instant', 'reveal-complete');
        } else if (rect.top < viewportHeight * 0.96) {
          // Visible on initial page load: queue soft fade-in + slide-up after initial paint
          initialInView.push(el);
        } else if (!observedElements.has(el)) {
          observer.observe(el);
          observedElements.add(el);
        }
      });

      if (initialInView.length > 0) {
        const id1 = window.requestAnimationFrame(() => {
          const id2 = window.requestAnimationFrame(() => {
            initialInView.forEach((el) => revealElement(el));
          });
          rafIds.push(id2);
        });
        rafIds.push(id1);
      }
    };

    const syncScrollFallback = () => {
      scrollRafId = null;
      const viewportHeight = window.innerHeight;
      observedElements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.bottom <= 0) {
          el.classList.add('is-in', 'is-instant', 'reveal-complete');
          observer.unobserve(el);
          observedElements.delete(el);
        } else if (rect.top < viewportHeight * 0.96) {
          revealElement(el);
          observer.unobserve(el);
          observedElements.delete(el);
        }
      });
    };

    const onScrollCheck = () => {
      if (scrollRafId === null && observedElements.size > 0) {
        scrollRafId = window.requestAnimationFrame(syncScrollFallback);
      }
    };

    setupElements();

    let debounceTimer = null;
    const mutationObserver = new MutationObserver(() => {
      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(setupElements, 40);
    });

    const mainEl = document.querySelector('main');
    if (mainEl) {
      mutationObserver.observe(mainEl, { childList: true, subtree: true });
    }

    window.addEventListener('scroll', onScrollCheck, { passive: true });

    return () => {
      rafIds.forEach((id) => window.cancelAnimationFrame(id));
      if (scrollRafId !== null) window.cancelAnimationFrame(scrollRafId);
      if (debounceTimer) clearTimeout(debounceTimer);
      window.removeEventListener('scroll', onScrollCheck);
      mutationObserver.disconnect();
      observer.disconnect();

      completionTimers.forEach((timerId) => clearTimeout(timerId));
      completionTimers.clear();
      observedElements.clear();

      document.querySelectorAll('[data-reveal]').forEach((el) => {
        el.removeAttribute('data-reveal');
        el.removeAttribute('data-reveal-delay');
        el.style.removeProperty('--reveal-delay');
        el.style.willChange = 'auto';
        el.classList.remove('is-in', 'is-instant', 'reveal-complete');
      });
    };
  }, [pathname]);
}
