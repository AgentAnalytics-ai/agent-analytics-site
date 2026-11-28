'use client';

import { motion } from 'framer-motion';
import { motionStaggerContainer, motionStaggerItem } from '@/lib/motion';
import Link from 'next/link';
import { ArrowRight, MapPin, Mail } from 'lucide-react';
import { CityData } from '@/types/location';
import { CALENDLY_LINKS } from '@/lib/constants';

interface LocationHeroProps {
  city: CityData;
}

export default function LocationHero({ city }: LocationHeroProps) {
  const containerVariants = motionStaggerContainer();
  const itemVariants = motionStaggerItem();

  return (
    <section className="aa-viewport-panel relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-neutral-50 via-white to-blue-50/50 dark:from-neutral-950 dark:via-neutral-900 dark:to-blue-950/25">
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.06)_1px,transparent_1px)] bg-[size:48px_48px] opacity-[0.35] dark:opacity-[0.45]"
        aria-hidden
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mx-auto max-w-2xl text-center"
        >
          <motion.p
            variants={itemVariants}
            className="mb-3 inline-flex items-center gap-2 font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-600 dark:text-sky-400"
          >
            <MapPin className="size-3.5" aria-hidden />
            {city.name}, {city.state}
          </motion.p>

          <motion.h1
            variants={itemVariants}
            className="font-display text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl lg:text-[2.6rem]"
          >
            {city.heroTitle}
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mx-auto mt-4 max-w-xl text-[16px] leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-lg"
          >
            {city.heroSubtitle}
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link
              href={CALENDLY_LINKS.talkStrategy}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 px-8 py-4 text-base font-semibold text-white shadow-lg transition hover:from-sky-600 hover:to-blue-700"
            >
              Book a conversation
              <ArrowRight className="ml-2 size-5 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="#offerings"
              className="inline-flex items-center justify-center rounded-2xl border-2 border-neutral-300 px-8 py-4 text-base font-semibold text-neutral-700 transition hover:bg-neutral-50 dark:border-neutral-600 dark:text-neutral-200 dark:hover:bg-neutral-800/50"
            >
              See what we build
            </Link>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-12 flex flex-col items-center justify-center gap-3 text-sm text-neutral-500 dark:text-neutral-400 sm:flex-row sm:gap-8"
          >
            <span className="inline-flex items-center gap-2">
              <MapPin className="size-4 shrink-0" aria-hidden />
              Serving {city.name} &amp; metro
            </span>
            {city.contactInfo.email ? (
              <a
                href={`mailto:${city.contactInfo.email}`}
                className="inline-flex items-center gap-2 hover:text-sky-600 dark:hover:text-sky-400"
              >
                <Mail className="size-4 shrink-0" aria-hidden />
                {city.contactInfo.email}
              </a>
            ) : null}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
