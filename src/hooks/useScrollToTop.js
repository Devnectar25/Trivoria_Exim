import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Hook that smoothly scrolls the window to the top on every route change
 */
export function useScrollToTop() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant'
    });
  }, [pathname, search]);
}

export default useScrollToTop;

