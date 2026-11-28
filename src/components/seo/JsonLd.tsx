const SITE = 'https://www.agentanalyticsai.com';

export function OrganizationJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Agent Analytics',
    legalName: 'Agent Analytics LLC',
    url: SITE,
    logo: `${SITE}/images/aa-logo-full.png`,
    image: `${SITE}/images/aa-logo-full.png`,
    description:
      'Custom website builds and client portals for Edmond and Oklahoma City—built under your brand and hosted by Agent Analytics.',
    email: 'hello@agentanalyticsai.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '9905 S Pennsylvania Ave, STE A',
      addressLocality: 'Oklahoma City',
      addressRegion: 'OK',
      postalCode: '73159',
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 35.4676,
      longitude: -97.5164,
    },
    areaServed: [
      { '@type': 'City', name: 'Oklahoma City' },
      { '@type': 'City', name: 'Edmond' },
      { '@type': 'AdministrativeArea', name: 'Oklahoma' },
    ],
    sameAs: ['https://linkedin.com/company/agent-analytics'],
    makesOffer: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Custom marketing website',
          description: 'Custom website build with hosting for Oklahoma City and Edmond businesses.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Client portal',
          description: 'Signed-in portal for status, files, and client handoffs.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Campaign landing pages',
          description: 'Focused landing pages for marketing and sales campaigns.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Growth workspace',
          description: 'Marketing website plus signed-in pipeline, inbox, and deals.',
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
