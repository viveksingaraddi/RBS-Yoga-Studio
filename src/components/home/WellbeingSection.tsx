import Link from 'next/link';
import Image from 'next/image';
import { Sparkles, ArrowRight } from 'lucide-react';
import WellbeingTabs from './WellbeingTabs';

/**
 * Wellbeing — server component shell; only the tab switch is a client island.
 */
export default function WellbeingSection() {
  return (
    <section id="wellbeing" className="relative overflow-hidden bg-forest py-14 text-ivory sm:py-20">
      {/* Decorative ambient accents */}
      <div aria-hidden="true" className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-forest-light/40 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-earth/10 blur-2xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left editorial header */}
          <div className="space-y-6 lg:col-span-6" data-reveal="left">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-earth-light">
              Mental Wellbeing & Mindfulness
            </span>

            <h2 className="font-serif text-3xl font-normal leading-tight text-ivory sm:text-5xl lg:text-6xl">
              Your Body Needs Movement. <br />
              <span className="font-light italic text-earth-light">Your Mind Needs Stillness.</span>
            </h2>

            <p className="text-sm font-normal leading-relaxed text-ivory/90 sm:text-base">
              In a relentless, high-demand world, true health is more than muscular exertion.
              It is the conscious art of releasing nervous system tension, centering wandering
              thoughts, and reconnecting with an abiding sense of inner peace.
            </p>

            <WellbeingTabs />

            <div className="pt-2">
              <Link
                href="/schedule"
                className="inline-flex items-center space-x-2 bg-earth px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-forest-dark shadow-card transition-all hover:bg-earth-light"
              >
                <span>Experience Mindful Stillness</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right visual */}
          <div className="relative lg:col-span-6" data-reveal="scale">
            <div className="relative aspect-[4/3] overflow-hidden border border-earth/25 bg-forest-dark shadow-elevated">
              <Image
                src="https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=1200"
                alt="Meditation and mindful breathing at RBS Yoga Studio"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover saturate-[0.85] contrast-[1.05]"
              />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest/90 via-transparent to-transparent" />

              <div className="absolute inset-x-6 bottom-6 border border-earth/20 bg-forest/80 p-4 backdrop-blur-md">
                <div className="mb-1 flex items-center space-x-2 text-xs font-semibold uppercase tracking-widest text-earth-light">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>The Breath Cycle Principle</span>
                </div>
                <p className="text-xs font-light leading-relaxed text-ivory/90">
                  &ldquo;When the breath wanders, the mind is unsteady; but when the breath is stilled,
                  the mind also will become calm.&rdquo; &mdash; Hatha Yoga Pradipika
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
