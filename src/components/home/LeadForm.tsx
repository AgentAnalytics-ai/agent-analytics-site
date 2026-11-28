'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { fadeUpReveal } from '@/lib/motion';
import { Container } from '../ui/Container';
import { Section } from '../ui/Section';
import Button from '../ui/Button';
import { AmbientField } from '../ui/AmbientField';
import { WEBSITE_LAUNCH } from '@/data/pricing';

/** Professional inquire form — no build-credit offer mixed in. */
export function LeadForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    const formData = new FormData(e.currentTarget);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'lead',
          name: formData.get('name'),
          email: formData.get('email'),
          message: formData.get('message'),
          company: '',
          phone: '',
          service: '',
          timeline: '',
          budget: '',
        }),
      });

      if (response.ok) {
        setSubmitStatus('success');
        e.currentTarget.reset();
      } else {
        setSubmitStatus('error');
      }
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Section fit="viewport" background="gray" id="lead" className="relative overflow-hidden">
      <AmbientField mood="ink" />
      <Container className="relative z-10">
        <motion.div {...fadeUpReveal()} className="mx-auto max-w-2xl text-center">
          <h2 className="mb-2 font-display text-2xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-3xl">
            Tell us what you need
          </h2>
          <p className="mb-5 text-sm text-neutral-600 dark:text-neutral-400 sm:text-base">
            We reply within 24 hours.
          </p>

          {submitStatus === 'success' && (
            <div className="mb-6 rounded-lg border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-800 dark:bg-emerald-900/20">
              <p className="text-emerald-800 dark:text-emerald-200">
                Thanks! We&apos;ll get back to you within 24 hours.
              </p>
            </div>
          )}

          {submitStatus === 'error' && (
            <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 dark:border-red-800 dark:bg-red-900/20">
              <p className="text-red-800 dark:text-red-200">
                Something went wrong. Please try again or contact us directly.
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <textarea
                name="message"
                placeholder="What changes often—product, audience, pricing—and where does it fall out of sync?"
                className="w-full resize-none rounded-lg border border-neutral-300 bg-white p-4 text-neutral-900 transition-all duration-300 focus:border-transparent focus:ring-2 focus:ring-sky-500 dark:border-neutral-600 dark:bg-neutral-800 dark:text-white"
                rows={4}
                required
              />
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <input
                type="text"
                name="name"
                placeholder="Your name"
                className="rounded-lg border border-neutral-300 bg-white p-4 text-neutral-900 transition-all duration-300 focus:border-transparent focus:ring-2 focus:ring-sky-500 dark:border-neutral-600 dark:bg-neutral-800 dark:text-white"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your email"
                className="rounded-lg border border-neutral-300 bg-white p-4 text-neutral-900 transition-all duration-300 focus:border-transparent focus:ring-2 focus:ring-sky-500 dark:border-neutral-600 dark:bg-neutral-800 dark:text-white"
                required
              />
            </div>

            <Button type="submit" variant="cta" size="lg" withArrow disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Send message'}
            </Button>
          </form>

          <p className="mt-4 text-sm text-neutral-500 dark:text-neutral-400">
            Custom builds. Hosting from {WEBSITE_LAUNCH.hostDisplay}.
          </p>
        </motion.div>
      </Container>
    </Section>
  );
}
