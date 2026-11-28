/**
 * Hosting-first. Welcome credit is separate from hosting — never match the two numbers.
 * Say the credit amount once in UI; don't stack it on every line.
 */
export interface PricingTier {
  id: string;
  name: string;
  youGetLine: string;
  buildPrice: string;
  hostPrice: string;
  bullets: string[];
  cta: string;
  popular?: boolean;
  /** Visual treatment on pricing cards */
  accent: 'mist' | 'sky' | 'navy';
  calendly: 'talkStrategy' | 'startConversation' | 'bookSession';
}

export const WEBSITE_LAUNCH = {
  buildPrice: 1950,
  buildDisplay: '$1,950',
  hostMonthly: 130,
  hostDisplay: '$130/mo',
  /** Store credit toward a scoped build — not cash, not a debt. */
  formCredit: 250,
  formCreditDisplay: '$250',
  afterCreditDisplay: '$1,700',
  creditLabel: 'Store credit',
  /** One-line legal clarity — keep short. */
  creditDisclaimer: 'Applied at checkout on your build. Not cash value.',
} as const;

/**
 * Optional brand kit — never required for a build.
 * Quiet add-on: one price, clear deliverables, no pressure language.
 */
export const BRAND_KIT_ADDON = {
  id: 'brand-kit',
  name: 'Brand design kit',
  price: 500,
  priceDisplay: '$500',
  priceNote: 'one-time add-on',
  eyebrow: 'Optional',
  lead: 'Not required—add it if you want a clean kit with the build.',
  bullets: [
    'Create logo — primary mark refined for web & portal',
    'Create kit — lockups, colors, and usage that match your brand',
    'Site & portal graphics — plates ready for the surfaces we ship',
  ],
  cta: 'Ask about the kit',
  calendly: 'talkStrategy' as const,
} as const;

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'launch',
    name: 'Launch',
    youGetLine: 'A custom marketing site, built for your brand.',
    buildPrice: WEBSITE_LAUNCH.buildDisplay,
    hostPrice: WEBSITE_LAUNCH.hostDisplay,
    bullets: [
      'Custom website, desktop & mobile',
      'Contact & demo forms',
      'SEO foundation',
      'Hosting & SSL',
    ],
    cta: 'Start with Launch',
    accent: 'mist',
    calendly: 'startConversation',
  },
  {
    id: 'grow',
    name: 'Grow',
    youGetLine: 'Custom site plus campaign pages that feed sales.',
    buildPrice: '$2,950',
    hostPrice: '$165/mo',
    bullets: [
      'Everything in Launch',
      'Custom campaign pages',
      'CRM or inbox routing',
      'Hosting included',
    ],
    cta: 'Choose Grow',
    popular: true,
    accent: 'sky',
    calendly: 'talkStrategy',
  },
  {
    id: 'one-place',
    name: 'One Place',
    youGetLine: 'Site plus a scoped portal or workspace—still your brand.',
    buildPrice: '$3,950',
    hostPrice: '$220/mo',
    bullets: [
      'Custom site foundation',
      'Scoped workspace or portal',
      'Tool integrations',
      'Hosting included',
    ],
    cta: 'Talk One Place',
    accent: 'navy',
    calendly: 'talkStrategy',
  },
];
