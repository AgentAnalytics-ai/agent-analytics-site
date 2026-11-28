'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Mail, MapPin, Calendar } from 'lucide-react';
import { motionStaggerContainer, motionStaggerItem } from '@/lib/motion';
import { CityData } from '@/types/location';
import { CALENDLY_LINKS } from '@/lib/constants';

interface LocationContactProps {
  city: CityData;
}

export default function LocationContact({ city }: LocationContactProps) {
  const containerVariants = motionStaggerContainer({
    staggerChildren: 0.12,
    delayChildren: 0.05,
  });
  const itemVariants = motionStaggerItem();

  return (
    <section className="bg-gradient-to-br from-neutral-50 to-blue-50/40 py-20 dark:from-neutral-950 dark:to-blue-950/20">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mb-12 text-center"
        >
          <motion.h2
            variants={itemVariants}
            className="font-display text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl"
          >
            Ready to talk about {city.name}?
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="mx-auto mt-4 max-w-xl text-lg text-neutral-600 dark:text-neutral-400"
          >
            One conversation. No pitch deck theater—just what you need built and how we keep it live.
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2"
        >
          <motion.div
            variants={itemVariants}
            className="rounded-2xl border border-neutral-200 bg-white p-8 dark:border-neutral-800 dark:bg-neutral-900"
          >
            <h3 className="font-display text-lg font-semibold text-neutral-900 dark:text-white">
              Reach us
            </h3>
            <ul className="mt-6 space-y-5 text-sm text-neutral-600 dark:text-neutral-400">
              {city.contactInfo.email ? (
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 size-5 shrink-0 text-sky-600 dark:text-sky-400" />
                  <a
                    href={`mailto:${city.contactInfo.email}`}
                    className="hover:text-sky-700 dark:hover:text-sky-300"
                  >
                    {city.contactInfo.email}
                  </a>
                </li>
              ) : null}
              {city.contactInfo.address ? (
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-sky-600 dark:text-sky-400" />
                  <span>{city.contactInfo.address}</span>
                </li>
              ) : null}
            </ul>
            <ul className="mt-8 space-y-2 text-sm text-neutral-500 dark:text-neutral-500">
              <li>Local studio — Edmond & OKC metro</li>
              <li>Hosting that keeps us with you</li>
              <li>Clear scope from build through launch</li>
            </ul>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex flex-col justify-center rounded-2xl bg-gradient-to-br from-sky-600 to-blue-700 p-8 text-white shadow-lg"
          >
            <Calendar className="mb-4 size-8 opacity-90" aria-hidden />
            <h3 className="font-display text-xl font-semibold">Book a conversation</h3>
            <p className="mt-3 text-sm leading-relaxed text-sky-100">
              30 minutes on what you need in {city.name}—website, landings, or a portal—and what
              hosting looks like.
            </p>
            <Link
              href={CALENDLY_LINKS.talkStrategy}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 inline-flex items-center justify-center rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-sky-700 transition hover:bg-sky-50"
            >
              Book a conversation
              <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <p className="mt-4 text-center text-xs text-sky-200">
              Or{' '}
              <Link href="/contact" className="font-semibold underline-offset-2 hover:underline">
                send a message
              </Link>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
