'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Container } from '../ui/Container';
import { Section } from '../ui/Section';
import Button from '../ui/Button';
import { AmbientField } from '../ui/AmbientField';
import { BrandKitIcon } from '../ui/BrandKitIcon';
import { fadeUpReveal, fadeUpStagger } from '@/lib/motion';
import { CALENDLY_LINKS } from '@/lib/constants';
import { useCalendly } from '@/hooks/useCalendly';
import { openBuildCreditModal } from '@/lib/buildCredit';
import {
  BRAND_KIT_ADDON,
  PRICING_TIERS,
  WEBSITE_LAUNCH,
  type PricingTier,
} from '@/data/pricing';

function cardClass(tier: PricingTier) {
  // Sibling fade: hover one → others recede; active stays full strength.
  const base =
    'relative flex flex-col rounded-2xl p-5 sm:p-6 transition-[transform,box-shadow,border-color,background-color,opacity] duration-300 ease-out will-change-transform ' +
    'group-hover/pricing:opacity-[0.38] group-hover/pricing:scale-[0.985] ' +
    'hover:z-10 hover:!opacity-100 hover:!scale-100 hover:-translate-y-1';

  if (tier.accent === 'navy') {
    return `${base} border-2 border-[#101c37] bg-gradient-to-b from-slate-50 to-white shadow-lg shadow-[#101c37]/12 hover:border-[#101c37] hover:shadow-2xl hover:shadow-[#101c37]/25 dark:border-sky-500/50 dark:from-slate-950 dark:to-neutral-950 dark:hover:border-sky-400`;
  }
  if (tier.accent === 'sky') {
    return `${base} border-2 border-sky-500 bg-gradient-to-b from-sky-50 to-white shadow-lg shadow-sky-500/15 hover:border-sky-600 hover:shadow-2xl hover:shadow-sky-500/35 dark:border-sky-400 dark:from-sky-950/50 dark:to-neutral-950 dark:hover:border-sky-300`;
  }
  return `${base} border border-sky-200/80 bg-white shadow-sm shadow-sky-900/5 hover:border-sky-400 hover:bg-sky-50/40 hover:shadow-xl hover:shadow-sky-500/20 dark:border-neutral-700 dark:bg-neutral-950 dark:hover:border-sky-500/50 dark:hover:bg-neutral-900`;
}

/** Hosting-first ladder; brand-colored cards. */
export function PricingSection() {
  const { openCalendly } = useCalendly();

  return (
    <Section fit="viewport" background="white" id="pricing" className="relative overflow-hidden">
      <AmbientField mood="sky" />
      <Container className="relative z-10">
        <motion.div {...fadeUpReveal()} className="mx-auto mb-6 max-w-2xl text-center lg:mb-7">
          <p className="mb-2 font-display text-xs font-semibold uppercase tracking-[0.2em] text-sky-600 dark:text-sky-400">
            Pricing
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-3xl lg:text-4xl">
            Build + hosting
          </h2>
          <p className="mt-2.5 text-sm text-neutral-600 dark:text-neutral-400 sm:text-base">
            One-time build. Hosting from {WEBSITE_LAUNCH.hostDisplay}.
          </p>
        </motion.div>

        <div className="group/pricing mx-auto grid max-w-6xl gap-4 md:grid-cols-3 md:gap-5">
          {PRICING_TIERS.map((tier, index) => {
            const navy = tier.accent === 'navy';
            return (
              <motion.div
                key={tier.id}
                {...fadeUpStagger(index, 0.05, 0.08)}
                className={cardClass(tier)}
              >
                <p
                  className={`mb-3 text-center text-[11px] font-semibold uppercase tracking-wider ${
                    navy
                      ? 'text-[#101c37]/70 dark:text-sky-300/80'
                      : tier.popular
                        ? 'text-sky-600 dark:text-sky-400'
                        : 'text-neutral-400 dark:text-neutral-500'
                  }`}
                >
                  {tier.popular ? 'Option 2 · Popular' : `Option ${index + 1}`}
                </p>

                <h3 className="text-center font-display text-2xl font-bold text-neutral-900 dark:text-white">
                  {tier.name}
                </h3>
                <p className="mt-2 text-center text-sm leading-snug text-neutral-600 dark:text-neutral-400">
                  {tier.youGetLine}
                </p>

                <div className="mt-5 text-center">
                  <p className="font-display text-3xl font-bold tabular-nums text-neutral-900 dark:text-white">
                    {tier.hostPrice}
                  </p>
                  <p
                    className={`mt-0.5 text-xs font-semibold uppercase tracking-wider ${
                      navy
                        ? 'text-[#101c37]/65 dark:text-sky-300/70'
                        : tier.popular
                          ? 'text-sky-600 dark:text-sky-400'
                          : 'text-neutral-500 dark:text-neutral-400'
                    }`}
                  >
                    hosting
                  </p>
                  <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
                    {tier.buildPrice} one-time to build
                  </p>
                </div>

                <ul className="mt-4 flex-1 space-y-2">
                  {tier.bullets.map((line) => (
                    <li
                      key={line}
                      className="flex items-center gap-2 whitespace-nowrap text-[13px] text-neutral-700 dark:text-neutral-300"
                    >
                      <Check
                        className={`mt-0.5 size-3.5 shrink-0 ${
                          navy
                            ? 'text-[#101c37] dark:text-sky-300'
                            : 'text-sky-600 dark:text-sky-400'
                        }`}
                        strokeWidth={2.5}
                        aria-hidden
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  variant={navy ? 'primary' : tier.popular ? 'cta' : 'outline'}
                  size="md"
                  className={
                    navy
                      ? 'mt-5 w-full border-0 bg-[#101c37] text-white hover:bg-[#162447]'
                      : 'mt-5 w-full'
                  }
                  onClick={() => openCalendly(CALENDLY_LINKS[tier.calendly])}
                >
                  {tier.cta}
                </Button>
              </motion.div>
            );
          })}
        </div>

        {/* Optional brand kit — secondary to tiers, never a fourth package card */}
        <motion.div
          {...fadeUpReveal({ delay: 0.08 })}
          className="mx-auto mt-5 max-w-3xl rounded-xl border border-neutral-200 bg-neutral-50/80 px-4 py-3.5 sm:px-5"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <BrandKitIcon name="bullets" size="md" className="shrink-0 rounded-lg shadow-sm" />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-400">
                  {BRAND_KIT_ADDON.eyebrow}
                </p>
                <h3 className="font-display text-base font-bold text-neutral-900">
                  {BRAND_KIT_ADDON.name}
                </h3>
                <p className="font-display text-base font-bold tabular-nums text-neutral-900">
                  {BRAND_KIT_ADDON.priceDisplay}
                </p>
              </div>
              <p className="mt-0.5 text-[13px] text-neutral-600">
                {BRAND_KIT_ADDON.lead}{' '}
                <button
                  type="button"
                  onClick={() => openCalendly(CALENDLY_LINKS[BRAND_KIT_ADDON.calendly])}
                  className="font-semibold text-sky-700 hover:underline"
                >
                  {BRAND_KIT_ADDON.cta} →
                </button>
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          {...fadeUpReveal({ delay: 0.12 })}
          className="mx-auto mt-3 max-w-2xl rounded-xl border border-sky-200/80 bg-sky-50/70 px-4 py-3 text-center"
        >
          <p className="text-sm font-semibold text-neutral-900">
            {WEBSITE_LAUNCH.creditLabel} · {WEBSITE_LAUNCH.formCreditDisplay}{' '}
            <button
              type="button"
              onClick={() => openBuildCreditModal()}
              className="font-semibold text-sky-700 hover:underline"
            >
              Save yours →
            </button>
          </p>
        </motion.div>
      </Container>
    </Section>
  );
}
