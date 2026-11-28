'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { MOTION_EASE } from '@/lib/motion';
import { HeroInteractivePanel } from './HeroInteractivePanel';
import { Container } from '../ui/Container';
import Button from '../ui/Button';
import { CALENDLY_LINKS } from '@/lib/constants';
import { useCalendly } from '@/hooks/useCalendly';

/** Export from Nano Banana (or similar) as WebP; enable with NEXT_PUBLIC_SHOW_HERO_AMBIENT=true */
const HERO_AMBIENT_SRC = '/images/hero/ambient.webp';
const showHeroAmbient = process.env.NEXT_PUBLIC_SHOW_HERO_AMBIENT === 'true';

/**
 * Expert hero: three stacked beats, one supporting line, CTAs, product panel.
 * No checklist noise in the first viewport—proof sits in the right panel.
 */
export default function Hero({
  beats = ['We build it.', 'We keep it live.', 'Your brand stays yours.'],
  subtitle,
  primaryCTA,
  secondaryCTA,
  eyebrow = 'Edmond & Oklahoma City',
}: {
  beats?: readonly [string, string, string] | readonly string[];
  subtitle: string;
  primaryCTA: string;
  secondaryCTA: string;
  eyebrow?: string;
}) {
  const { openCalendly } = useCalendly();
  const reduceMotion = useReducedMotion();

  const handleCalendlyClick = () => {
    openCalendly(CALENDLY_LINKS.talkStrategy);
  };

  const orbTransition = reduceMotion
    ? { duration: 0 }
    : { duration: 12, repeat: Infinity, ease: MOTION_EASE };
  const driftTransition = reduceMotion
    ? { duration: 0 }
    : { duration: 16, repeat: Infinity, ease: MOTION_EASE };

  return (
    <section className="aa-viewport-panel relative flex items-center overflow-x-hidden bg-[#fbfcfe] pt-6 lg:pt-2">
      {/* Atmosphere — soft, not busy */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 12% 40%, rgba(186,230,253,0.35) 0%, transparent 55%), radial-gradient(ellipse 70% 50% at 88% 30%, rgba(224,242,254,0.45) 0%, transparent 50%), linear-gradient(180deg, #f8fafc 0%, #fbfcfe 45%, #f1f5f9 100%)',
        }}
        aria-hidden
      />

      {showHeroAmbient ? (
        <div className="pointer-events-none absolute inset-0 z-0 opacity-30" aria-hidden>
          <Image src={HERO_AMBIENT_SRC} alt="" fill priority sizes="100vw" className="object-cover" />
        </div>
      ) : null}

      <motion.div className="pointer-events-none absolute inset-0 z-0" initial={false} animate={{ opacity: 1 }}>
        <motion.div
          className="absolute left-[8%] top-[28%] h-56 w-56 rounded-full bg-sky-200/25 blur-3xl"
          animate={reduceMotion ? { opacity: 0.35 } : { opacity: [0.22, 0.38, 0.22] }}
          transition={orbTransition}
        />
        <motion.div
          className="absolute right-[10%] top-[18%] h-64 w-64 rounded-full bg-blue-100/40 blur-3xl"
          animate={reduceMotion ? { x: 0 } : { x: [0, -10, 0], y: [0, 8, 0] }}
          transition={driftTransition}
        />
      </motion.div>

      {/* Whisper grid — barely there */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.28] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(15,23,42,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.04) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
        aria-hidden
      />

      <Container className="relative z-10 max-w-7xl">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-x-16">
          <div className="mx-auto w-full max-w-xl text-center lg:mx-0 lg:max-w-[30rem] lg:text-left">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: MOTION_EASE }}
              className="font-display mb-6 text-[11px] font-semibold uppercase tracking-[0.24em] text-sky-600"
            >
              {eyebrow}
            </motion.p>

            <h1 className="font-display">
              <span className="sr-only">{beats.join(' ')}</span>
              <span aria-hidden className="flex flex-col items-center gap-1.5 lg:items-stretch lg:gap-2">
                {beats.map((beat, i) => {
                  const isClose = i === beats.length - 1;
                  return (
                    <motion.span
                      key={beat}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.48,
                        delay: reduceMotion ? 0 : 0.06 + i * 0.09,
                        ease: MOTION_EASE,
                      }}
                      className={
                        isClose
                          ? 'relative block w-full text-balance text-center text-[1.85rem] font-bold leading-[1.1] tracking-[-0.04em] text-[#101c37] sm:text-[2.35rem] lg:text-left lg:text-[2.5rem] xl:text-[2.75rem]'
                          : 'block w-full text-balance text-center text-[1.85rem] font-bold leading-[1.1] tracking-[-0.04em] text-neutral-900 sm:text-[2.35rem] lg:text-left lg:text-[2.5rem] xl:text-[2.75rem]'
                      }
                    >
                      {beat}
                      {isClose ? (
                        <span
                          className="mx-auto mt-4 block h-px w-12 bg-sky-400/80 lg:mx-0"
                          aria-hidden
                        />
                      ) : null}
                    </motion.span>
                  );
                })}
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: reduceMotion ? 0 : 0.36, ease: MOTION_EASE }}
              className="mx-auto mt-6 max-w-sm text-[15px] leading-[1.65] text-neutral-500 lg:mx-0 lg:max-w-[26rem]"
            >
              {subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: reduceMotion ? 0 : 0.44, ease: MOTION_EASE }}
              className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-nowrap sm:items-center sm:justify-center lg:justify-start"
            >
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} className="shrink-0">
                <Button
                  variant="cta"
                  size="md"
                  withArrow
                  onClick={handleCalendlyClick}
                  className="w-full whitespace-nowrap bg-[#101c37] px-7 py-3.5 text-[15px] font-semibold text-white shadow-lg shadow-[#101c37]/20 transition-colors hover:scale-100 hover:bg-[#162447] hover:shadow-xl sm:w-auto"
                >
                  {primaryCTA}
                </Button>
              </motion.div>
              {secondaryCTA ? (
                <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }} className="shrink-0">
                  <Link
                    href="#what-we-build"
                    className="inline-flex h-[3.25rem] w-full items-center justify-center whitespace-nowrap rounded-2xl px-5 text-[15px] font-semibold text-neutral-600 transition-colors hover:text-[#101c37] focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 sm:w-auto"
                  >
                    {secondaryCTA}
                    <span className="ml-1.5 text-sky-500" aria-hidden>
                      →
                    </span>
                  </Link>
                </motion.div>
              ) : null}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: reduceMotion ? 0 : 0.2, ease: MOTION_EASE }}
            className="relative mx-auto w-full min-w-0 max-w-xl lg:mx-0 lg:max-w-none"
          >
            <div className="relative min-w-0 [filter:drop-shadow(0_28px_48px_rgba(16,28,55,0.14))]">
              <HeroInteractivePanel />
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
