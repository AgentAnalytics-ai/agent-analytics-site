import React from 'react';
import { clsx } from 'clsx';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  spacing?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  background?: 'white' | 'gray' | 'blue' | 'dark';
  /**
   * Desktop: one composition per viewport (nav-aware height, centered).
   * Mobile stays content-height so nothing crushes.
   */
  fit?: 'content' | 'viewport';
  id?: string;
}

export function Section({
  children,
  className,
  spacing = 'lg',
  background = 'white',
  fit = 'content',
  id,
}: SectionProps) {
  const spacingStyles = {
    sm: 'py-8 md:py-10',
    md: 'py-10 md:py-12',
    lg: 'py-12 md:py-14',
    xl: 'py-14 md:py-16',
    '2xl': 'py-16 md:py-20',
  };

  const backgroundStyles = {
    white: 'bg-white dark:bg-gray-950',
    gray: 'bg-gray-50 dark:bg-gray-900',
    blue: 'bg-blue-50 dark:bg-blue-950/20',
    dark: 'bg-gray-950 dark:bg-black',
  };

  return (
    <section
      id={id}
      className={clsx(
        fit === 'viewport' ? 'aa-viewport-panel' : spacingStyles[spacing],
        backgroundStyles[background],
        'scroll-mt-[var(--nav-h)] transition-colors duration-300',
        className
      )}
    >
      {children}
    </section>
  );
}
