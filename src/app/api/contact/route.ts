export const runtime = 'nodejs';

import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { WEBSITE_LAUNCH } from '@/data/pricing';
import { buildCreditNotifyEmail, contactNotifyEmail } from '@/lib/emailTemplates';

// Rate limiting (simple in-memory for now)
const rateLimit = new Map<string, { count: number; resetTime: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const limit = rateLimit.get(ip);

  if (!limit || now > limit.resetTime) {
    rateLimit.set(ip, { count: 1, resetTime: now + 60000 });
    return true;
  }

  if (limit.count >= 3) {
    return false;
  }

  limit.count++;
  return true;
}

function getClientIP(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  const realIP = request.headers.get('x-real-ip');

  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }

  if (realIP) {
    return realIP;
  }

  return 'unknown';
}

/** Real Resend keys are longer; short values are placeholders that break local UX. */
function getResendApiKey(): string | null {
  const key = process.env.RESEND_API_KEY?.trim();
  if (!key || key.length < 20) return null;
  return key;
}

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIP(request);
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    const formData = await request.json();
    const source =
      formData.source === 'build-credit'
        ? 'build-credit'
        : formData.source === 'lead'
          ? 'lead'
          : 'contact';
    const isBuildCredit = source === 'build-credit';

    if (!formData.name?.trim() || !formData.email?.trim()) {
      return NextResponse.json({ error: 'Name and email are required' }, { status: 400 });
    }

    if (!isBuildCredit && !formData.message?.trim()) {
      return NextResponse.json(
        { error: 'Name, email, and message are required' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      return NextResponse.json(
        { error: 'Please provide a valid email address' },
        { status: 400 }
      );
    }

    const credit = WEBSITE_LAUNCH.formCreditDisplay;
    const creditLabel = WEBSITE_LAUNCH.creditLabel;
    const message =
      formData.message?.trim() ||
      (isBuildCredit ? `${creditLabel} (${credit})` : '');

    const notify = isBuildCredit
      ? buildCreditNotifyEmail({
          name: String(formData.name).trim(),
          email: String(formData.email).trim(),
          company: formData.company ? String(formData.company) : undefined,
        })
      : contactNotifyEmail({
          name: String(formData.name).trim(),
          email: String(formData.email).trim(),
          company: formData.company ? String(formData.company) : undefined,
          phone: formData.phone ? String(formData.phone) : undefined,
          service: formData.service ? String(formData.service) : undefined,
          timeline: formData.timeline ? String(formData.timeline) : undefined,
          budget: formData.budget ? String(formData.budget) : undefined,
          message,
          source,
        });

    const resendKey = getResendApiKey();

    // Local / misconfigured: accept the lead so UX works; log for the terminal.
    if (!resendKey) {
      console.info('[contact] Dev capture (no valid RESEND_API_KEY):', {
        source,
        name: formData.name,
        email: formData.email,
        company: formData.company || null,
        message,
        subject: notify.subject,
      });
      return NextResponse.json({
        success: true,
        message: isBuildCredit ? 'Build credit request received' : 'Message sent successfully',
        mode: 'dev-log',
      });
    }

    const resend = new Resend(resendKey);
    await resend.emails.send({
      from: 'Agent Analytics <hello@agentanalyticsai.com>',
      to: ['grant@agentanalyticsai.com'],
      subject: notify.subject,
      html: notify.html,
      reply_to: formData.email,
    });

    return NextResponse.json({
      success: true,
      message: isBuildCredit ? 'Build credit request received' : 'Message sent successfully',
    });
  } catch (error) {
    console.error('Contact API Error:', error);

    return NextResponse.json(
      { error: 'Failed to send message. Please try again.' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    status: 'Contact API is operational',
    timestamp: new Date().toISOString(),
  });
}
