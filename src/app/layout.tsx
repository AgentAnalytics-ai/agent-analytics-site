import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { PageEnter } from '@/components/layout/PageEnter';
import { ThemeProvider } from '@/components/ui/ThemeProvider';
import { OrganizationJsonLd } from '@/components/seo/JsonLd';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

// Reuse Inter for display until Turbopack's Google font resolver is stable on Vercel.
const displayFace = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
  weight: ['500', '600', '700'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.agentanalyticsai.com'),
  title: {
    default:
      'Agent Analytics — Custom Websites & Portals in Edmond & Oklahoma City',
    template: '%s | Agent Analytics',
  },
  description:
    'Custom website builds and client portals for Edmond & Oklahoma City—under your brand, hosted by a local studio.',
  keywords: [
    'custom website Edmond',
    'custom website Oklahoma City',
    'website design OKC',
    'website design Edmond OK',
    'client portal Oklahoma City',
    'client portal Edmond',
    'marketing website OKC',
    'custom website build OKC',
    'Agent Analytics',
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
    title: 'Agent Analytics — Edmond & OKC custom websites & portals',
    description:
      'Custom websites and client portals for Edmond & OKC—built under your brand, hosted by us.',
    url: 'https://www.agentanalyticsai.com',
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
    title: 'Agent Analytics — Edmond & OKC custom websites & portals',
    description:
      'Custom website builds and client portals for Edmond and Oklahoma City.',
    images: ['/images/aa-logo-full.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico?v=3' },
      { url: '/icon.png?v=3', type: 'image/png' },
    ],
    apple: [{ url: '/apple-icon.png?v=3' }],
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
  themeColor: '#f8fafc',
  colorScheme: 'light',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${displayFace.variable}`} suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light" />
        <OrganizationJsonLd />
      </head>
      <body className={`${inter.className} antialiased`}>
        <ThemeProvider>
          <Navigation />
          <main className="w-full min-w-0 overflow-x-clip pt-[var(--nav-h)]">
            <PageEnter>{children}</PageEnter>
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
