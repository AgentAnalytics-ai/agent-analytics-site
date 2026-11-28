import Image from 'next/image';
import { clsx } from 'clsx';

/**
 * Product-chrome branding — not the site nav Logo.
 * mark = favicon A | wordmark = AGENT/ANALYTICS text | full = A + wordmark lockup
 *
 * Rule: the A has white planes — never place bare on white/light. Use ink plate
 * (default) or pass inkPlate={false} only when the parent is already #101c37 / black.
 */
export type BrandMarkVariant = 'mark' | 'wordmark' | 'full';

const SRC = {
  mark: '/images/aa-favicon-a.png',
  wordmark: '/images/aa-wordmark.png',
  full: '/images/aa-logo-full.png',
} as const;

const SIZE = {
  mark: {
    xs: { box: 'size-5', wh: 20, plate: 'size-6 p-0.5' },
    sm: { box: 'size-6', wh: 24, plate: 'size-7 p-0.5' },
    md: { box: 'size-8', wh: 32, plate: 'size-9 p-1' },
  },
  wordmark: {
    xs: { box: 'h-4', w: 96, h: 28 },
    sm: { box: 'h-5', w: 120, h: 36 },
    md: { box: 'h-6', w: 148, h: 44 },
  },
  full: {
    xs: { box: 'h-5', w: 110, h: 36 },
    sm: { box: 'h-6', w: 140, h: 46 },
    md: { box: 'h-7', w: 168, h: 56 },
  },
} as const;

export function BrandMark({
  variant = 'mark',
  size = 'sm',
  className,
  decorative = true,
  /** Default true for mark — keeps white A planes visible. Set false on navy chrome. */
  inkPlate,
}: {
  variant?: BrandMarkVariant;
  size?: 'xs' | 'sm' | 'md';
  className?: string;
  decorative?: boolean;
  inkPlate?: boolean;
}) {
  if (variant === 'mark') {
    const s = SIZE.mark[size];
    const usePlate = inkPlate !== false;
    const img = (
      <Image
        src={SRC.mark}
        alt={decorative ? '' : 'Agent Analytics'}
        role={decorative ? 'presentation' : undefined}
        width={s.wh}
        height={s.wh}
        className={clsx(s.box, 'object-contain', !usePlate && className)}
        sizes={`${s.wh}px`}
      />
    );
    if (!usePlate) return img;
    return (
      <span
        className={clsx(
          'inline-flex shrink-0 items-center justify-center rounded-md bg-[#101c37] ring-1 ring-white/10',
          s.plate,
          className,
        )}
      >
        {img}
      </span>
    );
  }

  const s = SIZE[variant][size];
  return (
    <Image
      src={SRC[variant]}
      alt={decorative ? '' : 'Agent Analytics'}
      role={decorative ? 'presentation' : undefined}
      width={s.w}
      height={s.h}
      className={clsx(s.box, 'w-auto object-contain object-left', className)}
      sizes={`${s.w}px`}
    />
  );
}

/** Compact SaaS-style chip: A mark + label — for dashboard headers */
export function BrandChrome({
  label = 'Agent Analytics',
  dense = false,
  className,
}: {
  label?: string;
  dense?: boolean;
  className?: string;
}) {
  return (
    <div className={clsx('flex min-w-0 items-center gap-2', className)}>
      <BrandMark variant="mark" size={dense ? 'xs' : 'sm'} />
      <span
        className={clsx(
          'truncate font-semibold tracking-tight text-slate-900 dark:text-neutral-50',
          dense ? 'text-[11px]' : 'text-xs sm:text-sm',
        )}
      >
        {label}
      </span>
    </div>
  );
}
