'use client';

import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import Button from '../ui/Button';
import { AmbientField } from '../ui/AmbientField';
import { WEBSITE_LAUNCH } from '@/data/pricing';
import {
  BUILD_CREDIT_OPEN_EVENT,
  hasCompletedBuildCreditOffer,
  setBuildCreditStatus,
} from '@/lib/buildCredit';

/** One-time welcome credit — amount once, almost no copy. */
export function BuildCreditModal() {
  const titleId = useId();
  const descId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    setMounted(true);
  }, []);

  const close = useCallback((markDismissed: boolean) => {
    setOpen(false);
    setStatus('idle');
    if (markDismissed && !hasCompletedBuildCreditOffer()) {
      setBuildCreditStatus('dismissed');
    }
  }, []);

  const tryOpen = useCallback(() => {
    if (hasCompletedBuildCreditOffer()) return;
    setOpen(true);
  }, []);

  useEffect(() => {
    const onOpen = () => tryOpen();
    window.addEventListener(BUILD_CREDIT_OPEN_EVENT, onOpen);
    return () => window.removeEventListener(BUILD_CREDIT_OPEN_EVENT, onOpen);
  }, [tryOpen]);

  useEffect(() => {
    if (hasCompletedBuildCreditOffer()) return;

    const pricing = document.getElementById('pricing');
    if (!pricing) return;

    let shown = false;
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.some((e) => e.isIntersecting && e.intersectionRatio >= 0.35);
        if (!hit || shown || hasCompletedBuildCreditOffer()) return;
        shown = true;
        window.setTimeout(() => tryOpen(), 900);
        observer.disconnect();
      },
      { threshold: [0.35] }
    );

    observer.observe(pricing);
    return () => observer.disconnect();
  }, [tryOpen]);

  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close(true);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const t = window.setTimeout(() => {
      panelRef.current?.querySelector<HTMLInputElement>('input[name="name"]')?.focus();
    }, 50);

    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
      window.clearTimeout(t);
    };
  }, [open, close]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus('idle');

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'build-credit',
          name: data.get('name'),
          email: data.get('email'),
          company: data.get('company') || '',
          message: `${WEBSITE_LAUNCH.creditLabel} (${WEBSITE_LAUNCH.formCreditDisplay})`,
        }),
      });

      if (!response.ok) {
        setStatus('error');
        return;
      }

      setBuildCreditStatus('claimed');
      setStatus('success');
      form.reset();
      window.setTimeout(() => close(false), 1400);
    } catch {
      setStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!mounted || !open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center p-4 sm:items-center"
      role="presentation"
    >
      <button
        type="button"
        aria-label="Close"
        className="absolute inset-0 bg-[#101c37]/50 backdrop-blur-[3px]"
        onClick={() => close(true)}
      />
      <AmbientField mood="overlay" className="z-[1]" />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        className="relative z-10 w-full max-w-sm overflow-hidden rounded-2xl border border-white/70 bg-white/95 shadow-2xl shadow-[#101c37]/35 ring-1 ring-sky-200/40 backdrop-blur-md dark:border-neutral-700 dark:bg-neutral-950/95 dark:ring-sky-500/15"
      >
        <div className="flex items-start justify-between gap-3 px-5 pt-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-600 dark:text-sky-400">
              {WEBSITE_LAUNCH.creditLabel}
            </p>
            <h2
              id={titleId}
              className="mt-1 font-display text-3xl font-bold tracking-tight text-neutral-900 dark:text-white"
            >
              {WEBSITE_LAUNCH.formCreditDisplay}
            </h2>
            <p
              id={descId}
              className="mt-2 max-w-[16rem] text-[12px] leading-snug text-neutral-500 dark:text-neutral-400"
            >
              {WEBSITE_LAUNCH.creditDisclaimer}
            </p>
          </div>
          <button
            type="button"
            onClick={() => close(true)}
            className="rounded-lg p-1.5 text-neutral-400 transition hover:bg-neutral-100 hover:text-neutral-800 dark:hover:bg-neutral-900 dark:hover:text-white"
            aria-label="Dismiss"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="px-5 pb-5 pt-4">
          {status === 'success' ? (
            <p className="rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200">
              Noted for checkout. We&apos;ll be in touch.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-2.5">
              <input
                type="text"
                name="name"
                required
                autoComplete="name"
                placeholder="Name"
                className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-900 outline-none transition focus:border-sky-400 focus:bg-white focus:ring-2 focus:ring-sky-500/25 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
              />
              <input
                type="email"
                name="email"
                required
                autoComplete="email"
                placeholder="Email"
                className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-900 outline-none transition focus:border-sky-400 focus:bg-white focus:ring-2 focus:ring-sky-500/25 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
              />
              <input
                type="text"
                name="company"
                autoComplete="organization"
                placeholder="Company"
                className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-900 outline-none transition focus:border-sky-400 focus:bg-white focus:ring-2 focus:ring-sky-500/25 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
              />

              {status === 'error' && (
                <p className="text-sm text-red-600 dark:text-red-400">Couldn&apos;t send — try again.</p>
              )}

              <Button
                type="submit"
                variant="cta"
                size="md"
                className="mt-1 w-full !transform-none hover:!scale-100"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Saving…' : 'Save store credit'}
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
