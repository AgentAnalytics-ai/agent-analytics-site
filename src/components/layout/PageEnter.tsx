'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { motion, useReducedMotion } from 'framer-motion';
import { MOTION_EASE, motionDurations } from '@/lib/motion';

/**
 * Root-layout page stage. Keyed by pathname so every navigation
 * remounts with a clean rise + fade — App Router can’t freeze the
 * previous tree for a true exit, so we don’t fake one.
 */
export function PageEnter({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);

  if (reduceMotion) {
    return <div key={pathname}>{children}</div>;
  }

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: motionDurations.reveal,
        ease: MOTION_EASE,
      }}
      className="will-change-transform"
    >
      {children}
    </motion.div>
  );
}
