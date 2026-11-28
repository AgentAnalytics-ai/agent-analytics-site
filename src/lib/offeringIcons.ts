import type { BrandKitSlug } from '@/data/brandKit';
import { OFFERING_KIT } from '@/data/offeringKit';
import type { OfferingSlug } from '@/data/offerings';

/** Brand-kit plates for homepage package tiles and offerings chrome. */
export const PACKAGE_ICONS: Record<OfferingSlug, BrandKitSlug> = {
  website: OFFERING_KIT.website,
  'gtm-engine': OFFERING_KIT['gtm-engine'],
  'landing-lab': OFFERING_KIT['landing-lab'],
  'client-portal': OFFERING_KIT['client-portal'],
};
