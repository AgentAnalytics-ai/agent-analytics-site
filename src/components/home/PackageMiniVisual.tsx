import type { OfferingSlug } from '@/data/offerings';
import { BrandKitIcon } from '@/components/ui/BrandKitIcon';
import { BrandMark } from '@/components/ui/BrandMark';
import { OFFERING_KIT } from '@/data/offeringKit';

const box = 'mx-auto block h-[4.75rem] w-full max-w-[8.25rem]';

/** Tiny abstract vignettes—reads “browser / workspace / landing / portal” at a glance. */
export function PackageMiniVisual({ slug }: { slug: OfferingSlug }) {
  switch (slug) {
    case 'website':
      return (
        <div className={`${box} relative overflow-hidden rounded-lg border-2 border-slate-300 bg-slate-50`}>
          <div className="flex h-3.5 items-center gap-1 bg-[#101c37] px-1.5">
            <span className="size-1 rounded-full bg-slate-500" />
            <span className="size-1 rounded-full bg-slate-500" />
            <BrandMark variant="mark" size="xs" inkPlate={false} className="ml-auto !size-2.5" />
          </div>
          <div className="space-y-1 p-1.5">
            <div className="h-2 w-[85%] rounded-sm bg-sky-200/90" />
            <div className="h-1.5 w-[70%] rounded-sm bg-slate-200" />
            <div className="h-1.5 w-[55%] rounded-sm bg-slate-200" />
          </div>
        </div>
      );
    case 'gtm-engine':
      return (
        <svg className={box} viewBox="0 0 120 76" aria-hidden>
          <rect x="12" y="14" width="96" height="54" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
          <rect x="18" y="22" width="38" height="42" rx="5" fill="#fff" stroke="#e2e8f0" strokeWidth="1.5" />
          <rect x="24" y="30" width="26" height="6" rx="3" fill="#bae6fd" opacity="0.85" />
          <rect x="24" y="41" width="26" height="6" rx="3" fill="#e2e8f0" />
          <rect x="24" y="52" width="26" height="6" rx="3" fill="#e2e8f0" />
          <rect x="62" y="26" width="42" height="22" rx="6" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.5" />
          <path d="M71 33h24M71 38h18" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
          <rect x="62" y="54" width="42" height="12" rx="5" fill="#fff" stroke="#e2e8f0" strokeWidth="1.25" />
          <rect x="68" y="58" width="18" height="4" rx="2" fill="#94a3b8" opacity="0.65" />
        </svg>
      );
    case 'landing-lab':
      return (
        <svg className={box} viewBox="0 0 120 76" aria-hidden>
          <rect x="28" y="12" width="64" height="56" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
          <rect x="36" y="26" width="48" height="28" rx="8" fill="#bae6fd" opacity="0.82" />
          <rect x="42" y="56" width="36" height="14" rx="8" fill="#0284c7" opacity="0.9" />
          <rect x="48" y="61" width="24" height="5" rx="3" fill="#fff" opacity="0.92" />
          <rect x="44" y="18" width="32" height="5" rx="3" fill="#e2e8f0" />
        </svg>
      );
    case 'client-portal':
      return (
        <div
          className={`${box} relative flex items-center justify-center overflow-hidden rounded-xl border-2 border-slate-300 bg-slate-50`}
        >
          <BrandKitIcon
            name={OFFERING_KIT['client-portal']}
            size="lg"
            className="rounded-xl shadow-sm shadow-neutral-900/15"
          />
        </div>
      );
    default:
      return null;
  }
}
