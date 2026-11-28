import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getCityBySlug, getCitySlugs } from '@/lib/cityData';
import LocationHero from '@/components/locations/LocationHero';
import LocationServices from '@/components/locations/LocationServices';
import LocationContact from '@/components/locations/LocationContact';
import LocationTestimonials from '@/components/locations/LocationTestimonials';
import { CALENDLY_LINKS } from '@/lib/constants';

type Props = { params: Promise<{ city: string }> };

export function generateStaticParams() {
  return getCitySlugs().map((city) => ({ city }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: slug } = await params;
  const city = getCityBySlug(slug);
  if (!city) return {};

  return {
    title: city.seo.title,
    description: city.seo.description,
    keywords: city.seo.keywords,
    alternates: { canonical: `/locations/${city.slug}` },
    openGraph: {
      title: city.seo.title,
      description: city.seo.description,
      url: `https://www.agentanalyticsai.com/locations/${city.slug}`,
    },
  };
}

export default async function CityPage({ params }: Props) {
  const { city: slug } = await params;
  const city = getCityBySlug(slug);
  if (!city) notFound();

  return (
    <>
      <LocationHero city={city} />
      <LocationServices city={city} />
      {city.testimonials.length > 0 ? <LocationTestimonials city={city} /> : null}
      <LocationContact city={city} />
      <div className="bg-neutral-50 py-10 text-center dark:bg-neutral-900">
        <Link
          href={CALENDLY_LINKS.talkStrategy}
          className="inline-flex rounded-2xl bg-sky-600 px-8 py-4 text-sm font-semibold text-white shadow-lg hover:bg-sky-700"
          target="_blank"
          rel="noopener noreferrer"
        >
          Book a conversation
        </Link>
        <p className="mt-3 text-sm text-neutral-500">
          Or{' '}
          <Link href="/contact" className="font-semibold text-sky-700 hover:underline dark:text-sky-400">
            send a message
          </Link>
          .
        </p>
      </div>
    </>
  );
}
