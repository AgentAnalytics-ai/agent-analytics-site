'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { fadeUpReveal, fadeUpStagger } from '@/lib/motion';
import { Container } from '../ui/Container';
import { Section } from '../ui/Section';
import { Clock } from 'lucide-react';
import { OFFERINGS, type OfferingSlug } from '@/data/offerings';
import { BrandMark } from '@/components/ui/BrandMark';
import { BrandKitIcon } from '@/components/ui/BrandKitIcon';
import { AmbientField } from '@/components/ui/AmbientField';
import { SiteStudioAiVisual } from '@/components/home/SiteStudioAiVisual';
import type { BrandKitSlug } from '@/data/brandKit';

/**
 * One lane = one job-to-be-done. Cards use a hook only; the panel carries fit, outcome, and plays—no shared sentences between layers.
 */
interface ShowcaseLane {
  id: string;
  category: string;
  /** Picker-only line—must not repeat `fit` or `outcome`. */
  cardHook: string;
  /** Full “where this applies” copy—only in the detail panel. */
  fit: string;
  /** Operating result—complementary grammar to `fit`, not a restatement. */
  outcome: string;
  /** Consultant-style guardrail: how we’d scope or sequence this. */
  deliveryNote: string;
  /** Right column: one-line “why this snapshot exists.” */
  previewCaption: string;
  /** Offerings bridge: tooltip context per link slug. */
  offeringRefs: readonly { slug: OfferingSlug; context: string }[];
  /** Recraft brand-kit plate (not Lucide). */
  kit: BrandKitSlug;
  connections: string[];
  /** Concrete micro-plays; avoid echoing `outcome` verbatim. */
  plays: string[];
}

export function VisualShowcase() {
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<string>('portals');
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 300 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        mouseX.set(e.clientX - rect.left);
        mouseY.set(e.clientY - rect.top);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const lanes: ShowcaseLane[] = [
    {
      id: 'portals',
      category: 'Client portal',
      cardHook: 'Status, files, invoices—signed in.',
      fit: 'Clients chase updates in email instead of one login.',
      outcome: 'Clients self-serve. You keep a clear trail.',
      deliveryNote: 'Your brand on the login—roles and files scoped cleanly.',
      previewCaption: 'Portal workspace',
      offeringRefs: [
        { slug: 'client-portal', context: 'Primary quote for authenticated client tools.' },
        { slug: 'website', context: 'Public capture often launches alongside heavier portal work.' },
      ],
      kit: 'portal',
      connections: ['CRM', 'Payments', 'Identity', 'Storage'],
      plays: ['Countersign kicks billing + CRM.', 'Billing updates without tickets.', 'SLA case visible to the client'],
    },
    {
      id: 'sales',
      category: 'Pipeline',
      cardHook: 'Stages and owners—one board.',
      fit: 'Deals live in CRM, calendar, and notes at once.',
      outcome: 'One board from site form to won.',
      deliveryNote: 'Same customer record the site already captured.',
      previewCaption: 'Pipeline board',
      offeringRefs: [
        { slug: 'landing-lab', context: 'Landing pages + measurement.' },
        { slug: 'gtm-engine', context: 'Handoffs beside the workspace.' },
      ],
      kit: 'funnel',
      connections: ['CRM', 'Email', 'Calendar', 'Dialer API'],
      plays: ['Form → scored owner in SLA.', 'Transcript feeds implementation.', 'Demo no‑show branches itself'],
    },
    {
      id: 'applications',
      category: 'Site studio',
      cardHook: 'Edit the site when the offer changes.',
      fit: 'Marketing waits on tickets while product and pricing move.',
      outcome: 'Update the page—approve, then publish.',
      deliveryNote: 'Your site stays current as the market moves.',
      previewCaption: 'Design with AI',
      offeringRefs: [
        { slug: 'website', context: 'Public marketing surfaces.' },
        { slug: 'client-portal', context: 'Signed-in tooling & vendor rooms.' },
      ],
      kit: 'website',
      connections: ['Edge CDN', 'APIs', 'Auth', 'Analytics'],
      plays: ['Structural authoring vs hardened shell.', 'Schema‑checked forms.', 'Flags carve releases by cohort'],
    },
    {
      id: 'agents',
      category: 'Books',
      cardHook: 'Quote accepted → invoice paid.',
      fit: 'Finance rebuilds what sales already closed elsewhere.',
      outcome: 'Accepted quote becomes the invoice—same record.',
      deliveryNote: 'Books follow the pipeline, not a spreadsheet cleanup.',
      previewCaption: 'Books · growth',
      offeringRefs: [
        { slug: 'gtm-engine', context: 'Pipeline handoffs into finance.' },
        { slug: 'client-portal', context: 'Client-facing invoices & files.' },
      ],
      kit: 'check',
      connections: ['Quotes', 'Invoices', 'CRM', 'Bank'],
      plays: ['Accept quote → invoice.', 'Paid status syncs to portal.', 'Growth reads from collections'],
    },
  ];

  const currentLane = lanes.find((p) => p.id === selectedProduct) || lanes[0];

  /** Composed dashboard mocks — real charts/labels, locked values (no flicker). */
  const renderRoomVisual = () => {
    return (
      <motion.div
        key={selectedProduct}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="flex h-full min-h-[148px] flex-col p-2.5 sm:min-h-[160px] sm:p-3 lg:min-h-[180px] lg:p-4"
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-400 dark:text-neutral-500">
            {currentLane.previewCaption}
          </p>
          <span className="rounded-full border border-neutral-200 bg-white px-2 py-0.5 text-[9px] font-medium text-neutral-500 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-400">
            Sample
          </span>
        </div>

        {selectedProduct === 'portals' && (
          <div className="mt-4 flex flex-1 flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white">
            <div className="flex items-center justify-between border-b border-slate-100 px-3 py-2.5">
              <div className="flex items-center gap-2">
                <BrandKitIcon name="portal" size="sm" className="rounded-md" />
                <div>
                  <p className="text-[11px] font-semibold text-slate-900">Your brand · Portal</p>
                  <p className="text-[9px] text-slate-400">Signed in</p>
                </div>
              </div>
              <span className="flex size-6 items-center justify-center rounded-full bg-[#101c37] text-[8px] font-bold text-white">
                J
              </span>
            </div>
            <div className="grid flex-1 grid-cols-[4.5rem_1fr] bg-slate-50/60">
              <aside className="border-r border-slate-100 bg-white p-2">
                {['Home', 'Files', 'Pay'].map((l, i) => (
                  <p
                    key={l}
                    className={`rounded-md px-1.5 py-1 text-[9px] font-medium ${
                      i === 0 ? 'bg-sky-50 text-sky-800' : 'text-slate-400'
                    }`}
                  >
                    {l}
                  </p>
                ))}
              </aside>
              <div className="p-3">
                <p className="text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                  Overview
                </p>
                <p className="mt-1 font-display text-sm font-bold text-slate-900">Renewal ready</p>
                <div className="mt-2 rounded-xl border border-slate-200 bg-white p-2.5 shadow-sm">
                  <p className="text-[10px] font-semibold text-slate-800">MSA · countersign</p>
                  <p className="mt-0.5 text-[9px] text-slate-500">Invoice paired · one place</p>
                  <span className="mt-2 inline-flex rounded-full bg-[#101c37] px-2.5 py-1 text-[9px] font-semibold text-white">
                    Open
                  </span>
                </div>
                <div className="mt-2 grid grid-cols-2 gap-1.5">
                  <div className="rounded-lg bg-white px-2 py-1.5 ring-1 ring-slate-100">
                    <p className="text-[8px] text-slate-400">Invoices</p>
                    <p className="text-[10px] font-semibold text-emerald-700">Paid</p>
                  </div>
                  <div className="rounded-lg bg-white px-2 py-1.5 ring-1 ring-slate-100">
                    <p className="text-[8px] text-slate-400">Files</p>
                    <p className="text-[10px] font-semibold text-slate-800">12</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {selectedProduct === 'sales' && (
          <div className="mt-4 flex flex-1 flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white">
            <div className="flex items-center justify-between border-b border-white/10 bg-[#101c37] px-3 py-2.5">
              <div className="flex items-center gap-2">
                <BrandKitIcon name="funnel" size="sm" className="rounded-md" />
                <div>
                  <p className="text-[11px] font-semibold text-white">Pipeline</p>
                  <p className="text-[9px] text-sky-200/70">Site form → owner → stage</p>
                </div>
              </div>
              <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[9px] font-semibold text-emerald-300">
                Live
              </span>
            </div>
            {/* Dollars in motion — readable without a rate */}
            <div className="border-b border-slate-100 bg-slate-50/90 px-3 py-2.5">
              <div className="mb-1.5 flex items-baseline justify-between">
                <p className="text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                  In motion
                </p>
                <p className="font-display text-lg font-bold tabular-nums text-[#101c37]">$56.2k</p>
              </div>
              <div className="flex h-2 overflow-hidden rounded-full bg-slate-200/80" aria-hidden>
                <span className="w-[30%] bg-sky-500" />
                <span className="w-[38%] bg-sky-300" />
                <span className="w-[32%] bg-emerald-500" />
              </div>
              <div className="mt-1.5 flex justify-between text-[9px] font-medium text-slate-500">
                <span className="flex items-center gap-1">
                  <span className="size-1.5 rounded-full bg-sky-500" aria-hidden />
                  New $16.7k
                </span>
                <span className="flex items-center gap-1">
                  <span className="size-1.5 rounded-full bg-sky-300" aria-hidden />
                  Demo $21.5k
                </span>
                <span className="flex items-center gap-1 text-emerald-700">
                  <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden />
                  Won $18k
                </span>
              </div>
            </div>
            <div className="grid flex-1 grid-cols-3 gap-2 bg-slate-50/40 p-3">
              {[
                {
                  stage: 'New',
                  accent: 'bg-sky-500',
                  deals: [
                    { name: 'Helix', value: '$8.2k', who: 'A' },
                    { name: 'Orbit', value: '$3.1k', who: 'M' },
                    { name: 'Cove', value: '$5.4k', who: 'A' },
                  ],
                },
                {
                  stage: 'Demo',
                  accent: 'bg-sky-300',
                  deals: [
                    { name: 'Brightline', value: '$12k', who: 'G' },
                    { name: 'North', value: '$9.5k', who: 'M' },
                  ],
                },
                {
                  stage: 'Won',
                  accent: 'bg-emerald-500',
                  deals: [{ name: 'Summit', value: '$18k', who: 'G' }],
                },
              ].map((col) => (
                <div
                  key={col.stage}
                  className="min-w-0 overflow-hidden rounded-xl bg-white ring-1 ring-slate-200/80"
                >
                  <div className="flex items-center gap-1.5 border-b border-slate-100 bg-slate-50/90 px-2 py-1.5">
                    <span className={`size-1.5 shrink-0 rounded-full ${col.accent}`} aria-hidden />
                    <p className="text-[9px] font-bold uppercase tracking-wider text-[#101c37]">
                      {col.stage}
                    </p>
                  </div>
                  <div className="space-y-1.5 p-1.5">
                    {col.deals.map((d) => (
                      <div
                        key={d.name}
                        className="rounded-lg border-l-2 border-[#101c37] bg-slate-50 px-2 py-1.5"
                      >
                        <div className="flex items-center gap-1.5">
                          <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-[#101c37] text-[7px] font-bold text-white">
                            {d.who}
                          </span>
                          <span className="min-w-0 truncate text-[10px] font-semibold text-slate-800">
                            {d.name}
                          </span>
                        </div>
                        <p className="mt-0.5 font-display text-[11px] font-bold tabular-nums text-[#101c37]">
                          {d.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {selectedProduct === 'applications' && (
          <div className="mt-4 flex flex-1 flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white">
            <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-3 py-2.5">
              <div className="flex items-center gap-2">
                <BrandKitIcon name="website" size="sm" className="rounded-md" />
                <div>
                  <p className="text-[11px] font-semibold text-slate-900">Site studio</p>
                  <p className="text-[9px] text-slate-400">Design with AI · visual</p>
                </div>
              </div>
              <span className="flex size-6 items-center justify-center rounded-full bg-[#101c37] text-[8px] font-bold text-white">
                G
              </span>
            </div>
            <SiteStudioAiVisual />
          </div>
        )}

        {selectedProduct === 'agents' && (
          <div className="mt-4 flex flex-1 flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white">
            <div className="flex items-center justify-between border-b border-slate-100 px-3 py-2.5">
              <div className="flex items-center gap-2">
                <BrandKitIcon name="check" size="sm" className="rounded-md" />
                <div>
                  <p className="text-[11px] font-semibold text-slate-900">Books</p>
                  <p className="text-[9px] text-slate-400">Quote accepted → invoice paid</p>
                </div>
              </div>
              <span className="text-[10px] font-semibold text-emerald-700">+24%</span>
            </div>
            <div className="flex flex-1 flex-col p-3">
              <p className="font-display text-xl font-bold tabular-nums text-slate-900">$18.4k</p>
              <p className="text-[10px] text-slate-400">Collected · last 6 months</p>
              <div className="mt-3 flex flex-1 items-end gap-1.5" aria-hidden>
                {[32, 40, 38, 52, 68, 86].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t-md bg-sky-500/90"
                    style={{ height: `${h}%`, minHeight: 10 }}
                  />
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between rounded-xl bg-emerald-50 px-3 py-2">
                <span className="text-[11px] font-medium text-slate-700">Invoice #1842</span>
                <span className="text-[11px] font-semibold text-emerald-700">Paid</span>
              </div>
            </div>
          </div>
        )}
      </motion.div>
    );
  };

  return (
    <Section fit="viewport" background="white" id="what-we-build" className="relative overflow-hidden">
      <AmbientField mood="sky" />
      {/* Soft pointer wash — sits above atmosphere */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-[1] opacity-30 dark:opacity-20"
        style={{
          background: `radial-gradient(800px circle at ${x}px ${y}px, rgba(59, 130, 246, 0.1), transparent 70%)`,
        }}
      />

      <Container className="relative z-[2]">
        <div className="mx-auto max-w-7xl">
          <motion.div {...fadeUpReveal()} className="mb-5 text-center lg:mb-6">
            <h2 className="text-balance font-display text-2xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-3xl lg:text-4xl">
              What we build
            </h2>
          </motion.div>

          {/* Dashboard Container */}
          <div ref={containerRef} className="relative">
            {/* Main Dashboard Card */}
            <motion.div
              {...fadeUpReveal({ delay: 0.12, y: 24 })}
              className="overflow-hidden rounded-2xl border border-neutral-200/80 bg-white shadow-xl shadow-neutral-900/[0.06] ring-1 ring-black/[0.03] sm:rounded-3xl sm:shadow-2xl dark:border-neutral-800/80 dark:bg-neutral-900 dark:shadow-neutral-950/50 dark:ring-white/[0.05]"
            >
              <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#101c37] px-3 py-2.5 sm:gap-3 sm:px-4 md:px-5">
                <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
                  <span className="hidden shrink-0 gap-1 sm:flex" aria-hidden>
                    <span className="size-2 rounded-full bg-slate-500/90" />
                    <span className="size-2 rounded-full bg-slate-500/90" />
                    <span className="size-2 rounded-full bg-slate-500/90" />
                  </span>
                  <BrandMark variant="mark" size="sm" inkPlate={false} />
                  <BrandMark
                    variant="wordmark"
                    size="xs"
                    className="hidden max-w-[7.5rem] sm:block"
                  />
                  <span className="truncate text-[10px] font-bold uppercase tracking-[0.14em] text-sky-200/95 sm:hidden">
                    Agent Analytics
                  </span>
                  <span className="hidden truncate text-[10px] font-medium uppercase tracking-[0.12em] text-sky-200/70 md:inline">
                    · one system
                  </span>
                </div>
                <div className="flex shrink-0 items-center gap-1.5 text-[10px] font-medium uppercase tracking-wider text-sky-200/70">
                  <Clock className="size-3 opacity-80" aria-hidden />
                  <span className="sm:hidden">Live</span>
                  <span className="hidden sm:inline">Connected</span>
                </div>
              </div>

              {/* Product Cards Grid */}
              <div className="bg-[radial-gradient(ellipse_90%_60%_at_50%_-20%,rgba(224,242,254,0.45)_0%,transparent_55%)] p-2 sm:p-3 lg:p-3.5">
                <div className="mb-2 grid grid-cols-2 gap-1.5 sm:mb-2.5 sm:gap-2 md:grid-cols-4 lg:mb-3">
                  {lanes.map((lane, index) => {
                    const isHovered = hoveredProduct === lane.id;
                    const isSelected = selectedProduct === lane.id;

                    return (
                      <motion.button
                        key={lane.id}
                        type="button"
                        {...fadeUpStagger(index, 0.06, 0.095)}
                        onMouseEnter={() => setHoveredProduct(lane.id)}
                        onMouseLeave={() => setHoveredProduct(null)}
                        onClick={() => setSelectedProduct(lane.id)}
                        className="group relative rounded-xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
                      >
                        <motion.div
                          whileHover={{ scale: 1.01, y: -2 }}
                          whileTap={{ scale: 0.98 }}
                          className={`
                            relative rounded-xl border-2 p-2 transition-all duration-300 ease-out sm:p-2.5 md:p-3
                            ${isSelected
                              ? 'border-[#101c37] bg-slate-50 shadow-md shadow-[#101c37]/10 ring-1 ring-[#101c37]/10 dark:border-sky-500/50 dark:bg-sky-950/40'
                              : 'border-neutral-200/90 bg-white/95 hover:border-sky-300/60 dark:border-neutral-800 dark:bg-neutral-900/70'
                            }
                          `}
                        >
                          <div className="relative z-10 flex items-start gap-1.5 sm:gap-2">
                            <motion.div
                              animate={{ scale: isHovered || isSelected ? 1.04 : 1 }}
                              transition={{ duration: 0.3 }}
                              className="inline-flex shrink-0 overflow-hidden rounded-lg shadow-sm shadow-neutral-900/10"
                            >
                              <BrandKitIcon name={lane.kit} size="sm" />
                            </motion.div>
                            <div className="min-w-0">
                              <h3 className="truncate font-display text-[12px] font-bold leading-snug tracking-tight text-neutral-900 sm:text-[13px] dark:text-white">
                                {lane.category}
                              </h3>
                              <p className="mt-0.5 line-clamp-2 text-[10px] leading-snug text-neutral-500 dark:text-neutral-400">
                                {lane.cardHook}
                              </p>
                            </div>
                          </div>

                          {isSelected && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="absolute right-1.5 top-1.5 size-2 rounded-full bg-[#101c37] ring-2 ring-[#101c37]/20 sm:right-2 sm:top-2 dark:bg-sky-400"
                            />
                          )}
                        </motion.div>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Detailed View with Real Dashboard */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedProduct}
                    initial={{ opacity: 0, y: 20, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -20, scale: 0.98 }}
                    transition={{ duration: 0.4, type: 'spring', stiffness: 300, damping: 30 }}
                    className="relative"
                  >
                    <div className="overflow-hidden rounded-2xl border border-neutral-200/70 bg-white shadow-lg shadow-neutral-900/[0.04] dark:border-neutral-800/70 dark:bg-neutral-950">
                      <div className="grid gap-0 md:grid-cols-2 md:divide-x md:divide-neutral-200/80 dark:md:divide-neutral-800/80">
                        {/* Visual preview first on phones */}
                        <div className="order-1 md:order-2 border-b border-neutral-200/80 bg-gradient-to-b from-neutral-50 to-neutral-50/30 dark:border-neutral-800/80 dark:from-neutral-900/95 dark:to-neutral-950 md:border-b-0">
                          {renderRoomVisual()}
                        </div>

                        <div className="order-2 space-y-2.5 p-3.5 sm:space-y-3 sm:p-4 md:order-1 md:p-5 lg:space-y-3.5">
                          <div className="flex items-start gap-2.5">
                            <div className="shrink-0 overflow-hidden rounded-xl shadow-md shadow-neutral-900/15 ring-1 ring-black/10 dark:ring-white/10">
                              <BrandKitIcon name={currentLane.kit} size="md" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <h3 className="font-display text-base font-bold tracking-tight text-neutral-900 sm:text-lg dark:text-white lg:text-xl">
                                {currentLane.category}
                              </h3>
                              <p className="mt-0.5 text-[11px] leading-snug text-sky-700 sm:text-xs dark:text-sky-400/90">
                                {currentLane.deliveryNote}
                              </p>
                            </div>
                          </div>

                          <div className="grid gap-2 sm:grid-cols-2">
                            <div className="rounded-xl border border-neutral-200/80 bg-neutral-50/80 p-2.5 sm:p-3 dark:border-neutral-800 dark:bg-neutral-900/50">
                              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-neutral-400 dark:text-neutral-500">
                                Typical signal
                              </p>
                              <p className="mt-1.5 text-[12px] font-medium leading-snug text-neutral-800 sm:text-[13px] dark:text-neutral-200">
                                {currentLane.fit}
                              </p>
                            </div>
                            <div className="rounded-xl border border-sky-100 bg-gradient-to-br from-sky-50/90 to-white p-2.5 sm:p-3 dark:border-sky-900/35 dark:from-sky-950/20 dark:to-neutral-950">
                              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-sky-600 dark:text-sky-400">
                                Outcome
                              </p>
                              <p className="mt-1.5 text-[12px] font-semibold leading-snug text-neutral-900 sm:text-[13px] dark:text-white">
                                {currentLane.outcome}
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                            {currentLane.offeringRefs.map((ref) => (
                              <Link
                                key={ref.slug}
                                href={`/offerings/${ref.slug}`}
                                title={ref.context}
                                className="inline-flex items-center gap-1 rounded-full border border-neutral-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#101c37] shadow-sm transition hover:border-sky-300 hover:bg-sky-50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-sky-200 dark:hover:border-sky-600 dark:hover:bg-sky-950/40"
                              >
                                {OFFERINGS[ref.slug].shortLabel}
                                <span className="text-neutral-400" aria-hidden>
                                  →
                                </span>
                              </Link>
                            ))}
                            {currentLane.connections.map((connection) => (
                              <span
                                key={connection}
                                className="rounded-md bg-neutral-100 px-2 py-0.5 text-[9px] font-medium uppercase tracking-wide text-neutral-500 dark:bg-neutral-800/80 dark:text-neutral-400"
                              >
                                {connection}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
