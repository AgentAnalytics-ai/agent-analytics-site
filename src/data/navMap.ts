import type { BrandKitSlug } from '@/data/brandKit';
import { OFFERING_KIT } from '@/data/offeringKit';
import { OFFERINGS, OFFERING_SLUGS } from '@/data/offerings';

/** Primary nav — lead-focused studio. */
export type NavChild = {
  label: string;
  href: string;
  description?: string;
  kit?: BrandKitSlug;
};

export type NavItem = {
  label: string;
  href: string;
  /** Optional desktop flyout (Offerings only — Locations stays a hub link). */
  children?: NavChild[];
};

/**
 * Flat Locations: one studio, two SEO city pages under /locations.
 * Expert: don’t imply multi-office with a city dropdown when NAP is one place.
 */
export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'Offerings',
    href: '/offerings',
    children: OFFERING_SLUGS.map((slug) => ({
      label: OFFERINGS[slug].shortLabel,
      href: `/offerings/${slug}`,
      description: OFFERINGS[slug].heroActionLine,
      kit: OFFERING_KIT[slug],
    })),
  },
  { label: 'Locations', href: '/locations' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];
