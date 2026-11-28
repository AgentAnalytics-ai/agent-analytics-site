import type { BrandKitSlug } from '@/data/brandKit';
import type { OfferingSlug } from '@/data/offerings';

/** Brand plate per offering — one noun each. */
export type OfferingKitId = BrandKitSlug;

export const OFFERING_KIT: Record<OfferingSlug, OfferingKitId> = {
  website: 'website',
  'landing-lab': 'funnel',
  /** Arrow plate — forward motion for Growth workspace (not gear/engine). */
  'gtm-engine': 'arrow',
  'client-portal': 'portal',
};
