import type { Metadata } from 'next';
import Link from 'next/link';
import { MapPin } from 'lucide-react';
import { getAllCities } from '@/lib/cityData';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';

export const metadata: Metadata = {
  title: 'Locations — Custom Websites & Client Portals in OKC & Edmond',
  description:
    'Agent Analytics builds custom websites and client portals for Oklahoma City and Edmond businesses—local studio, clear builds, hosting included.',
  alternates: { canonical: '/locations' },
};

export default function LocationsPage() {
  const cities = getAllCities();

  return (
    <Section fit="viewport" background="white">
      <Container>
        <p className="mb-3 font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-600 dark:text-sky-400">
          Locations
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl lg:text-[2.6rem]">
          Built for Edmond &amp; Oklahoma City
        </h1>
        <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-lg">
          Metro studio. Custom website builds and client portals.
        </p>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2">
          {cities.map((city) => (
            <li key={city.slug}>
              <Link
                href={`/locations/${city.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-neutral-200 bg-neutral-50 p-6 transition hover:border-sky-300 hover:bg-white hover:shadow-lg dark:border-neutral-800 dark:bg-neutral-950 dark:hover:border-sky-700"
              >
                <span className="inline-flex items-center gap-2 text-sky-600 dark:text-sky-400">
                  <MapPin className="size-4" aria-hidden />
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    {city.state}
                  </span>
                </span>
                <h2 className="mt-3 font-display text-2xl font-bold text-neutral-900 dark:text-white">
                  {city.name}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {city.description}
                </p>
                <span className="mt-5 text-sm font-semibold text-sky-700 group-hover:underline dark:text-sky-400">
                  View {city.name} →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
