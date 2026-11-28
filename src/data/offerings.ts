import { CALENDLY_LINKS } from '@/lib/constants';

/** Display order on home + `/offerings`—marketing + campaign landings read side‑by‑side first. */
export const OFFERING_SLUGS = [
  'website',
  'landing-lab',
  'gtm-engine',
  'client-portal',
] as const;

export type OfferingSlug = (typeof OFFERING_SLUGS)[number];

export type CalendlyKey = keyof typeof CALENDLY_LINKS;

export interface OfferingKpi {
  label: string;
  value: string;
  hint?: string;
}

export interface OfferingStackItem {
  name: string;
  role: string;
}

export interface ProspectLine {
  left: string;
  right: string;
  tone?: 'positive' | 'neutral' | 'accent';
}

export interface AgentActivity {
  agent: string;
  action: string;
  time: string;
}

/** Faux app chrome inside the illustration—unique copy per offering */
export interface OfferingDashboardChrome {
  workspaceTitle: string;
  flavorLine: string;
  sessionLine: string;
  actionLeft: string;
  actionRight: string;
}

export interface Offering {
  slug: OfferingSlug;
  title: string;
  shortLabel: string;
  /** Shown on mock—what kind of surface this is (site vs portal vs landing vs app). */
  surfaceCue: string;
  /** Nav flyout + overview—one short line. */
  heroActionLine: string;
  eyebrow: string;
  tierNote: string;
  /** Primary on-page narrative (keep tight—OG/social uses `prospectLine`) */
  summary: string;
  prospectLine: string;
  kpis: OfferingKpi[];
  stack: OfferingStackItem[];
  youGet: string[];
  included: string[];
  prospectFeed: { title: string; lines: ProspectLine[] };
  agentFeed?: { title: string; activities: AgentActivity[] };
  dashboardChrome: OfferingDashboardChrome;
  calendly: CalendlyKey;
}

export const OFFERINGS: Record<OfferingSlug, Offering> = {
  website: {
    slug: 'website',
    shortLabel: 'Website',
    title: 'Marketing website',
    surfaceCue: 'Public website',
    heroActionLine: 'Public site your team edits and publishes.',
    eyebrow: 'Marketing website',
    tierNote: 'From $1,950 to build + $130/mo hosting.',
    summary:
      'Custom website builds for Edmond & OKC—fast, credible, under your brand. Marketing owns edits; we host after launch.',
    prospectLine: 'Clear site, fast load, forms that reach you—edits without an eng ticket.',
    kpis: [
      { label: 'Load', value: 'Fast' },
      { label: 'Publish', value: 'You approve' },
      { label: 'Edits', value: 'Your team' },
      { label: 'Forms', value: 'To your inbox' },
    ],
    stack: [
      { name: 'Structure', role: 'Clear pages for people and search.' },
      { name: 'Blocks', role: 'Consistent sections and forms.' },
      { name: 'Releases', role: 'No surprise go-lives.' },
      { name: 'Support', role: 'Optional drafting—you approve what ships.' },
    ],
    youGet: [
      'A polished public site that looks like you—not a template.',
      'One look on phone, tablet, and desktop.',
      'Draft, approve, publish—without waiting on engineering.',
      'Contact forms into the inbox or CRM you already use.',
    ],
    included: [
      'Speed work on what you prioritize',
      'Basic search visibility + link previews',
      'Lead forms with light spam blocking',
      'Walkthrough so your team owns day-to-day edits',
    ],
    prospectFeed: {
      title: 'On your live site',
      lines: [
        { left: 'Homepage', right: 'First screen tells a clear story.', tone: 'neutral' },
        { left: 'Blog', right: 'Publish from your portal—no dev queue.', tone: 'accent' },
        { left: 'Refresh', right: 'Swap copy and CTAs; preview before go-live.', tone: 'positive' },
      ],
    },
    agentFeed: {
      title: 'Optional drafting',
      activities: [
        { agent: 'Draft', action: 'Headline ideas from your notes', time: '2m' },
        { agent: 'Review', action: 'Flag blank titles or snippets', time: '1m' },
      ],
    },
    dashboardChrome: {
      workspaceTitle: 'Site overview',
      flavorLine: 'Homepage and blog—updated from your portal.',
      sessionLine: 'Public visit · not signed in',
      actionLeft: 'Browse',
      actionRight: 'Contact',
    },
    calendly: 'talkStrategy',
  },

  'gtm-engine': {
    slug: 'gtm-engine',
    shortLabel: 'Growth workspace',
    title: 'Growth workspace',
    surfaceCue: 'Site + workspace',
    heroActionLine: 'Site, inbox, and pipeline in one place.',
    eyebrow: 'Site + pipeline',
    tierNote: 'Site plus signed-in tools—pipeline, mail, roles. Built in phases.',
    summary:
      'Your marketing website plus a signed-in workspace: leads, email, and deals in one layer—not five tabs.',
    prospectLine: 'One system for site, inbox, and pipeline—with clear owners and stages.',
    kpis: [
      { label: 'Includes', value: 'Site + workspace' },
      { label: 'Record', value: 'One customer' },
      { label: 'Email', value: 'Tied to deals' },
      { label: 'Access', value: 'By role' },
    ],
    stack: [
      { name: 'One layer', role: 'Marketing and ops share a home base.' },
      { name: 'Automation', role: 'Follow-ups on policy, behind approvals.' },
      { name: 'Ops UI', role: 'Tables teams actually use.' },
    ],
    youGet: [
      'Marketing website plus a signed-in workspace for marketing and ops.',
      'Content that ships through approve-before-publish.',
      'Leads in one view—stage, owner, source.',
      'Email beside those records: receipts, nurture, launches.',
    ],
    included: [
      'Roles for team vs leadership',
      'CRM or sheet connections scoped up front',
      'A trail when something stalls',
      'Publish and rollback notes',
    ],
    prospectFeed: {
      title: 'Inside the workspace',
      lines: [
        { left: 'Content', right: 'What went live—visible in one place.', tone: 'accent' },
        { left: 'Leads', right: 'Who contacted you, why, next step.', tone: 'positive' },
        { left: 'Email', right: 'Follow-ups beside the same records.', tone: 'neutral' },
      ],
    },
    agentFeed: {
      title: 'Follow-up drafts',
      activities: [
        { agent: 'Tag', action: 'Suggest inbound labels', time: 'live' },
        { agent: 'Draft', action: 'Nurture first pass—you edit before send', time: 'queue' },
      ],
    },
    dashboardChrome: {
      workspaceTitle: 'Growth workspace',
      flavorLine: 'Pipeline and outbound in the same place.',
      sessionLine: 'Signed in · sample account',
      actionLeft: 'Inbox',
      actionRight: 'Records',
    },
    calendly: 'talkStrategy',
  },

  'landing-lab': {
    slug: 'landing-lab',
    shortLabel: 'Landing pages',
    title: 'Campaign landing pages',
    surfaceCue: 'Campaign landing',
    heroActionLine: 'One page, one CTA, clear results.',
    eyebrow: 'Campaign landings',
    tierNote: 'Focused landing pages with measurement—repeatable, not one-offs.',
    summary:
      'Landing pages built to convert: one story, one CTA, measurement baked in. Same scaffold for the next push.',
    prospectLine: 'Credible landing pages on a short clock—preview, approve, measure.',
    kpis: [
      { label: 'Timeline', value: 'Days, not months' },
      { label: 'Tracking', value: 'Named events' },
      { label: 'Next campaign', value: 'Reuse the build' },
      { label: 'Preview', value: 'Private link' },
    ],
    stack: [
      { name: 'Variants', role: 'New routes without breaking the system.' },
      { name: 'Blocks', role: 'Swap hero and proof quickly.' },
      { name: 'Previews', role: 'Stakeholders approve one URL.' },
    ],
    youGet: [
      'Landings cloned per brief—same backbone, new story.',
      'Private preview links founders and legal can trust.',
      'Measurement hooks from day one.',
      'A playbook you reuse on the next campaign.',
    ],
    included: [
      'Performance guardrails per template',
      'Consistent UX across variants',
      'Slots for calendars or demos',
      'Launch checklist for the next push',
    ],
    prospectFeed: {
      title: 'Ready to sponsor',
      lines: [
        { left: 'Window', right: 'A launch date you can call.', tone: 'positive' },
        { left: 'Trust', right: 'On-brand—not a stray template.', tone: 'neutral' },
        { left: 'Next step', right: 'One obvious primary CTA.', tone: 'accent' },
      ],
    },
    agentFeed: {
      title: 'Pre-launch review',
      activities: [
        { agent: 'Copy', action: 'Headline shells from brief', time: '1m' },
        { agent: 'Claims', action: 'Wording flagged for humans', time: 'live' },
      ],
    },
    dashboardChrome: {
      workspaceTitle: 'Landing page',
      flavorLine: 'Single URL for the campaign.',
      sessionLine: 'Private preview · not indexed',
      actionLeft: 'Share link',
      actionRight: 'Go live',
    },
    calendly: 'startConversation',
  },

  'client-portal': {
    slug: 'client-portal',
    shortLabel: 'Client portal',
    title: 'Client portal',
    surfaceCue: 'Signed-in portal',
    heroActionLine: 'Status, files, and invoices in one login.',
    eyebrow: 'Client sign-in',
    tierNote: 'Status, files, and billing—paired with fuller builds when needed.',
    summary:
      'Client portal builds for Edmond & OKC—branded login for status, files, and invoices. Fewer threads in your inbox.',
    prospectLine: 'Clients self-serve status and files. You keep a clear trail.',
    kpis: [
      { label: 'Sign-in', value: 'Secure login' },
      { label: 'Drafts', value: 'You approve' },
      { label: 'History', value: 'Clear trail' },
      { label: 'Access', value: 'Scoped roles' },
    ],
    stack: [
      { name: 'Portal UX', role: 'Status, uploads, threads—purpose built.' },
      { name: 'Bridges', role: 'Thin links to CRM, billing, or chat.' },
      { name: 'Releases', role: 'Sandbox, then production.' },
    ],
    youGet: [
      'Branded sign-in—not another email chain for files.',
      'Invoices, messages, and approvals aligned for client and team.',
      'Suggested drafts stay in review until you send.',
      'Only the integrations you choose to open.',
    ],
    included: [
      'Auth model scoped early',
      'Abuse resistance on public forms where needed',
      'Support trail so you know what ran',
      'Hand-off oriented around adoption',
    ],
    prospectFeed: {
      title: 'What clients see',
      lines: [
        { left: 'Status', right: 'Before “any update?” emails.', tone: 'positive' },
        { left: 'Replies', right: 'Humans still send.', tone: 'accent' },
        { left: 'Access', right: 'Scoped folders and flows.', tone: 'neutral' },
      ],
    },
    agentFeed: {
      title: 'Service drafts',
      activities: [
        { agent: 'Intake', action: 'Ticket draft—you approve', time: 'live' },
        { agent: 'Answer', action: 'Only sources you designate', time: 'fast' },
      ],
    },
    dashboardChrome: {
      workspaceTitle: 'Client portal',
      flavorLine: 'Files, invoices, and status behind one login.',
      sessionLine: 'Customer session · sample account',
      actionLeft: 'Account home',
      actionRight: 'Sign out',
    },
    calendly: 'bookSession',
  },
};
