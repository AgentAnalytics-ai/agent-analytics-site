'use client';

import Link from 'next/link';
import { Container } from '../ui/Container';
import { Logo } from '../ui/Logo';

export function Footer() {
  return (
    <footer className="bg-neutral-950 text-white">
      <Container className="py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <Logo variant="wordmark" size="footer" showLink={false} />
            <p className="mt-4 max-w-md text-neutral-400">
              Custom websites and portals for Edmond & Oklahoma City—built and hosted by a real
              person.
            </p>
            <p className="mt-3 text-sm text-neutral-500">
              Serving Edmond &amp; Oklahoma City
            </p>
            <p className="mt-1 text-xs text-neutral-600">
              Mailing · 9905 S Pennsylvania Ave, STE A, OKC 73159
            </p>
            <a
              href="mailto:hello@agentanalyticsai.com"
              className="mt-3 inline-block text-sm text-sky-400 hover:text-sky-300"
            >
              hello@agentanalyticsai.com
            </a>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold">Offerings</h3>
            <ul className="space-y-2 text-neutral-400">
              <li>
                <Link href="/offerings/website" className="hover:text-white">
                  Website
                </Link>
              </li>
              <li>
                <Link href="/offerings/landing-lab" className="hover:text-white">
                  Landing pages
                </Link>
              </li>
              <li>
                <Link href="/offerings/gtm-engine" className="hover:text-white">
                  Growth workspace
                </Link>
              </li>
              <li>
                <Link href="/offerings/client-portal" className="hover:text-white">
                  Client portal
                </Link>
              </li>
              <li>
                <Link href="/#pricing" className="hover:text-white">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold">Company</h3>
            <ul className="space-y-2 text-neutral-400">
              <li>
                <Link href="/about" className="hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link href="/locations" className="hover:text-white">
                  Locations
                </Link>
              </li>
              <li>
                <Link href="/locations/edmond" className="hover:text-white">
                  Edmond
                </Link>
              </li>
              <li>
                <Link href="/locations/oklahoma-city" className="hover:text-white">
                  Oklahoma City
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between border-t border-neutral-800 pt-8 md:flex-row">
          <p className="text-sm text-neutral-400">
            © {new Date().getFullYear()} Agent Analytics LLC. All rights reserved.
          </p>
          <div className="mt-4 flex space-x-6 md:mt-0">
            <Link href="/privacy" className="text-sm text-neutral-400 hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="text-sm text-neutral-400 hover:text-white">
              Terms
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
