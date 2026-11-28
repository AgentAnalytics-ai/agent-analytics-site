import type { Offering } from '@/data/offerings';
import { OfferingMockBrandedSurface } from '@/components/offerings/OfferingMockBrandedSurface';
import { BrandChrome } from '@/components/ui/BrandMark';

export type MockDashboardDensity = 'default' | 'compact' | 'stage';

/**
 * Offering product preview under Agent Analytics chrome.
 * `stage` = full-width hero mock (not a cramped sidebar card).
 * Line under the mark: ships wearing the client’s brand.
 */
export function MockDashboardPanel({
  offering,
  density = 'default',
}: {
  offering: Offering;
  density?: MockDashboardDensity;
}) {
  const dense = density === 'compact';
  const stage = density === 'stage';

  return (
    <div
      className={
        dense
          ? 'relative w-full max-w-full min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white text-slate-900 shadow-[0_16px_40px_-14px_rgba(15,23,42,0.12)] ring-1 ring-slate-900/[0.04] dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:ring-white/[0.06]'
          : stage
            ? 'relative w-full max-w-full min-w-0 overflow-hidden rounded-[1.75rem] border border-slate-200/90 bg-white text-slate-900 shadow-[0_32px_64px_-28px_rgba(16,28,55,0.28)] ring-1 ring-slate-900/[0.04] dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:ring-white/[0.06]'
            : 'relative w-full max-w-full min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-[0_24px_48px_-14px_rgba(15,23,42,0.1)] ring-1 ring-slate-900/[0.04] dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:ring-white/[0.06]'
      }
    >
      <header
        className={
          dense
            ? 'border-b border-slate-200 px-3 py-2.5 dark:border-neutral-700'
            : stage
              ? 'border-b border-slate-200 px-5 py-4 sm:px-6 sm:py-5 dark:border-neutral-700'
              : 'border-b border-slate-200 px-4 py-3 sm:py-3.5 dark:border-neutral-700'
        }
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3">
            <BrandChrome dense={dense} />
            <div className="min-w-0 border-l border-slate-200 pl-2.5 sm:pl-3 dark:border-neutral-700">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={
                    dense
                      ? 'inline-flex rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-slate-600 dark:border-neutral-600 dark:bg-neutral-800 dark:text-neutral-400'
                      : 'inline-flex rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:border-neutral-600 dark:bg-neutral-800 dark:text-neutral-400'
                  }
                >
                  {offering.surfaceCue}
                </span>
                <span className="text-[10px] font-medium text-slate-400 dark:text-neutral-500">
                  Sample preview · your brand at ship
                </span>
              </div>
              <p
                className={
                  dense
                    ? 'mt-0.5 truncate font-display text-[12px] font-semibold tracking-tight text-slate-900 dark:text-neutral-50'
                    : 'mt-1 font-display text-sm font-semibold tracking-tight text-slate-900 sm:text-[15px] dark:text-neutral-50'
                }
              >
                {offering.shortLabel}
              </p>
              <p
                className={
                  dense
                    ? 'mt-0 line-clamp-2 text-[10px] text-slate-500 dark:text-neutral-400'
                    : 'mt-1 line-clamp-2 text-[11px] text-slate-500 sm:text-[12px] dark:text-neutral-400'
                }
              >
                {offering.dashboardChrome.flavorLine}
              </p>
            </div>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-1.5">
            <p
              className={
                dense
                  ? 'hidden text-[9px] text-slate-500 sm:block dark:text-neutral-400'
                  : 'text-right text-[10px] text-slate-500 dark:text-neutral-400'
              }
            >
              {offering.dashboardChrome.sessionLine}
            </p>
            <div
              className="pointer-events-none inline-flex divide-x divide-slate-200 overflow-hidden rounded-lg border border-slate-200 bg-slate-50 text-[10px] font-medium shadow-sm ring-1 ring-slate-900/[0.03] dark:divide-neutral-600 dark:border-neutral-600 dark:bg-neutral-800/90"
              aria-hidden
            >
              <span className="px-2 py-1.5 text-slate-700 dark:text-neutral-200">
                {offering.dashboardChrome.actionLeft}
              </span>
              <span className="border-l border-slate-200 px-2 py-1.5 text-slate-700 dark:border-neutral-600 dark:text-neutral-200">
                {offering.dashboardChrome.actionRight}
              </span>
            </div>
          </div>
        </div>
      </header>

      <OfferingMockBrandedSurface offering={offering} dense={dense} stage={stage} />
    </div>
  );
}
