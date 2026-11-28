'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { motionStaggerContainer, motionStaggerItem } from '@/lib/motion';
import { CityData } from '@/types/location';

interface LocationServicesProps {
  city: CityData;
}

export default function LocationServices({ city }: LocationServicesProps) {
  const containerVariants = motionStaggerContainer({
    staggerChildren: 0.12,
    delayChildren: 0.05,
  });
  const itemVariants = motionStaggerItem();

  return (
    <section id="offerings" className="bg-neutral-50 py-20 dark:bg-neutral-950">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mb-14 text-center"
        >
          <motion.h2
            variants={itemVariants}
            className="font-display text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl"
          >
            What we build in {city.name}
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="mx-auto mt-4 max-w-2xl text-lg text-neutral-600 dark:text-neutral-400"
          >
            Clear packages for local teams—custom sites, landings, and portals—with hosting that
            keeps us accountable.
          </motion.p>
        </motion.div>

        <motion.ul
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {city.services.map((service) => (
            <motion.li
              key={service.title}
              variants={itemVariants}
              className="rounded-2xl border border-neutral-200 bg-white p-8 dark:border-neutral-800 dark:bg-neutral-900"
            >
              <h3 className="font-display text-xl font-semibold text-neutral-900 dark:text-white">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                {service.description}
              </p>
            </motion.li>
          ))}
        </motion.ul>

        <motion.p
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-10 text-center text-sm text-neutral-500"
        >
          Full previews on{' '}
          <Link
            href="/offerings"
            className="font-semibold text-sky-700 hover:underline dark:text-sky-400"
          >
            Offerings
          </Link>
          .
        </motion.p>
      </div>
    </section>
  );
}
