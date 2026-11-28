import { BrandKitIcon } from '@/components/ui/BrandKitIcon';
import type { OfferingKitId } from '@/data/offeringKit';

const SIZES = {
  xs: 16,
  sm: 20,
  md: 40,
  lg: 72,
  xl: 96,
} as const;

type Size = keyof typeof SIZES;

/** Offering plate from the Recraft brand kit. */
export function OfferingKitIcon({
  name,
  size = 'md',
  className = '',
}: {
  name: OfferingKitId;
  size?: Size;
  className?: string;
}) {
  return <BrandKitIcon name={name} size={size} className={className} />;
}
