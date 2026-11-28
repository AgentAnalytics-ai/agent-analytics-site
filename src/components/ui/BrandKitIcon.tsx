import Image from 'next/image';
import { BRAND_KIT_ICONS, type BrandKitSlug } from '@/data/brandKit';

const SIZES = {
  xs: 16,
  sm: 20,
  md: 40,
  lg: 72,
  xl: 96,
} as const;

type BrandKitSize = keyof typeof SIZES;

/**
 * Recraft brand-kit plate. Square + object-contain — never stretch.
 * Prefer md+; tiny sizes (xs/sm) get mushy from downscaling big PNGs.
 */
export function BrandKitIcon({
  name,
  size = 'md',
  className = '',
  alt = '',
}: {
  name: BrandKitSlug;
  size?: BrandKitSize;
  className?: string;
  alt?: string;
}) {
  const px = SIZES[size];
  return (
    <Image
      src={BRAND_KIT_ICONS[name]}
      alt={alt}
      width={px}
      height={px}
      quality={75}
      // Local Recraft plates — skip optimizer. Large PNGs hang on AVIF and
      // leave empty tiles (landing / portal / how-we-work).
      unoptimized
      className={`shrink-0 object-contain ${className}`.trim()}
      style={{ width: px, height: px, maxWidth: px, maxHeight: px }}
      sizes={`${px}px`}
      aria-hidden={alt ? undefined : true}
    />
  );
}
