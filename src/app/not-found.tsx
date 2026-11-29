import Link from 'next/link';
import { Compass, ArrowLeft, MessageCircle } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function NotFound() {
  return (
    <div className="flex flex-col min-h-screen bg-ivory">
      <Navbar />

      <main className="flex-grow flex items-center justify-center px-6 sm:px-8 py-32">
        <div className="max-w-2xl w-full text-center">
          <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-earth font-semibold mb-8">
            <Compass className="w-3.5 h-3.5" aria-hidden="true" />
            Lost on the path
          </span>

          <p
            className="font-serif text-[7rem] sm:text-[10rem] leading-none text-forest/10 select-none"
            aria-hidden="true"
          >
            404
          </p>

          <h1 className="font-serif text-3xl sm:text-5xl text-forest -mt-8 sm:-mt-12 relative">
            This page has found stillness
          </h1>

          <div className="w-16 h-[2px] bg-earth mx-auto my-6" aria-hidden="true" />

          <p className="text-charcoal/70 text-base sm:text-lg leading-relaxed max-w-xl mx-auto">
            The page you are looking for has moved, been renamed, or never existed.
            Return to the studio and continue your practice.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 bg-forest text-ivory px-8 py-4 rounded-sm text-[11px] uppercase tracking-[0.2em] font-semibold hover:bg-forest-light transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              Back to Home
            </Link>
            <Link
              href="/programs"
              className="inline-flex items-center justify-center gap-2 border border-forest/25 text-forest px-8 py-4 rounded-sm text-[11px] uppercase tracking-[0.2em] font-semibold hover:bg-forest hover:text-ivory transition-colors"
            >
              Explore Programs
            </Link>
          </div>

          <a
            href={`https://wa.me/${(process.env.NEXT_PUBLIC_WHATSAPP_PHONE || '').replace(/\D/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-8 text-xs text-charcoal/60 hover:text-forest transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            Can't find what you need? Message the studio.
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
}
