'use client';

import { useEffect } from 'react';

/**
 * Enables document-level vertical scroll-snap while mounted.
 * Snap must live on `html` (the real scrollport)—not an inner wrapper.
 */
export function DocumentSnap({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('aa-snap');
    return () => {
      root.classList.remove('aa-snap');
    };
  }, []);

  return <>{children}</>;
}
