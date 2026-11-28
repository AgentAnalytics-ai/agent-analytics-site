'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { fadeUpReveal, fadeUpStagger } from '@/lib/motion';
import { Container } from '../ui/Container';
import { Section } from '../ui/Section';
import { AmbientField } from '../ui/AmbientField';
import { BrandKitIcon } from '../ui/BrandKitIcon';
import type { BrandKitSlug } from '@/data/brandKit';

const steps: { title: string; cue: string; kit: BrandKitSlug }[] = [
  { title: 'Share', cue: 'Files & drafts', kit: 'group' },
  { title: 'Shape', cue: 'Scope & structure', kit: 'bullets' },
  { title: 'Build', cue: 'Under your brand', kit: 'website' },
  { title: 'Host', cue: 'We keep it live', kit: 'check' },
];

/** Short visual timeline — nouns + plates, not paragraphs. */
export default function HowWeWork() {
  return (
    <Section fit="viewport" background="gray" id="how-we-ship" className="relative overflow-hidden">
      <AmbientField mood="mist" />
      <Container className="relative z-10">
        <div className="mx-auto max-w-5xl">
          <motion.div {...fadeUpReveal()} className="mx-auto mb-8 max-w-xl text-center lg:mb-10">
            <p className="mb-2 font-display text-xs font-semibold uppercase tracking-[0.2em] text-sky-600 dark:text-sky-400">
              How we work
            </p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-3xl lg:text-4xl">
              Build once. Host with us.
            </h2>
          </motion.div>

          <div className="relative">
            <div
              className="pointer-events-none absolute left-[12%] right-[12%] top-[2.75rem] hidden h-px bg-gradient-to-r from-sky-200 via-sky-400/80 to-[#101c37]/35 md:block dark:from-sky-900 dark:via-sky-600 dark:to-sky-400/30"
              aria-hidden
            />

            <ol className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-4">
              {steps.map((step, index) => (
                <motion.li
                  key={step.title}
                  {...fadeUpStagger(index, 0.04, 0.07)}
                  className="relative flex flex-col items-center text-center"
                >
                  <BrandKitIcon name={step.kit} size="lg" className="mb-3 rounded-2xl shadow-md shadow-neutral-900/10" />
                  <span className="mb-1 font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-600/90 dark:text-sky-400">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-display text-lg font-semibold tracking-tight text-neutral-900 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">{step.cue}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </Section>
  );
}
