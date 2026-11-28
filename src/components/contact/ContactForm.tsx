'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Container } from '../ui/Container';
import { Section } from '../ui/Section';
import Button from '../ui/Button';
import { motion } from 'framer-motion';
import { enterTransition } from '@/lib/motion';
import { CheckCircle, Mail, MapPin } from 'lucide-react';
import { CALENDLY_LINKS } from '@/lib/constants';

const OFFERINGS = [
  { value: 'website', label: 'Website' },
  { value: 'landing-lab', label: 'Landing pages' },
  { value: 'gtm-engine', label: 'Growth workspace' },
  { value: 'client-portal', label: 'Client portal' },
  { value: 'hosting', label: 'Hosting' },
  { value: 'other', label: 'Not sure yet' },
] as const;

const TIMELINES = [
  { value: 'asap', label: 'ASAP' },
  { value: '1-3-months', label: '1–3 months' },
  { value: '3-6-months', label: '3–6 months' },
  { value: 'exploring', label: 'Just exploring' },
] as const;

const inputClass =
  'w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-sky-500 dark:border-neutral-600 dark:bg-neutral-800 dark:text-white';

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    message: '',
    timeline: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, source: 'contact' }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(
          (result as { error?: string }).error ||
            'Failed to send message. Please try again.',
        );
      }
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        company: '',
        phone: '',
        service: '',
        message: '',
        timeline: '',
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please try again or email us directly.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const setField = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <Section fit="viewport" background="gray" className="relative overflow-hidden">
      <Container className="relative z-10">
        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.35fr)] lg:items-center lg:gap-10">
          <motion.aside
            className="text-center lg:text-left"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={enterTransition(0)}
          >
            <p className="mb-2 font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-600 dark:text-sky-400">
              Contact
            </p>
            <h1 className="font-display text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
              Let’s talk
            </h1>
            <p className="mx-auto mt-3 max-w-sm text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400 lg:mx-0">
              Tell us what you need. We reply within 24 hours.
            </p>

            <div className="mt-6 space-y-4 text-left">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-sky-600 dark:text-sky-400" />
                <div>
                  <p className="text-xs font-semibold text-neutral-900 dark:text-white">Email</p>
                  <a
                    href="mailto:hello@agentanalyticsai.com"
                    className="text-sm text-sky-700 hover:underline dark:text-sky-400"
                  >
                    hello@agentanalyticsai.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-sky-600 dark:text-sky-400" />
                <div>
                  <p className="text-xs font-semibold text-neutral-900 dark:text-white">
                    Service area
                  </p>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    Edmond &amp; Oklahoma City metro
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-neutral-400 dark:text-neutral-500">
                    Mailing · 9905 S Pennsylvania Ave, STE A, OKC 73159
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-5 text-sm text-neutral-500">
              Prefer a call?{' '}
              <Link
                href={CALENDLY_LINKS.talkStrategy}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-sky-700 hover:underline dark:text-sky-400"
              >
                Book 30 minutes
              </Link>
            </p>
          </motion.aside>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={enterTransition(0.1)}
          >
            <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900 sm:p-6">
              {isSubmitted ? (
                <div className="py-6 text-center">
                  <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-950/40">
                    <CheckCircle className="size-6 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <h2 className="font-display text-xl font-bold text-neutral-900 dark:text-white">
                    Message sent
                  </h2>
                  <p className="mt-1.5 text-sm text-neutral-600 dark:text-neutral-400">
                    We’ll reply within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="mt-4 text-sm font-semibold text-sky-700 hover:underline dark:text-sky-400"
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  {error ? (
                    <div className="rounded-lg border border-red-200 bg-red-50 p-2.5 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/30 dark:text-red-200">
                      {error}
                    </div>
                  ) : null}

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-1 block text-xs font-medium text-neutral-700 dark:text-neutral-300">
                        Name *
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setField('name', e.target.value)}
                        className={inputClass}
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="mb-1 block text-xs font-medium text-neutral-700 dark:text-neutral-300">
                        Email *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setField('email', e.target.value)}
                        className={inputClass}
                        placeholder="you@company.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label htmlFor="company" className="mb-1 block text-xs font-medium text-neutral-700 dark:text-neutral-300">
                        Company
                      </label>
                      <input
                        id="company"
                        type="text"
                        value={formData.company}
                        onChange={(e) => setField('company', e.target.value)}
                        className={inputClass}
                        placeholder="Optional"
                      />
                    </div>
                    <div>
                      <label htmlFor="service" className="mb-1 block text-xs font-medium text-neutral-700 dark:text-neutral-300">
                        Interest
                      </label>
                      <select
                        id="service"
                        value={formData.service}
                        onChange={(e) => setField('service', e.target.value)}
                        className={inputClass}
                      >
                        <option value="">Select…</option>
                        {OFFERINGS.map((o) => (
                          <option key={o.value} value={o.value}>
                            {o.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_auto]">
                    <div>
                      <label htmlFor="message" className="mb-1 block text-xs font-medium text-neutral-700 dark:text-neutral-300">
                        What do you need? *
                      </label>
                      <textarea
                        id="message"
                        required
                        rows={3}
                        value={formData.message}
                        onChange={(e) => setField('message', e.target.value)}
                        className={`${inputClass} resize-none`}
                        placeholder="Website, landings, portal…"
                      />
                    </div>
                    <div className="sm:w-40">
                      <label htmlFor="timeline" className="mb-1 block text-xs font-medium text-neutral-700 dark:text-neutral-300">
                        Timeline
                      </label>
                      <select
                        id="timeline"
                        value={formData.timeline}
                        onChange={(e) => setField('timeline', e.target.value)}
                        className={inputClass}
                      >
                        <option value="">Select…</option>
                        {TIMELINES.map((t) => (
                          <option key={t.value} value={t.value}>
                            {t.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    variant="cta"
                    size="md"
                    withArrow
                    disabled={isSubmitting}
                    className="w-full !transform-none hover:!scale-100"
                  >
                    {isSubmitting ? 'Sending…' : 'Send message'}
                  </Button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
