'use client';

import { useId } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { OFFERING_SLUGS, type OfferingSlug } from '@/data/offerings';
import { enterTransition } from '@/lib/motion';
import { OfferingKitIcon } from '@/components/ui/OfferingKitIcon';
import { OFFERING_KIT, type OfferingKitId } from '@/data/offeringKit';

const TILE: Record<
  OfferingSlug,
  { label: string; line: string; icon: OfferingKitId }
> = {
  website: {
    label: 'Website',
    line: 'Edit and publish yourself.',
    icon: OFFERING_KIT.website,
  },
  'landing-lab': {
    label: 'Landing pages',
    line: 'One page, one CTA.',
    icon: OFFERING_KIT['landing-lab'],
  },
  'gtm-engine': {
    label: 'Growth workspace',
    line: 'Site, inbox, pipeline.',
    icon: OFFERING_KIT['gtm-engine'],
  },
  'client-portal': {
    label: 'Client portal',
    line: 'Status, files, invoices.',
    icon: OFFERING_KIT['client-portal'],
  },
};

/** Homepage: product suite previews — peer weight to the hero copy column. */
export function HeroInteractivePanel() {
  const uid = useId();
  const listId = `${uid}-offering-cards`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={enterTransition(0.1)}
      className="relative mx-auto w-full min-w-0 max-w-xl lg:mx-0 lg:ml-auto lg:max-w-none"
    >
      <div className="relative overflow-hidden rounded-2xl border border-neutral-200/80 bg-white px-4 py-4 ring-1 ring-[#101c37]/[0.04] sm:px-5 sm:py-5">
        <header className="mb-3.5 flex items-end justify-between gap-2 border-b border-neutral-100 pb-3">
          <div className="min-w-0">
            <p
              id={`${uid}-legend`}
              className="font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-600"
            >
              What we build
            </p>
            <p className="mt-1 text-[13px] leading-snug text-neutral-500">Open a preview.</p>
          </div>
          <Link
            href="/offerings"
            className="shrink-0 rounded-lg px-2.5 py-1 text-[13px] font-semibold text-sky-600 transition-colors hover:bg-sky-50 hover:text-sky-700"
          >
            View all →
          </Link>
        </header>

        <ul
          id={listId}
          aria-labelledby={`${uid}-legend`}
          className="grid grid-cols-1 gap-2.5 sm:grid-cols-2"
        >
          {OFFERING_SLUGS.map((slug) => (
            <li key={slug} className="min-w-0">
              <PackageTile slug={slug} />
            </li>
          ))}
        </ul>

        <footer className="mt-4 border-t border-neutral-100 pt-3">
          <p className="text-[12px] leading-relaxed text-neutral-500">
            Full scope and pricing on{' '}
            <Link href="/offerings" className="font-semibold text-sky-600 hover:underline">
              Offerings
            </Link>
            .
          </p>
        </footer>
      </div>
    </motion.div>
  );
}

function PackageTile({ slug }: { slug: OfferingSlug }) {
  const tile = TILE[slug];

  return (
    <Link
      href={`/offerings/${slug}`}
      className="group flex h-full min-w-0 items-start gap-3 rounded-xl border border-neutral-200/95 bg-neutral-50/50 p-3.5 outline-none transition-all duration-200 hover:-translate-y-px hover:border-sky-200/90 hover:bg-white hover:shadow-md focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 dark:border-neutral-600/90 dark:bg-neutral-900/50 dark:hover:border-sky-700/70 dark:hover:bg-neutral-900 dark:focus-visible:ring-offset-neutral-950 sm:p-4"
    >
      <OfferingKitIcon
        name={tile.icon}
        size="md"
        className="shrink-0 rounded-lg shadow-sm shadow-neutral-900/10"
      />
      <div className="min-w-0 flex-1 pt-0.5">
        <p className="truncate font-display text-[15px] font-semibold tracking-tight text-neutral-900 dark:text-neutral-50">
          {tile.label}
        </p>
        <p className="mt-1 text-[13px] leading-snug text-neutral-600 dark:text-neutral-400">
          {tile.line}
        </p>
      </div>
    </Link>
  );
}
