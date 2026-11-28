'use client';

import React from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import Button from '@/components/ui/Button';
import { CALENDLY_LINKS } from '@/lib/constants';
import { useCalendly } from '@/hooks/useCalendly';
import {
  ArrowRight,
  Users,
  Target,
  Zap,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { enterTransition, fadeUpReveal, fadeUpStagger } from '@/lib/motion';

export default function AboutPage() {
  const { openCalendly } = useCalendly();

  const handleCalendlyClick = () => {
    openCalendly(CALENDLY_LINKS.startConversation);
  };

  return (
    <>
      {/* Hero — matches contact/home first-viewport language */}
      <Section
        fit="viewport"
        className="relative overflow-hidden bg-gradient-to-br from-neutral-50 via-white to-blue-50 dark:from-neutral-900 dark:via-neutral-800 dark:to-blue-900/20"
      >
        {/* Background Animations */}
        <motion.div
          className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.08),transparent_50%)] dark:bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.12),transparent_50%)]"
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ 
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <motion.div
          className="absolute top-20 left-10 w-64 h-64 bg-blue-200/20 dark:bg-blue-600/8 rounded-full blur-3xl"
          animate={{ 
            x: [0, 30, 0],
            y: [0, -20, 0],
            rotate: [0, 180, 360]
          }}
          transition={{ 
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <motion.div
          className="absolute top-40 right-10 w-24 h-24 bg-gradient-to-br from-blue-500/20 to-sky-500/20 rounded-full blur-xl"
          animate={{ 
            x: [0, -25, 0],
            y: [0, 30, 0],
            rotate: [0, -180, -360]
          }}
          transition={{ 
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
        
        <motion.div
          className="absolute bottom-32 left-1/3 w-40 h-40 bg-gradient-to-br from-sky-300/15 to-blue-500/15 rounded-full blur-2xl"
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.5, 0.2]
          }}
          transition={{ 
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4
          }}
        />

        <Container className="relative z-10">
          <div className="text-center">
            {/* Studio Positioning */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={enterTransition(0)}
              className="mb-4 font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-600 dark:text-sky-400"
            >
              Edmond &amp; OKC studio
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={enterTransition(0.06)}
              className="mb-5 font-display text-3xl font-bold leading-tight tracking-tight text-neutral-900 dark:text-white sm:text-4xl lg:text-[2.6rem]"
            >
              We build the place
              <br />
              your teams share
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={enterTransition(0.12)}
              className="mx-auto mb-8 max-w-xl text-[16px] leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-lg"
            >
              Marketing, site, sales, and books shouldn’t live in five tools. We ship one system under
              your brand—with a person accountable for the work.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={enterTransition(0.26)}
              className="flex justify-center"
            >
              <Button
                variant="primary"
                size="lg"
                className="group bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 border-0 shadow-lg hover:shadow-xl"
                onClick={handleCalendlyClick}
              >
                Start a Conversation
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* Why + founder — one left composition (photo + bio share a baseline) */}
      <Section spacing="xl" background="gray" className="relative">
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-50 via-blue-50/30 to-neutral-50" />
        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={enterTransition(0)}
            className="mx-auto max-w-3xl"
          >
            <p className="mb-3 font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-700 dark:text-sky-400">
              Edmond &amp; OKC
            </p>
            <h2 className="mb-4 max-w-xl font-display text-3xl font-bold tracking-tight text-neutral-900 dark:text-white md:text-[2.5rem] md:leading-[1.15]">
              Your name on the door.
              <br />
              <span className="text-neutral-500 dark:text-neutral-400">Our work behind it.</span>
            </h2>
            <p className="mb-8 max-w-lg text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">
              Local businesses shouldn’t rent a big-vendor stack just to look current. We build the
              site and systems under your brand—and we stay.
            </p>

            {/* Founder — larger plate, bio aligned to photo top (288px source → 144px CSS) */}
            <div className="mb-10 flex items-start gap-5 border-y border-neutral-200/90 py-6 dark:border-neutral-700/80 sm:gap-6">
              <div className="shrink-0 rounded-2xl bg-[#101c37] p-1.5 shadow-md ring-1 ring-white/10">
                <Image
                  src="/images/grant-headshot.png"
                  alt="Grant Decker, founder of Agent Analytics"
                  width={144}
                  height={144}
                  className="size-28 rounded-[0.85rem] object-cover object-top sm:size-36"
                  sizes="144px"
                  quality={92}
                  priority
                />
              </div>
              <div className="min-w-0 pt-1 sm:pt-2">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-sky-600 dark:text-sky-400">
                  Founder
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-2xl">
                  Grant Decker
                </h3>
                <p className="mt-2 max-w-sm text-[14px] leading-relaxed text-neutral-500 dark:text-neutral-400 sm:text-[15px]">
                  Builds under your brand. Hosts what ships. Edmond &amp; OKC.
                </p>
              </div>
            </div>

            <ol className="max-w-lg space-y-5">
              {[
                {
                  title: 'Fits how you run',
                  line: 'Site, pipeline, portal—shaped for owner-led teams, not enterprise org charts.',
                },
                {
                  title: 'Honest spend',
                  line: 'Use what you already pay for. One build, clear hosting—no seat fees for shelfware.',
                },
                {
                  title: 'Same person',
                  line: 'From first call through launch and hosting. Metro studio. No ticket queue.',
                },
              ].map((item, i) => (
                <li key={item.title} className="flex gap-4">
                  <span className="mt-0.5 font-display text-[11px] font-semibold tabular-nums tracking-wider text-sky-600/90 dark:text-sky-400">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-display text-[15px] font-semibold tracking-tight text-neutral-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-neutral-500 dark:text-neutral-400">
                      {item.line}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </motion.div>
        </Container>
      </Section>

      {/* What We Help With */}
      <Section spacing="xl" className="relative">
        <Container className="relative z-10">
          <motion.div {...fadeUpReveal()} className="mb-16 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 dark:text-white mb-6 tracking-tight">
              We Help You Navigate
            </h2>
            <p className="text-xl text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto">
              The complex landscape of modern business technology and transformation.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Tech Debt Resolution',
                description: "Identify, understand, and systematically resolve technical debt that's holding you back.",
                icon: Zap,
              },
              {
                title: 'Cultural Transformation',
                description: 'Help your team embrace new technologies while preserving what makes your business unique.',
                icon: Users,
              },
              {
                title: 'Strategic Alignment',
                description: 'Ensure your technology investments align with your business objectives and culture.',
                icon: Target,
              },
            ].map((service, index) => (
              <motion.div key={index} {...fadeUpStagger(index, 0, 0.12)} className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <service.icon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-3 tracking-tight">{service.title}</h3>
                <p className="text-neutral-600 dark:text-neutral-400">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
