'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Container } from '../ui/Container';
import { fadeUpReveal } from '@/lib/motion';

/**
 * Compact founder credit — sits as a slim strip, not a full viewport panel.
 */
export function FounderTrust() {
  return (
    <div
      id="founder"
      className="relative border-t border-neutral-200/80 bg-white py-5 dark:border-neutral-800 dark:bg-neutral-950"
    >
      <Container>
        <motion.div
          {...fadeUpReveal()}
          className="ml-auto flex max-w-md items-center justify-end gap-3 text-right sm:gap-3.5"
        >
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-sky-700 dark:text-sky-400">
              Founder
            </p>
            <p className="mt-0.5 font-display text-[15px] font-semibold tracking-tight text-neutral-900 dark:text-neutral-50">
              Grant Decker
            </p>
            <Link
              href="/about"
              className="mt-1 inline-flex text-[13px] font-semibold text-sky-700 hover:underline dark:text-sky-400"
            >
              About →
            </Link>
          </div>
          <Image
            src="/images/grant-headshot.png"
            alt="Grant Decker, founder of Agent Analytics"
            width={56}
            height={56}
            className="size-12 shrink-0 rounded-full object-cover object-top ring-2 ring-sky-500/15 sm:size-14"
            sizes="56px"
            priority={false}
          />
        </motion.div>
      </Container>
    </div>
  );
}
