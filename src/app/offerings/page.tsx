import type { Metadata } from 'next';
import { OfferingsHub } from '@/components/offerings/OfferingsHub';

export const metadata: Metadata = {
  title: 'Offerings — Custom Websites & Client Portals',
  description:
    'Custom website builds and client portals for Edmond and Oklahoma City—plus landing pages and growth workspace. Built and hosted by Agent Analytics.',
  alternates: { canonical: '/offerings' },
  openGraph: {
    title: 'Custom Websites & Client Portals · Agent Analytics',
    description:
      'Website builds and client portals for OKC metro businesses—clear packages, local studio.',
    url: 'https://www.agentanalyticsai.com/offerings',
    siteName: 'Agent Analytics',
  },
};

export default function OfferingsPage() {
  return <OfferingsHub />;
}
