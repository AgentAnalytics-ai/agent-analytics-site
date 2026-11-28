import type { ReactElement } from 'react';
import type { Offering, OfferingSlug } from '@/data/offerings';
import { BrandMark } from '@/components/ui/BrandMark';
import { BrandKitIcon } from '@/components/ui/BrandKitIcon';
import { SiteStudioAiVisual } from '@/components/home/SiteStudioAiVisual';
import { OFFERING_KIT } from '@/data/offeringKit';

function cx(...parts: (string | false | undefined)[]) {
  return parts.filter(Boolean).join(' ');
}

type SurfaceProps = { offering: Offering; dense: boolean; stage?: boolean };

/** Quiet assist strip — sky/navy only, no alert yellow. */
function AgentAssistStrip({ offering, dense }: { offering: Offering; dense: boolean }) {
  if (!offering.agentFeed) return null;
  const primary = offering.agentFeed.activities[0];
  const rest = offering.agentFeed.activities.slice(1, 3);
  return (
    <div
      className={cx(
        'border-t border-slate-200 bg-slate-50/90 dark:border-neutral-700 dark:bg-neutral-900/50',
        dense ? 'px-3 py-2.5' : 'px-4 py-3.5',
      )}
    >
      <div className="flex items-start gap-3">
        <BrandKitIcon name="agent" size="md" className="rounded-lg shadow-sm" />
        <div className="min-w-0 flex-1">
          <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-sky-700 dark:text-sky-400">
            Ready to review
          </p>
          <p
            className={cx(
              'mt-1 font-semibold text-slate-900 dark:text-neutral-50',
              dense ? 'text-[12px]' : 'text-[13px]',
            )}
          >
            {primary?.action ?? 'Drafts ready'}
          </p>
          <p className="mt-0.5 text-[11px] text-slate-500 dark:text-neutral-400">
            {primary?.agent}
            {primary?.time ? ` · ${primary.time}` : ''}
          </p>
          {!dense && rest.length > 0 ? (
            <ul className="mt-2.5 space-y-1 border-t border-slate-200/80 pt-2 dark:border-neutral-700">
              {rest.map((a, i) => (
                <li
                  key={i}
                  className="flex justify-between gap-2 text-[10px] text-slate-500 dark:text-neutral-500"
                >
                  <span className="truncate">{a.action}</span>
                  <span className="shrink-0 tabular-nums">{a.time}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <span
          className={cx(
            'shrink-0 rounded-lg bg-[#101c37] font-semibold text-white shadow-sm',
            dense ? 'px-2 py-1 text-[9px]' : 'px-2.5 py-1.5 text-[10px]',
          )}
        >
          Open
        </span>
      </div>
    </div>
  );
}

/**
 * Marketing website — Site studio with visual AI (select block → pick a look).
 */
function SurfaceWebsite({ offering, dense, stage }: SurfaceProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_20px_40px_-24px_rgba(15,23,42,0.2)]">
      <div
        className={cx(
          'flex items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/90',
          dense ? 'px-2.5 py-2' : stage ? 'px-5 py-3' : 'px-4 py-2.5',
        )}
      >
        <div className="flex min-w-0 items-center gap-2">
          <BrandKitIcon name="website" size={dense ? 'sm' : 'md'} className="rounded-lg" />
          <div className="min-w-0">
            <p className="truncate font-display text-[12px] font-semibold text-slate-900 sm:text-sm">
              Site studio
            </p>
            <p className="truncate text-[9px] text-slate-400">Design with AI · visual</p>
          </div>
        </div>
        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#101c37] text-[9px] font-bold text-white">
          G
        </span>
      </div>
      <SiteStudioAiVisual compact={dense && !stage} />
      {stage && !dense ? (
        <p className="border-t border-slate-100 px-4 py-2 text-center text-[10px] text-slate-400">
          {offering.dashboardChrome.flavorLine}
        </p>
      ) : null}
    </div>
  );
}

/**
 * GTM — visual pipeline board (same language as homepage).
 */
function SurfaceGtm({ offering, dense, stage }: SurfaceProps) {
  const cols = [
    {
      stage: 'New',
      count: 2,
      deals: [
        { name: 'Helix', value: '$8k', who: 'A' },
        { name: 'Orbit', value: '$3k', who: 'M' },
      ],
    },
    {
      stage: 'Demo',
      count: dense ? 1 : 2,
      deals: dense
        ? [{ name: 'Bright', value: '$12k', who: 'G' }]
        : [
            { name: 'Brightline', value: '$12k', who: 'G' },
            { name: 'North', value: '$9k', who: 'M' },
          ],
    },
    {
      stage: 'Won',
      count: 1,
      deals: [{ name: 'Summit', value: '$18k', who: 'G' }],
    },
  ];
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_20px_40px_-24px_rgba(15,23,42,0.2)]">
      <div
        className={cx(
          'flex items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/90',
          dense ? 'px-2.5 py-2' : stage ? 'px-5 py-3' : 'px-4 py-2.5',
        )}
      >
        <div className="flex items-center gap-2">
          <BrandKitIcon
            name={OFFERING_KIT['gtm-engine']}
            size={dense ? 'sm' : 'md'}
            className="rounded-lg"
          />
          <div>
            <p className={cx('font-display font-semibold text-slate-900', dense ? 'text-xs' : 'text-sm')}>
              Growth workspace
            </p>
            <p className="text-[9px] text-slate-400">Site · inbox · pipeline</p>
          </div>
        </div>
        <span className="rounded-full bg-sky-50 px-2 py-0.5 text-[9px] font-semibold text-sky-700">
          Live
        </span>
      </div>

      {!dense ? (
        <div className="border-b border-slate-100 bg-slate-50/90 px-4 py-3">
          <div className="mb-1.5 flex items-baseline justify-between">
            <p className="text-[9px] font-semibold uppercase tracking-wider text-slate-400">In motion</p>
            <p className="font-display text-lg font-bold tabular-nums text-[#101c37]">$50k</p>
          </div>
          <div className="flex h-2 overflow-hidden rounded-full bg-slate-200/80" aria-hidden>
            <span className="w-[22%] bg-sky-500" />
            <span className="w-[42%] bg-sky-300" />
            <span className="w-[36%] bg-emerald-500" />
          </div>
          <div className="mt-1.5 flex justify-between text-[9px] font-medium text-slate-500">
            <span className="flex items-center gap-1">
              <span className="size-1.5 rounded-full bg-sky-500" aria-hidden />
              New $11k
            </span>
            <span className="flex items-center gap-1">
              <span className="size-1.5 rounded-full bg-sky-300" aria-hidden />
              Demo $21k
            </span>
            <span className="flex items-center gap-1 text-emerald-700">
              <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden />
              Won $18k
            </span>
          </div>
        </div>
      ) : null}

      <div className={cx('grid grid-cols-3 gap-1.5 bg-slate-50/40', dense ? 'p-2' : stage ? 'p-4' : 'p-3')}>
        {cols.map((col) => {
          const accent =
            col.stage === 'New' ? 'bg-sky-500' : col.stage === 'Demo' ? 'bg-sky-300' : 'bg-emerald-500';
          return (
            <div
              key={col.stage}
              className="min-w-0 overflow-hidden rounded-xl bg-white ring-1 ring-slate-200/80"
            >
              <div className="flex items-center gap-1.5 border-b border-slate-100 bg-slate-50/90 px-1.5 py-1.5 sm:px-2">
                <span className={`size-1.5 shrink-0 rounded-full ${accent}`} aria-hidden />
                <p className="text-[8px] font-bold uppercase tracking-wider text-[#101c37]">{col.stage}</p>
              </div>
              <div className="space-y-1 p-1.5">
                {col.deals.map((d) => (
                  <div
                    key={d.name}
                    className="rounded-md border-l-2 border-[#101c37] bg-slate-50 px-1.5 py-1.5"
                  >
                    <div className="flex items-center gap-1">
                      <span className="flex size-3.5 shrink-0 items-center justify-center rounded-full bg-[#101c37] text-[6px] font-bold text-white">
                        {d.who}
                      </span>
                      <span className="min-w-0 truncate text-[9px] font-semibold text-slate-800">
                        {d.name}
                      </span>
                    </div>
                    <p className="mt-0.5 font-display text-[10px] font-bold tabular-nums text-[#101c37]">
                      {d.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      {!dense ? (
        <p className="border-t border-slate-100 px-3 py-2 text-center text-[10px] text-slate-400">
          {offering.prospectFeed.lines[0]?.right ?? 'Handoffs stay on one board.'}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Campaign landing — phone composition: claim → proof → one CTA.
 */
function SurfaceLanding({ offering, dense, stage }: SurfaceProps) {
  const hero = offering.prospectFeed.lines[0];
  const proof = offering.prospectFeed.lines[1];
  return (
    <div className="flex justify-center">
      <div
        className={cx(
          'w-full rounded-[1.5rem] border-2 border-slate-300 bg-slate-100 p-1.5 shadow-md dark:border-neutral-600 dark:bg-neutral-800/80',
          dense ? 'max-w-[200px]' : stage ? 'max-w-[260px] sm:max-w-[300px]' : 'max-w-[220px]',
        )}
      >
        <div className="overflow-hidden rounded-[1.2rem] border border-slate-200 bg-white dark:border-neutral-700 dark:bg-neutral-950">
          <div className="flex justify-center bg-slate-50 py-1.5 dark:bg-neutral-900">
            <span className="h-1 w-12 rounded-full bg-slate-300 dark:bg-neutral-600" aria-hidden />
          </div>
          <div className={cx(dense ? 'space-y-2.5 px-3 py-3' : 'space-y-3 px-4 py-4')}>
            <div className="flex justify-center">
              <BrandKitIcon name="funnel" size="md" className="rounded-lg shadow-sm" />
            </div>
            <p
              className={cx(
                'text-center font-display font-bold leading-snug tracking-tight text-slate-900 dark:text-white',
                dense ? 'text-sm' : 'text-base',
              )}
            >
              {hero?.left ?? 'One offer. One action.'}
            </p>
            <p className="text-center text-[11px] leading-relaxed text-slate-500 dark:text-neutral-400">
              {hero?.right ?? 'Campaign landings that hand off cleanly.'}
            </p>
            {!dense && proof ? (
              <p className="rounded-lg bg-sky-50 px-2.5 py-2 text-center text-[10px] text-sky-800 dark:bg-sky-950/40 dark:text-sky-300">
                {proof.left}: {proof.right}
              </p>
            ) : null}
            <div className="pt-1">
              <div className="rounded-xl bg-sky-600 py-2.5 text-center text-[11px] font-semibold text-white shadow-sm">
                {offering.dashboardChrome.actionRight}
              </div>
              <p className="mt-2 text-center text-[9px] text-slate-400">No clutter. One path.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Client portal — 2029 calm density: soft sidebar + main, one primary action.
 */
function SurfacePortal({ offering, dense, stage }: SurfaceProps) {
  const next = offering.prospectFeed.lines[0];
  const items = offering.prospectFeed.lines.slice(0, 3);
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_20px_40px_-24px_rgba(15,23,42,0.2)]">
      <div
        className={cx(
          'flex items-center justify-between gap-3 border-b border-slate-100 bg-white',
          dense ? 'px-3 py-2' : stage ? 'px-5 py-3' : 'px-4 py-2.5',
        )}
      >
        <div className="flex min-w-0 items-center gap-2">
          <BrandKitIcon
            name={OFFERING_KIT['client-portal']}
            size={dense ? 'sm' : 'md'}
            className="rounded-lg"
          />
          <div className="min-w-0">
            <p className="truncate font-display text-[12px] font-semibold text-slate-900 sm:text-sm">
              Your brand · Portal
            </p>
            <p className="text-[9px] text-slate-400">yourbrand.com/portal</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden rounded-full bg-slate-100 px-2 py-0.5 text-[9px] font-medium text-slate-500 sm:inline">
            Jordan · Admin
          </span>
          <span className="flex size-7 items-center justify-center rounded-full bg-[#101c37] text-[9px] font-bold text-white">
            J
          </span>
        </div>
      </div>

      <div className={cx('grid bg-slate-50/50', stage && !dense ? 'sm:grid-cols-[7.5rem_1fr]' : '')}>
        {stage && !dense ? (
          <aside className="hidden border-r border-slate-100 bg-white p-3 sm:block">
            <p className="mb-2 px-1 text-[8px] font-semibold uppercase tracking-[0.14em] text-slate-400">
              Menu
            </p>
            <ul className="space-y-1">
              {['Home', 'Contracts', 'Invoices', 'Files'].map((label, i) => (
                <li
                  key={label}
                  className={cx(
                    'rounded-lg px-2 py-1.5 text-[10px] font-medium',
                    i === 0 ? 'bg-sky-50 text-sky-800' : 'text-slate-500',
                  )}
                >
                  {label}
                </li>
              ))}
            </ul>
          </aside>
        ) : null}

        <div className={cx(dense ? 'p-3' : stage ? 'p-4 sm:p-5' : 'p-3.5')}>
          <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-slate-400">
            Overview
          </p>
          <p className={cx('mt-1 font-display font-bold text-slate-900', dense ? 'text-sm' : 'text-base')}>
            Good morning
          </p>

          <div
            className={cx(
              'mt-3 rounded-2xl border border-slate-200/80 bg-white p-3 shadow-sm',
              !dense && 'sm:p-3.5',
            )}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-sky-600">
                  Primary
                </p>
                <p className="mt-1 text-[13px] font-semibold text-slate-900">
                  {next?.left ?? 'Renewal ready to sign'}
                </p>
                <p className="mt-0.5 line-clamp-2 text-[10px] leading-snug text-slate-500">
                  {next?.right ?? 'MSA and invoice stay in one place.'}
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-[#101c37] px-2.5 py-1 text-[9px] font-semibold text-white">
                Open
              </span>
            </div>
          </div>

          <div className={cx('mt-2.5 grid gap-2', !dense ? 'grid-cols-3' : 'grid-cols-2')}>
            {(dense ? items.slice(0, 2) : [
              { left: 'Contracts', right: '2 active' },
              { left: 'Invoices', right: 'Paid' },
              { left: 'Files', right: '12 shared' },
            ]).map((card, i) => (
              <div
                key={`${card.left}-${i}`}
                className="rounded-xl border border-slate-100 bg-white px-2.5 py-2"
              >
                <p className="text-[9px] font-medium text-slate-400">{card.left}</p>
                <p className="mt-0.5 truncate text-[11px] font-semibold text-slate-800">
                  {'right' in card ? card.right : ''}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const SURFACE_BY_SLUG: Record<OfferingSlug, (props: SurfaceProps) => ReactElement> = {
  website: SurfaceWebsite,
  'gtm-engine': SurfaceGtm,
  'landing-lab': SurfaceLanding,
  'client-portal': SurfacePortal,
};

export function OfferingMockBrandedSurface({
  offering,
  dense,
  stage = false,
}: {
  offering: Offering;
  dense: boolean;
  stage?: boolean;
}) {
  const Surface = SURFACE_BY_SLUG[offering.slug];
  /** Keep website/portal previews product-clean — no agent strip under them. */
  const showAssist =
    offering.slug === 'gtm-engine' || offering.slug === 'landing-lab';
  return (
    <div>
      <div className={dense ? 'p-3' : stage ? 'p-5 sm:p-6' : 'p-4'}>
        <Surface offering={offering} dense={dense} stage={stage} />
      </div>
      {showAssist ? <AgentAssistStrip offering={offering} dense={dense} /> : null}
    </div>
  );
}
