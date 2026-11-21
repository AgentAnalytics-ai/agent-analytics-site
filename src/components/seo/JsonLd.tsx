export function OrganizationJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Agent Analytics',
    url: 'https://agentanalytics.com',
    logo: 'https://agentanalytics.com/images/aa-logo-full.png',
    image: 'https://agentanalytics.com/images/aa-logo-full.png',
    description:
      'We help leaders solve hard problems using AI, product thinking, and real strategy.',
    areaServed: {
      '@type': 'Country',
      name: 'United States',
    },
    sameAs: ['https://linkedin.com/company/agent-analytics'],
    makesOffer: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'AI-powered software and strategy',
          description:
            'Modern software where AI does the work—websites, GTM systems, landing systems, and client portals.',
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
