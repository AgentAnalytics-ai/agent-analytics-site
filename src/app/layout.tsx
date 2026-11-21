import type { Metadata, Viewport } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { ScrollZoomIntoHeader } from '@/components/layout/ScrollZoomIntoHeader';
import { ThemeProvider } from '@/components/ui/ThemeProvider';
import { OrganizationJsonLd } from '@/components/seo/JsonLd';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
  weight: ['500', '600', '700'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://agentanalytics.com'),
  title: {
    default: 'Agent Analytics — AI-Powered Software & Strategy',
    template: '%s | Agent Analytics',
  },
  description:
    'We help leaders solve hard problems using AI, product thinking, and real strategy. Websites, GTM systems, landing systems, and client portals that actually run.',
  keywords: [
    'AI consulting',
    'AI software',
    'agent analytics',
    'GTM engine',
    'client portal',
    'landing pages',
    'Oklahoma City AI',
  ],
  authors: [{ name: 'Agent Analytics' }],
  creator: 'Agent Analytics',
  publisher: 'Agent Analytics',
  alternates: {
    canonical: '/',
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: 'Agent Analytics — AI-Powered Software & Strategy',
    description:
      'We help leaders solve hard problems using AI, product thinking, and real strategy.',
    url: 'https://agentanalytics.com',
    siteName: 'Agent Analytics',
    images: [
      {
        url: '/images/aa-logo-full.png',
        width: 941,
        height: 390,
        alt: 'Agent Analytics',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Agent Analytics — AI-Powered Software & Strategy',
    description:
      'We help leaders solve hard problems using AI, product thinking, and real strategy.',
    images: ['/images/aa-logo-full.png'],
  },
  icons: {
    icon: [{ url: '/favicon.ico' }, { url: '/icon.png', type: 'image/png' }],
    apple: [{ url: '/apple-icon.png' }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  // Allow pinch-zoom (a11y + mobile SEO best practice)
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8fafc' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable}`} suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <OrganizationJsonLd />
      </head>
      {/* Block flow only: flex+flex-1 on main was swallowing free viewport height as empty white band above the footer. */}
      <body className={`${inter.className} antialiased`}>
        <ThemeProvider>
          <Navigation />
          <main className="w-full min-w-0 overflow-x-clip pt-20 md:pt-28">
            <ScrollZoomIntoHeader>{children}</ScrollZoomIntoHeader>
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
