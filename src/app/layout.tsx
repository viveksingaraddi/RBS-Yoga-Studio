import type { Metadata } from 'next';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import './globals.css';
import JsonLd, { getRootSchema } from '@/components/seo/JsonLd';

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://rbsyogastudio.com';

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'RBS Yoga Studio | Online Yoga Classes & Live Sessions in India',
    template: '%s | RBS Yoga Studio',
  },
  description:
    'Discover authentic Hatha Yoga, Pranayama, Meditation, and structured 21-Day & 90-Day Sadhana Challenges guided by Master Sangu (M.Sc. Yoga). Daily live interactive sessions and on-demand library from Karnataka, India.',
  keywords: [
    'RBS Yoga Studio',
    'Master Sangu',
    'M.Sc. Yoga',
    'Online Yoga Classes India',
    'Live Yoga Sessions Bengaluru',
    'Classical Hatha Yoga',
    'Pranayama Breathing Classes',
    'Morning Yoga Batch',
    'Evening Yoga Batch',
    'Yoga Challenges 21 Days',
    'Karnataka Yoga Shala',
  ],
  authors: [{ name: 'Master Sangu', url: `${baseUrl}/#instructor` }],
  creator: 'Master Sangu',
  publisher: 'RBS Yoga Studio',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: baseUrl,
    siteName: 'RBS Yoga Studio',
    title: 'RBS Yoga Studio | The Art of Strength, Balance & Wellness',
    description:
      'Authentic classical Hatha Yoga, Pranayama & Meditation guided by Master Sangu (M.Sc. Yoga). Practice online or join our live virtual shala batches across India.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&q=80&w=1200',
        width: 1200,
        height: 630,
        alt: 'RBS Yoga Studio - Guided Sadhana with Master Sangu',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RBS Yoga Studio | Online Yoga Classes & Live Sessions',
    description:
      'Authentic classical Hatha Yoga & Pranayama guided by Master Sangu (M.Sc. Yoga). Practice daily across India.',
    images: ['https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&q=80&w=1200'],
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
  verification: {
    google:
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
      process.env.GOOGLE_SEARCH_CONSOLE_VERIFICATION,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const rootSchema = getRootSchema(baseUrl);

  return (
    <html lang="en" className={`${cormorantGaramond.variable} ${inter.variable}`}>
      <head>
        <JsonLd data={rootSchema} />
      </head>
      <body className="min-h-screen flex flex-col bg-ivory text-charcoal selection:bg-forest selection:text-ivory font-sans">
        {children}
      </body>
    </html>
  );
}
