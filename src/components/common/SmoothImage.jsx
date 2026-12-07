import React, { forwardRef, useLayoutEffect, useRef, useState } from 'react';
import { SCROLL_ANIMATIONS_ENABLED } from '@/config/animations.js';

/**
 * Reusable image component that fades in smoothly once loaded
 * without causing layout shifts or flickering for already-cached images.
 */
const SmoothImage = forwardRef(function SmoothImage(
  { className = '', onLoad, onError, src, srcSet, ...props },
  forwardedRef
) {
  const internalRef = useRef(null);
  const [status, setStatus] = useState('loading');

  const setRefs = (node) => {
    internalRef.current = node;
    if (typeof forwardedRef === 'function') {
      forwardedRef(node);
    } else if (forwardedRef) {
      forwardedRef.current = node;
    }
  };

  useLayoutEffect(() => {
    if (!SCROLL_ANIMATIONS_ENABLED) {
      setStatus('cached');
      return;
    }
    const img = internalRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setStatus('cached');
    } else {
      setStatus('loading');
    }
  }, [src, srcSet]);

  const handleLoad = (e) => {
    setStatus((prev) => (prev === 'loading' ? 'fading' : 'cached'));
    if (onLoad) onLoad(e);
  };

  const handleError = (e) => {
    setStatus('error');
    if (onError) onError(e);
  };

  const stateClass =
    status === 'loading'
      ? 'is-img-loading'
      : status === 'fading'
        ? 'is-img-loaded is-img-fade'
        : 'is-img-loaded';

  return (
    <img
      ref={setRefs}
      src={src}
      srcSet={srcSet}
      className={`smooth-img ${stateClass} ${className}`.trim()}
      onLoad={handleLoad}
      onError={handleError}
      {...props}
    />
  );
});

export default SmoothImage;
