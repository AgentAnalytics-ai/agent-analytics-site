import Link from 'next/link';
import type { OfferingSlug } from '@/data/offerings';
import { OFFERING_SLUGS } from '@/data/offerings';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { BrandMark } from '@/components/ui/BrandMark';
import { OfferingKitIcon } from '@/components/ui/OfferingKitIcon';
import { OFFERING_KIT } from '@/data/offeringKit';

const APPLE_LABEL: Record<OfferingSlug, string> = {
  website: 'Website',
  'landing-lab': 'Landing pages',
  'gtm-engine': 'Growth workspace',
  'client-portal': 'Client portal',
};

/** Short lines — one line on the tile, no wrap fight. */
const TILE_LINE: Record<OfferingSlug, string> = {
  website: 'Edit and publish yourself.',
  'landing-lab': 'One page, one CTA.',
  'gtm-engine': 'Site, inbox, pipeline.',
  'client-portal': 'Status, files, invoices.',
};

/** Apple-style product grid: big name, kit plate, almost no fluff. */
export function OfferingsHub() {
  return (
    <Section fit="viewport" background="white">
      <Container>
        <h1 className="sr-only">Offerings</h1>
        <div className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-2 lg:gap-6">
          {OFFERING_SLUGS.map((slug) => (
            <OfferingProductTile key={slug} slug={slug} />
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-neutral-500">
          <Link href="/#pricing" className="font-semibold text-sky-700 hover:underline">
            See 3 easy pricing options
          </Link>
        </p>
      </Container>
    </Section>
  );
}

function OfferingProductTile({ slug }: { slug: OfferingSlug }) {
  const label = APPLE_LABEL[slug];

  return (
    <Link
      href={`/offerings/${slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200/90 bg-neutral-50 transition-all duration-300 hover:border-sky-300/70 hover:bg-white hover:shadow-xl"
    >
      <div className="flex items-center gap-2.5 border-b border-neutral-200/80 bg-[#101c37] px-4 py-2.5">
        <BrandMark variant="mark" size="xs" inkPlate={false} />
        <span className="truncate text-[11px] font-bold uppercase tracking-[0.14em] text-sky-200/90">
          {label}
        </span>
      </div>

      <div className="flex flex-1 flex-col items-center px-5 pb-6 pt-6 sm:px-6">
        <OfferingKitIcon name={OFFERING_KIT[slug]} size="lg" className="mb-4 shadow-md shadow-neutral-900/10" />
        <h2 className="whitespace-nowrap font-display text-xl font-bold tracking-tight text-neutral-900">
          {label}
        </h2>
        <p className="mt-1.5 text-center text-sm leading-snug text-neutral-500">{TILE_LINE[slug]}</p>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-sky-700 group-hover:gap-1.5">
          View →
        </span>
      </div>
    </Link>
  );
}
