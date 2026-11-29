'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle, RefreshCw, ArrowLeft } from 'lucide-react';

/**
 * Route-level error boundary. Renders instead of Next.js' unstyled default
 * error page whenever a server component throws during rendering.
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Surface in production logs/monitoring rather than silently swallowing.
    console.error('[route-error]', error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-ivory px-6">
      <div className="max-w-xl w-full text-center">
        <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-earth font-semibold mb-6">
          <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
          Something interrupted the flow
        </span>

        <h1 className="font-serif text-3xl sm:text-5xl text-forest">
          We hit a moment of imbalance
        </h1>

        <div className="w-16 h-[2px] bg-earth mx-auto my-6" aria-hidden="true" />

        <p className="text-charcoal/70 leading-relaxed">
          The page could not be rendered right now. Your data is safe — try again,
          or head back to the homepage.
        </p>

        {error?.digest ? (
          <p className="mt-4 text-[11px] font-mono text-charcoal/40">
            Reference: {error.digest}
          </p>
        ) : null}

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center justify-center gap-2 bg-forest text-ivory px-8 py-4 rounded-sm text-[11px] uppercase tracking-[0.2em] font-semibold hover:bg-forest-light transition-colors"
          >
            <RefreshCw className="w-4 h-4" aria-hidden="true" />
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 border border-forest/25 text-forest px-8 py-4 rounded-sm text-[11px] uppercase tracking-[0.2em] font-semibold hover:bg-forest hover:text-ivory transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
