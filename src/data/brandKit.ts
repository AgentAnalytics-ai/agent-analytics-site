/**
 * Agent Analytics brand-kit icons (Recraft plates).
 * Recipe: navy plate · left blue plane · center noun · right ice plane.
 */
export const BRAND_KIT_ICONS = {
  person: '/images/brand-kit/person.png',
  group: '/images/brand-kit/group.png',
  dollar: '/images/brand-kit/dollar.png',
  arrow: '/images/brand-kit/arrow.png',
  bullets: '/images/brand-kit/bullets.png',
  check: '/images/brand-kit/check.png',
  funnel: '/images/brand-kit/funnel.png',
  calendar: '/images/brand-kit/calendar.png',
  website: '/images/brand-kit/website-v2.png',
  gtm: '/images/brand-kit/gtm.png',
  agent: '/images/brand-kit/agent.png',
  api: '/images/brand-kit/api.png',
  portal: '/images/brand-kit/portal.png',
  mail: '/images/brand-kit/mail.png',
  connect: '/images/brand-kit/connect.png',
} as const;

export type BrandKitSlug = keyof typeof BRAND_KIT_ICONS;
