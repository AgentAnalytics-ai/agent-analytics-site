import { CityData } from '@/types/location';

const SHARED_SERVICES = [
  {
    title: 'Custom marketing websites',
    description:
      'Fast, credible sites your team can update—built for local search and clear leads.',
    icon: 'website',
  },
  {
    title: 'Client portals',
    description:
      'Signed-in spaces for status, files, and invoices—so clients stop chasing email.',
    icon: 'portal',
  },
  {
    title: 'Landing pages',
    description:
      'Focused pages for ads and outbound—one CTA, tracked, ready for sales.',
    icon: 'landing',
  },
] as const;

const NAP = {
  email: 'hello@agentanalyticsai.com',
  address: '9905 S Pennsylvania Ave, STE A, Oklahoma City, OK 73159',
} as const;

export const cities: CityData[] = [
  {
    id: 'oklahoma-city',
    name: 'Oklahoma City',
    slug: 'oklahoma-city',
    state: 'Oklahoma',
    coordinates: { lat: 35.4676, lng: -97.5164 },
    description:
      'Custom website builds and client portals for Oklahoma City businesses—under your brand, hosted locally.',
    heroTitle: 'Custom websites & client portals in Oklahoma City',
    heroSubtitle:
      'OKC-metro studio. Marketing websites that convert, plus branded portals clients actually use.',
    services: [...SHARED_SERVICES],
    testimonials: [],
    seo: {
      title: 'Custom Website & Client Portal Builds in Oklahoma City | Agent Analytics',
      description:
        'Custom website design and client portal development for Oklahoma City businesses. Built under your brand, hosted with monthly care from a local studio. Book a conversation.',
      keywords: [
        'custom website Oklahoma City',
        'website design OKC',
        'web design Oklahoma City',
        'client portal Oklahoma City',
        'client portal software OKC',
        'custom website build OKC',
        'business website Oklahoma City',
        'customer portal Oklahoma City',
        'Agent Analytics OKC',
      ],
    },
    contactInfo: { ...NAP },
    businessInfo: {
      companyName: 'Agent Analytics LLC',
      registeredAddress: NAP.address,
      registeredAgent: 'Northwest Registered Agent',
      locationType: 'Custom software studio',
      serviceArea: 'Oklahoma City, Edmond, and OKC metro',
    },
  },
  {
    id: 'edmond',
    name: 'Edmond',
    slug: 'edmond',
    state: 'Oklahoma',
    coordinates: { lat: 35.6528, lng: -97.4781 },
    description:
      'Custom website builds and client portals for Edmond businesses—local studio, clear pricing, hosting included.',
    heroTitle: 'Custom websites & client portals in Edmond',
    heroSubtitle:
      'Serving Edmond and North OKC. Credible marketing sites and branded client portals—built and hosted by us.',
    services: [...SHARED_SERVICES],
    testimonials: [],
    seo: {
      title: 'Custom Website & Client Portal Builds in Edmond, OK | Agent Analytics',
      description:
        'Custom website design and client portal development for Edmond, Oklahoma. Local studio for owner-led businesses—build once, host with us. Book a conversation.',
      keywords: [
        'custom website Edmond OK',
        'website design Edmond Oklahoma',
        'web design Edmond',
        'client portal Edmond',
        'client portal Edmond OK',
        'business website Edmond',
        'custom website build Edmond',
        'customer portal Edmond Oklahoma',
        'Agent Analytics Edmond',
      ],
    },
    contactInfo: { ...NAP },
    businessInfo: {
      companyName: 'Agent Analytics LLC',
      registeredAddress: NAP.address,
      registeredAgent: 'Northwest Registered Agent',
      locationType: 'Custom software studio',
      serviceArea: 'Edmond, Oklahoma City, and OKC metro',
    },
  },
];

export function getCityBySlug(slug: string): CityData | undefined {
  return cities.find((city) => city.slug === slug);
}

export function getAllCities(): CityData[] {
  return cities;
}

export function getCitySlugs(): string[] {
  return cities.map((city) => city.slug);
}
