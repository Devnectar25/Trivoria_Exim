import { REDUCED_MOTION_QUERY } from '@/config/animations.js';

/**
 * TRIVORIA EXIM Helper Utilities
 */

/**
 * Creates a URL-friendly slug from string
 * @param {string} text
 * @returns {string}
 */
export function slugify(text = '') {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-');
}

/**
 * Strips HTML tags and normalizes whitespace
 * @param {string} html
 * @returns {string}
 */
export function cleanText(html = '') {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Truncates text cleanly at word boundaries
 * @param {string} text
 * @param {number} maxLen
 * @returns {string}
 */
export function truncate(text = '', maxLen = 160) {
  if (text.length <= maxLen) return text;
  const sub = text.slice(0, maxLen);
  const lastSpace = sub.lastIndexOf(' ');
  return (lastSpace > 0 ? sub.slice(0, lastSpace) : sub) + '…';
}

/**
 * Formats a phone number for dial links (removes non-numeric except +)
 * @param {string} phone
 * @returns {string}
 */
export function formatPhoneForTel(phone = '') {
  return phone.replace(/[^0-9+]/g, '');
}


/**
 * Logo click handler: when already on the home page (no hash), the route
 * does not change, so smoothly scroll back to the very top instead.
 * On other pages the <Link to="/"> navigates and ScrollToTop resets scroll.
 */
export function scrollToTopIfHome() {
  if (typeof window === 'undefined') return;
  const { pathname, hash } = window.location;
  if (pathname !== '/' || hash) return;
  const prefersReduced =
    window.matchMedia && window.matchMedia(REDUCED_MOTION_QUERY).matches;
  window.scrollTo({ top: 0, left: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
}
