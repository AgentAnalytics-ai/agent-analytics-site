'use client';

import React, { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { fadeUpReveal, fadeUpStagger } from '@/lib/motion';
import { Container } from '../ui/Container';
import { Section } from '../ui/Section';
import { OfferingKitIcon } from '../ui/OfferingKitIcon';
import { AmbientField } from '../ui/AmbientField';
import type { OfferingKitId } from '@/data/offeringKit';
import { clsx } from 'clsx';

/**
 * Leaders touch only what they own — not every system.
 * Board: brand + books (not Products / Pricing).
 * Pricing: list + deal price (Products + CRM) — Quotes stay inside CRM.
 * Culture: employer brand on the site.
 */
const DECIDERS: {
  name: string;
  short: string;
  targets: number[];
}[] = [
  { name: 'Board', short: 'B', targets: [0, 4] }, // Website, Books
  { name: 'C-suite', short: 'C', targets: [1, 2] }, // CRM, Pipeline
  { name: 'Product', short: 'P', targets: [3] }, // Products
  { name: 'Culture', short: 'Cu', targets: [0] }, // Website
  { name: 'Pricing', short: 'Pr', targets: [1, 3] }, // CRM, Products
];

const LANES: {
  team: string;
  short: string;
  tool: string;
  kit: OfferingKitId;
}[] = [
  { team: 'Marketing', short: 'M', tool: 'Website', kit: 'website' },
  { team: 'Sales', short: 'S', tool: 'CRM', kit: 'connect' },
  { team: 'Ops', short: 'O', tool: 'Pipeline', kit: 'funnel' },
  { team: 'Catalog', short: 'Cat', tool: 'Products', kit: 'bullets' },
  { team: 'Finance', short: 'F', tool: 'Books', kit: 'check' },
];

function Circle({
  short,
  name,
  tone = 'mute',
  active = false,
  dimmed = false,
  rose = false,
}: {
  short: string;
  name: string;
  tone?: 'mute' | 'live';
  active?: boolean;
  dimmed?: boolean;
  rose?: boolean;
}) {
  return (
    <div
      className={clsx(
        'flex flex-col items-center transition duration-200',
        dimmed && 'opacity-30',
      )}
    >
      <div
        className={clsx(
          'flex size-8 items-center justify-center rounded-full font-display text-[10px] font-bold shadow-sm transition duration-200 sm:size-9 sm:text-[12px]',
          rose
            ? active
              ? 'border-2 border-rose-500 bg-rose-50 text-rose-900 ring-2 ring-rose-200'
              : 'border border-rose-300 bg-rose-50/80 text-rose-800'
            : tone === 'live'
              ? active
                ? 'border-2 border-slate-600 bg-white text-slate-900 ring-2 ring-slate-200'
                : 'border border-slate-400 bg-slate-50 text-slate-800'
              : active
                ? 'border-2 border-slate-500 bg-white text-slate-800 ring-2 ring-slate-200'
                : 'border border-slate-300 bg-slate-100 text-slate-600',
        )}
      >
        {short}
      </div>
      <p
        className={clsx(
          'mt-1 max-w-full truncate text-center text-[8px] font-semibold uppercase tracking-[0.08em] transition duration-200 sm:text-[9px]',
          rose
            ? active
              ? 'text-rose-800'
              : 'text-rose-600/80'
            : active
              ? 'text-slate-800'
              : 'text-slate-500',
        )}
      >
        {name}
      </p>
    </div>
  );
}

function BreakMark({ lit }: { lit: boolean }) {
  return (
    <span
      className={clsx(
        'flex size-5 shrink-0 items-center justify-center rounded-full border text-[9px] font-semibold transition duration-200',
        lit
          ? 'border-rose-400 bg-rose-50 text-rose-600 shadow-sm ring-2 ring-rose-200'
          : 'border-dashed border-rose-200 bg-rose-50/40 text-rose-300',
      )}
      aria-hidden
    >
      ✕
    </span>
  );
}

function ApartPanel() {
  const rootRef = useRef<HTMLDivElement>(null);
  const deciderRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const platformRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [lines, setLines] = useState<{ x1: number; y1: number; x2: number; y2: number; key: string }[]>(
    [],
  );
  const [hoverPanel, setHoverPanel] = useState(false);
  const [hotLane, setHotLane] = useState<number | null>(null);
  const [hotDecider, setHotDecider] = useState<number | null>(null);

  const showSilos = hoverPanel || hotLane !== null || hotDecider !== null;

  const measure = useCallback(() => {
    const root = rootRef.current;
    if (!root) return;
    const rr = root.getBoundingClientRect();
    const next: typeof lines = [];

    DECIDERS.forEach((d, di) => {
      const fromEl = deciderRefs.current[di];
      if (!fromEl) return;
      const fr = fromEl.getBoundingClientRect();
      const x1 = fr.left + fr.width / 2 - rr.left;
      const y1 = fr.bottom - rr.top;

      d.targets.forEach((ti) => {
        const toEl = platformRefs.current[ti];
        if (!toEl) return;
        const tr = toEl.getBoundingClientRect();
        const x2 = tr.left + tr.width / 2 - rr.left;
        const y2 = tr.top - rr.top;
        next.push({ x1, y1, x2, y2, key: `${di}-${ti}` });
      });
    });

    setLines(next);
  }, []);

  useLayoutEffect(() => {
    measure();
    const root = rootRef.current;
    if (!root) return;
    const ro = new ResizeObserver(() => measure());
    ro.observe(root);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [measure]);

  useLayoutEffect(() => {
    // Re-measure after hover layout shifts
    const id = requestAnimationFrame(measure);
    return () => cancelAnimationFrame(id);
  }, [measure, hoverPanel, hotLane, hotDecider]);

  const lineVisible = (di: number, ti: number) => {
    if (hotDecider !== null) return hotDecider === di;
    if (hotLane !== null) return DECIDERS[di].targets.includes(hotLane) && hotLane === ti;
    return showSilos;
  };

  const lineEmphasis = (di: number, ti: number) =>
    hotDecider === di || (hotLane !== null && hotLane === ti && DECIDERS[di].targets.includes(hotLane));

  return (
    <div
      ref={rootRef}
      className={clsx(
        'relative flex h-full flex-col overflow-hidden rounded-2xl border p-3 shadow-sm transition duration-300 sm:p-4',
        hoverPanel
          ? 'border-rose-300 bg-rose-50/50 ring-1 ring-rose-200'
          : 'border-rose-200/80 bg-rose-50/30',
      )}
      onMouseEnter={() => setHoverPanel(true)}
      onMouseLeave={() => {
        setHoverPanel(false);
        setHotLane(null);
        setHotDecider(null);
      }}
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-rose-600">
          Apart
        </p>
        <span
          className={clsx(
            'rounded-full border px-2 py-0.5 text-[9px] font-semibold transition duration-200',
            showSilos
              ? 'border-rose-400 bg-white text-rose-700'
              : 'border-dashed border-rose-300 text-rose-400',
          )}
        >
          {showSilos ? 'Each silo · no handoff' : 'No shared record'}
        </span>
      </div>

      {/* Measured dotted leaders → platform circles */}
      <svg className="pointer-events-none absolute inset-0 z-0 h-full w-full" aria-hidden>
        {lines.map((l) => {
          const [di, ti] = l.key.split('-').map(Number);
          const vis = lineVisible(di, ti);
          const emph = lineEmphasis(di, ti);
          const show = !showSilos || vis;
          if (!show) return null;
          return (
            <line
              key={l.key}
              x1={l.x1}
              y1={l.y1}
              x2={l.x2}
              y2={l.y2}
              stroke={emph ? '#e11d48' : showSilos ? '#fb7185' : '#fecdd3'}
              strokeWidth={emph ? 1.75 : showSilos ? 1.25 : 1}
              strokeDasharray={emph ? '4 3' : '3 3'}
              strokeLinecap="round"
              opacity={showSilos ? 1 : 0.55}
            />
          );
        })}
      </svg>

      <div className="relative z-[1] mb-3 flex flex-wrap justify-center gap-3 sm:mb-4 sm:gap-4">
        {DECIDERS.map((d, di) => {
          const active =
            hotDecider === di ||
            (hotLane !== null && d.targets.includes(hotLane));
          const dimmed =
            (hotDecider !== null && hotDecider !== di) ||
            (hotLane !== null && !d.targets.includes(hotLane));

          return (
            <button
              key={d.name}
              type="button"
              ref={(el) => {
                deciderRefs.current[di] = el;
              }}
              className="rounded-lg p-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
              onMouseEnter={() => setHotDecider(di)}
              onFocus={() => setHotDecider(di)}
              onMouseLeave={() => setHotDecider(null)}
              onBlur={() => setHotDecider(null)}
              aria-label={`${d.name} → ${d.targets.map((t) => LANES[t].tool).join(', ')}`}
            >
              <Circle
                short={d.short}
                name={d.name}
                rose
                active={active || (showSilos && hotLane === null && hotDecider === null)}
                dimmed={dimmed}
              />
            </button>
          );
        })}
      </div>

      <div className="relative z-[1] grid flex-1 grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr_auto_1fr] items-end">
        {LANES.map((lane, index) => {
          const fromDecider =
            hotDecider !== null && DECIDERS[hotDecider].targets.includes(index);
          const active =
            showSilos &&
            (hotLane === null && hotDecider === null
              ? true
              : hotLane === index || fromDecider);
          const dimmed =
            showSilos &&
            ((hotLane !== null && hotLane !== index) ||
              (hotDecider !== null && !fromDecider));
          const breakLit =
            showSilos &&
            hotDecider === null &&
            (hotLane === null || hotLane === index || hotLane === index + 1);

          return (
            <React.Fragment key={lane.tool}>
              <motion.button
                type="button"
                {...fadeUpStagger(index, 0.03, 0.04)}
                className="flex min-w-0 flex-col items-center rounded-xl p-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
                onMouseEnter={() => setHotLane(index)}
                onFocus={() => setHotLane(index)}
                onMouseLeave={() => setHotLane(null)}
                onBlur={() => setHotLane(null)}
                aria-label={`${lane.team} to ${lane.tool} — not connected to the others`}
              >
                <Circle
                  short={lane.short}
                  name={lane.team}
                  rose
                  active={active && (hotLane === index || fromDecider)}
                  dimmed={dimmed}
                />
                <div
                  className={clsx(
                    'my-1 flex h-5 flex-col items-center justify-center transition duration-200 sm:h-6',
                    dimmed && 'opacity-30',
                  )}
                  aria-hidden
                >
                  <div
                    className={clsx(
                      'h-full w-px border-l border-dashed transition duration-200',
                      active ? 'border-rose-400 border-l-2' : 'border-rose-200',
                    )}
                  />
                  <span
                    className={clsx(
                      'mt-[-1px] text-[8px] leading-none',
                      active ? 'text-rose-500' : 'text-rose-300',
                    )}
                  >
                    ▼
                  </span>
                </div>
                <div
                  ref={(el) => {
                    platformRefs.current[index] = el;
                  }}
                  className={clsx(
                    'flex w-full flex-col items-center rounded-xl border px-1 py-2 text-center transition duration-200 sm:py-2.5',
                    dimmed && 'opacity-30',
                    active
                      ? 'border-rose-300 bg-white shadow-sm ring-1 ring-rose-200'
                      : 'border-rose-100 bg-white/80',
                  )}
                >
                  <OfferingKitIcon
                    name={lane.kit}
                    size="sm"
                    className={clsx(
                      'rounded-md transition duration-200',
                      active ? 'opacity-80 grayscale-0' : 'opacity-45 grayscale',
                    )}
                  />
                  <p
                    className={clsx(
                      'mt-1 font-display text-[9px] font-bold sm:text-[11px]',
                      active ? 'text-rose-950' : 'text-slate-700',
                    )}
                  >
                    {lane.tool}
                  </p>
                </div>
              </motion.button>

              {index < LANES.length - 1 ? (
                <div className="mb-4 flex items-center justify-center px-0.5 sm:mb-5">
                  <BreakMark lit={!!breakLit} />
                </div>
              ) : null}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}

function TogetherPanel() {
  return (
    <div className="group/one relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-sm transition duration-300 hover:border-slate-300 hover:shadow-md sm:p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500 transition group-hover/one:text-slate-700">
          One platform
        </p>
        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[9px] font-semibold text-slate-500 transition group-hover/one:bg-slate-200/80 group-hover/one:text-slate-700">
          <span className="group-hover/one:hidden">Connected</span>
          <span className="hidden group-hover/one:inline">One record</span>
        </span>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center">
        <div className="w-full max-w-sm sm:max-w-md">
          <div className="grid grid-cols-5 gap-1 sm:gap-1.5">
            {LANES.map((lane, index) => (
              <motion.div
                key={lane.team}
                {...fadeUpStagger(index, 0.03, 0.04)}
                className="flex min-w-0 flex-col items-center"
              >
                <div className="flex flex-col items-center">
                  <div className="flex size-8 items-center justify-center rounded-full border border-slate-300 bg-slate-50 font-display text-[10px] font-bold text-slate-600 shadow-sm transition duration-300 group-hover/one:border-slate-400 group-hover/one:bg-white group-hover/one:text-slate-800 sm:size-9 sm:text-[12px]">
                    {lane.short}
                  </div>
                  <p className="mt-1 max-w-full truncate text-center text-[8px] font-semibold uppercase tracking-[0.08em] text-slate-400 transition group-hover/one:text-slate-600 sm:text-[9px]">
                    {lane.team}
                  </p>
                </div>
                <div
                  className="mt-1.5 h-4 w-px bg-slate-200 transition duration-300 group-hover/one:bg-slate-400 sm:h-5"
                  aria-hidden
                />
              </motion.div>
            ))}
          </div>

          <div className="relative mx-[8%] mb-2 sm:mx-[10%]" aria-hidden>
            <div className="h-px bg-slate-200 transition duration-300 group-hover/one:bg-slate-400" />
            <div className="mx-auto flex h-5 w-px flex-col items-center bg-slate-200 transition duration-300 group-hover/one:bg-slate-400 sm:h-6">
              <span className="mt-auto text-[8px] leading-none text-slate-300 transition group-hover/one:text-slate-500">
                ▼
              </span>
            </div>
          </div>

          {/* Hub — centered focal point */}
          <div className="mx-auto w-full overflow-hidden rounded-2xl border border-sky-200/80 bg-sky-50/40 text-center transition duration-300 group-hover/one:border-sky-300 group-hover/one:bg-sky-50/70 group-hover/one:shadow-md group-hover/one:ring-1 group-hover/one:ring-sky-100">
            <div className="border-b border-sky-100/80 bg-sky-50/90 px-3 py-3 sm:py-3.5">
              <p className="font-display text-[12px] font-semibold tracking-tight text-sky-950 sm:text-[13px]">
                Your brand · one system
              </p>
              <p className="mx-auto mt-1 max-w-[16rem] text-[9px] leading-snug text-sky-800/70 sm:text-[10px]">
                Website · CRM · Pipeline · Products · Books
              </p>
            </div>
            <div className="grid grid-cols-5 gap-1 bg-white/90 p-2 sm:p-2.5">
              {LANES.map((lane) => (
                <div
                  key={`hub-${lane.tool}`}
                  className="flex flex-col items-center rounded-lg border border-sky-100/80 bg-sky-50/30 px-0.5 py-1.5 text-center transition duration-300 group-hover/one:border-sky-200 group-hover/one:bg-white"
                >
                  <OfferingKitIcon name={lane.kit} size="sm" className="rounded-md" />
                  <p className="mt-1 font-display text-[8px] font-bold text-slate-700 sm:text-[10px]">
                    {lane.tool}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProblemSection() {
  return (
    <Section fit="viewport" background="gray" id="market-flaw" className="relative overflow-hidden">
      <AmbientField mood="ink" />
      <Container className="relative z-10">
        <motion.div {...fadeUpReveal()} className="mx-auto mb-4 max-w-2xl text-center sm:mb-5">
          <p className="mb-1.5 font-display text-xs font-semibold uppercase tracking-[0.2em] text-sky-600">
            The problem
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl lg:text-[2.35rem]">
            Teams that don’t talk
          </h2>
        </motion.div>

        <motion.div
          {...fadeUpReveal({ delay: 0.06 })}
          className="mx-auto grid max-w-6xl gap-3 lg:grid-cols-2 lg:gap-4"
        >
          <ApartPanel />
          <TogetherPanel />
        </motion.div>
      </Container>
    </Section>
  );
}
