import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { OFFERING_SLUGS, OFFERINGS, type OfferingSlug } from '@/data/offerings';
import { OfferingDashboard } from '@/components/offerings/OfferingDashboard';

export function generateStaticParams(): { slug: OfferingSlug }[] {
  return OFFERING_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (!OFFERING_SLUGS.includes(slug as OfferingSlug)) {
    return {};
  }
  const o = OFFERINGS[slug as OfferingSlug];

  const localSeo: Partial<Record<OfferingSlug, { title: string; description: string }>> = {
    website: {
      title: 'Custom Website Builds in Edmond & Oklahoma City',
      description:
        'Custom marketing website design for Edmond and OKC businesses—built under your brand, hosted locally. Fast sites your team can edit.',
    },
    'client-portal': {
      title: 'Client Portal Development in Edmond & Oklahoma City',
      description:
        'Branded client portals for Edmond and OKC businesses—status, files, and invoices in one login. Built and hosted by Agent Analytics.',
    },
  };

  const seo = localSeo[slug as OfferingSlug];
  const title = seo?.title ?? `${o.shortLabel} · Offerings`;
  const description = seo?.description ?? o.summary;

  return {
    title: `${title} | Agent Analytics`,
    description,
    alternates: { canonical: `/offerings/${slug}` },
    openGraph: {
      title: `${seo?.title ?? o.shortLabel} · Agent Analytics`,
      description: seo?.description ?? o.prospectLine,
      url: `https://www.agentanalyticsai.com/offerings/${slug}`,
      siteName: 'Agent Analytics',
    },
  };
}

export default async function OfferingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!OFFERING_SLUGS.includes(slug as OfferingSlug)) {
    notFound();
  }
  const offering = OFFERINGS[slug as OfferingSlug];
  return <OfferingDashboard offering={offering} />;
}
