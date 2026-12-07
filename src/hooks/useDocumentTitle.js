import { useEffect } from 'react';

/**
 * Sets document.title and restores previous title on unmount
 * @param {string} title
 */
export function useDocumentTitle(title) {
  useEffect(() => {
    if (!title) return;
    const prevTitle = document.title;
    document.title = title;
    return () => {
      document.title = prevTitle;
    };
  }, [title]);
}

export default useDocumentTitle;

