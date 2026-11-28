import Link from 'next/link';
import { MapPin, ArrowLeft } from 'lucide-react';

export default function CityNotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-neutral-50 dark:bg-neutral-950">
      <div className="mx-auto max-w-lg px-6 text-center">
        <div className="mx-auto mb-6 flex size-14 items-center justify-center rounded-full bg-sky-100 dark:bg-sky-950/50">
          <MapPin className="size-7 text-sky-600 dark:text-sky-400" aria-hidden />
        </div>
        <h1 className="font-display text-3xl font-bold text-neutral-900 dark:text-white">
          Location not found
        </h1>
        <p className="mt-3 text-neutral-600 dark:text-neutral-400">
          We focus on Edmond and Oklahoma City. Those pages are live—everything else still gets a
          conversation.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/locations"
            className="inline-flex items-center rounded-2xl bg-sky-600 px-6 py-3 text-sm font-semibold text-white hover:bg-sky-700"
          >
            <ArrowLeft className="mr-2 size-4" aria-hidden />
            View locations
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center rounded-2xl border-2 border-neutral-300 px-6 py-3 text-sm font-semibold text-neutral-700 hover:bg-white dark:border-neutral-600 dark:text-neutral-200"
          >
            Contact
          </Link>
        </div>
      </div>
    </div>
  );
}
