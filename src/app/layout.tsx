import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import './globals.css';
import JsonLd, { getRootSchema } from '@/components/seo/JsonLd';

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://rbsyogastudio.com';

export const viewport: Viewport = {
  themeColor: '#173F34',
  width: 'device-width',
  initialScale: 1,
};

/**
 * Scroll-reveal runtime for `globals.css`.
 *
 * Runs inline at the end of <body>, i.e. during parsing and *before first
 * paint*, so:
 *   - nothing ever paints hidden and then pops in after hydration (the old GSAP
 *     `from()` pattern flashed on every load);
 *   - anything already on screen is marked revealed in the same frame, so the
 *     hero is never invisible;
 *   - with JavaScript disabled the `[data-motion]` attribute is never set, so
 *     all content simply renders — no invisible-until-triggered bug;
 *   - `prefers-reduced-motion` short-circuits before anything is hidden.
 *
 * Kept dependency-free and deliberately small.
 */
const motionRuntime = `
(function () {
  try {
    if (!('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var vh = window.innerHeight || document.documentElement.clientHeight;
    document.documentElement.setAttribute('data-motion', 'on');

    var io = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          entries[i].target.classList.add('is-revealed');
          io.unobserve(entries[i].target);
        }
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });

    function watch(node) {
      if (!node || node.nodeType !== 1) return;
      if (node.hasAttribute('data-reveal')) io.observe(node);
      var kids = node.querySelectorAll('[data-reveal]');
      for (var i = 0; i < kids.length; i++) io.observe(kids[i]);
    }

    // Above-the-fold content is marked synchronously (same tick the hidden
    // state is enabled) so it never paints hidden and then animates in.
    var all = document.querySelectorAll('[data-reveal]');
    for (var i = 0; i < all.length; i++) {
      if (all[i].getBoundingClientRect().top < vh * 0.92) {
        all[i].setAttribute('data-reveal-skip', '');
      } else {
        io.observe(all[i]);
      }
    }

    // Catch nodes React swaps in later (tab/filter switches).
    if ('MutationObserver' in window && document.body) {
      new MutationObserver(function (mutations) {
        for (var m = 0; m < mutations.length; m++) {
          var added = mutations[m].addedNodes;
          for (var n = 0; n < added.length; n++) watch(added[n]);
        }
      }).observe(document.body, { childList: true, subtree: true });
    }
  } catch (e) {}
})();
`;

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
    // Images are supplied by the file-based `opengraph-image.tsx` route.
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RBS Yoga Studio | Online Yoga Classes & Live Sessions',
    description:
      'Authentic classical Hatha Yoga & Pranayama guided by Master Sangu (M.Sc. Yoga). Practice daily across India.',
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
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        {children}
        <script dangerouslySetInnerHTML={{ __html: motionRuntime }} />
      </body>
    </html>
  );
}
