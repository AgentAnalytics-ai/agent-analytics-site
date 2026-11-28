import { WEBSITE_LAUNCH } from '@/data/pricing';

const NAVY = '#101c37';
const SKY = '#0284c8';
const MUTED = '#64748b';
const INK = '#0f172a';
const LINE = '#e2e8f0';
const WASH = '#f8fafc';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function shell(opts: { eyebrow: string; title: string; body: string; footerNote?: string }) {
  const year = new Date().getFullYear();
  return `
<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8" /><meta name="viewport" content="width=device-width" /></head>
<body style="margin:0;padding:0;background:${WASH};">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${WASH};padding:28px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:1px solid ${LINE};border-radius:16px;overflow:hidden;">
          <tr>
            <td style="background:${NAVY};padding:20px 24px;">
              <p style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#7dd3fc;">
                Agent Analytics
              </p>
              <p style="margin:6px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#94a3b8;">
                ${escapeHtml(opts.eyebrow)}
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:24px;">
              <h1 style="margin:0 0 16px;font-family:Arial,Helvetica,sans-serif;font-size:22px;line-height:1.25;color:${INK};">
                ${escapeHtml(opts.title)}
              </h1>
              ${opts.body}
            </td>
          </tr>
          <tr>
            <td style="padding:16px 24px 22px;border-top:1px solid ${LINE};">
              <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.5;color:${MUTED};">
                ${opts.footerNote ? escapeHtml(opts.footerNote) : `© ${year} Agent Analytics · Edmond &amp; Oklahoma City`}
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function fieldRow(label: string, value: string) {
  return `
    <tr>
      <td style="padding:8px 0;font-family:Arial,Helvetica,sans-serif;font-size:12px;color:${MUTED};width:96px;vertical-align:top;">
        ${escapeHtml(label)}
      </td>
      <td style="padding:8px 0;font-family:Arial,Helvetica,sans-serif;font-size:14px;color:${INK};vertical-align:top;">
        ${escapeHtml(value)}
      </td>
    </tr>`;
}

export function buildCreditNotifyEmail(input: {
  name: string;
  email: string;
  company?: string;
  submittedAt?: string;
}) {
  const credit = WEBSITE_LAUNCH.formCreditDisplay;
  const label = WEBSITE_LAUNCH.creditLabel;
  const when = input.submittedAt || new Date().toLocaleString('en-US', { timeZone: 'America/Chicago' });

  const body = `
    <p style="margin:0 0 16px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.55;color:${MUTED};">
      Someone saved ${credit} ${label.toLowerCase()} toward a one-time build. Apply at checkout — not cash.
    </p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${WASH};border:1px solid ${LINE};border-radius:12px;padding:4px 16px;">
      ${fieldRow('Name', input.name)}
      ${fieldRow('Email', input.email)}
      ${fieldRow('Company', input.company?.trim() || '—')}
      ${fieldRow('When', when)}
    </table>
    <p style="margin:18px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.5;color:${SKY};">
      Reply to this email to reach them directly.
    </p>`;

  return {
    subject: `${label} ${credit} · ${input.name}`,
    html: shell({
      eyebrow: 'Inbound · store credit',
      title: `${credit} reserved`,
      body,
      footerNote: `${WEBSITE_LAUNCH.creditDisclaimer} · ${when}`,
    }),
  };
}

export function contactNotifyEmail(input: {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  service?: string;
  timeline?: string;
  budget?: string;
  message: string;
  source: string;
  submittedAt?: string;
}) {
  const when = input.submittedAt || new Date().toLocaleString('en-US', { timeZone: 'America/Chicago' });
  const body = `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${WASH};border:1px solid ${LINE};border-radius:12px;padding:4px 16px;margin-bottom:16px;">
      ${fieldRow('Name', input.name)}
      ${fieldRow('Email', input.email)}
      ${fieldRow('Company', input.company?.trim() || '—')}
      ${fieldRow('Phone', input.phone?.trim() || '—')}
      ${fieldRow('Service', input.service?.trim() || '—')}
      ${fieldRow('Timeline', input.timeline?.trim() || '—')}
      ${fieldRow('Budget', input.budget?.trim() || '—')}
      ${fieldRow('Source', input.source)}
    </table>
    <p style="margin:0 0 6px;font-family:Arial,Helvetica,sans-serif;font-size:12px;color:${MUTED};">Message</p>
    <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:${INK};white-space:pre-wrap;">
      ${escapeHtml(input.message)}
    </p>`;

  return {
    subject: `New inquiry · ${input.name}`,
    html: shell({
      eyebrow: 'Inbound · contact',
      title: 'New message',
      body,
      footerNote: `Submitted ${when}`,
    }),
  };
}
