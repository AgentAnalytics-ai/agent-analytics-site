import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import type { Offering } from '@/data/offerings';
import { MockDashboardPanel } from '@/components/offerings/MockDashboardPanel';
import { CALENDLY_LINKS } from '@/lib/constants';
import { BRAND_KIT_ADDON } from '@/data/pricing';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';

/**
 * Offering detail — product stage first (full-width, white-labeled),
 * then copy. Experts show the build under the client brand, not the agency.
 */
export function OfferingDashboard({ offering }: { offering: Offering }) {
  const calUrl = CALENDLY_LINKS[offering.calendly];

  return (
    <>
      {/* First viewport: title + live preview as one composition */}
      <Section
        fit="viewport"
        background="gray"
        className="relative overflow-hidden"
      >
        <Container>
          <Link
            href="/offerings"
            className="inline-flex items-center gap-2 text-sm font-medium text-sky-600 hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            All offerings
          </Link>

          <div className="mt-4 grid items-center gap-6 lg:mt-5 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-10">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-sky-700">
                {offering.eyebrow}
              </p>
              <h1 className="mt-2 max-w-xl font-display text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl lg:text-[2.6rem]">
                {offering.title}
              </h1>
              <p className="mt-3 max-w-lg text-base text-neutral-600">{offering.summary}</p>
              <p className="mt-3 max-w-lg text-sm text-neutral-500">
                {offering.tierNote}{' '}
                <Link
                  href="/client-offerings-2026.html"
                  className="inline-flex items-center gap-1 font-medium text-sky-600 hover:underline"
                >
                  One-page overview
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </p>
            </div>

            <div className="min-w-0">
              <p className="mb-2 text-center text-[10px] font-semibold uppercase tracking-[0.18em] text-sky-600 lg:text-left">
                Sample preview
              </p>
              <MockDashboardPanel offering={offering} density="stage" />
              <p className="mt-2 text-center text-[11px] text-neutral-500 lg:text-left">
                Built under your name. At ship, it wears your brand.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section fit="viewport" background="white">
        <Container>
          <div className="mx-auto mb-6 grid max-w-5xl gap-3 sm:grid-cols-2 lg:mb-8 lg:grid-cols-4">
            {offering.kpis.map((k) => (
              <Card key={k.label} padding="md" variant="elevated" className="!p-4">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
                  {k.label}
                </p>
                <p className="mt-1.5 text-lg font-semibold text-neutral-900">{k.value}</p>
              </Card>
            ))}
          </div>

          <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-2 lg:gap-10">
            <div>
              <h2 className="mb-4 font-display text-xl font-bold text-neutral-900">What you get</h2>
              <ol className="mb-6 space-y-2.5">
                {offering.youGet.map((line, i) => (
                  <li key={line} className="flex gap-3">
                    <span
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 text-[11px] font-bold text-white shadow-sm ring-2 ring-sky-100"
                      aria-hidden
                    >
                      {i + 1}
                    </span>
                    <span className="pt-0.5 text-[14px] leading-snug text-neutral-800">{line}</span>
                  </li>
                ))}
              </ol>
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-neutral-500">
                Included when we ship this
              </h3>
              <ul className="space-y-2">
                {offering.included.map((line) => (
                  <li key={line} className="flex gap-2.5 text-sm text-neutral-600">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" aria-hidden />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-center gap-4">
              <div className="rounded-2xl border border-sky-200/80 bg-sky-50/60 p-5">
                <p className="font-display text-lg font-semibold text-neutral-900">
                  Ready to scope this?
                </p>
                <p className="mt-1.5 text-sm text-neutral-600">
                  We build it under your brand. Book a short conversation or send a note first.
                </p>
                <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                  <a
                    href={calUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 px-5 py-3 text-center text-sm font-semibold text-white shadow-lg transition-all hover:from-sky-600 hover:to-blue-700"
                  >
                    Book a conversation
                    <ArrowUpRight className="ml-2 h-4 w-4" aria-hidden />
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-2xl border-2 border-neutral-300 px-5 py-3 text-center text-sm font-semibold text-neutral-900 transition-colors hover:bg-neutral-50"
                  >
                    Message first
                  </Link>
                </div>
                <p className="mt-4 border-t border-sky-200/60 pt-3 text-[12px] leading-relaxed text-neutral-500">
                  {BRAND_KIT_ADDON.eyebrow}: {BRAND_KIT_ADDON.name} ({BRAND_KIT_ADDON.priceDisplay})—logo,
                  kit, and site/portal graphics if you want them. Not required.{' '}
                  <Link href="/#pricing" className="font-semibold text-sky-700 hover:underline">
                    See pricing
                  </Link>
                </p>
              </div>

              <div>
                <h2 className="mb-3 font-display text-lg font-bold text-neutral-900">How we deliver</h2>
                <div
                  className={
                    offering.stack.length === 3
                      ? 'grid gap-2.5 sm:grid-cols-3'
                      : 'grid gap-2.5 sm:grid-cols-2'
                  }
                >
                  {offering.stack.map((item) => (
                    <Card
                      key={item.name}
                      variant="outlined"
                      padding="md"
                      className="!h-full !border-neutral-200 !p-3.5"
                    >
                      <p className="text-sm font-bold text-neutral-900">{item.name}</p>
                      <p className="mt-1 text-[13px] leading-snug text-neutral-600">{item.role}</p>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
