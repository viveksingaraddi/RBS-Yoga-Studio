import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronDown, Sparkles } from 'lucide-react';

interface HeroSectionProps {
  instructorName?: string;
  brandTagline?: string;
}

/**
 * Hero — server component.
 *
 * Entrance choreography is pure CSS (`animate-riseIn` + staggered delays), so
 * the animation runs from the very first paint instead of the old pattern where
 * React hydrated, GSAP snapped everything to opacity 0, and then faded it back
 * in. No client JavaScript ships for this section at all.
 */
export default function HeroSection({
  instructorName = 'Master Sangu',
  brandTagline = 'The Art of Strength, Balance & Wellness',
}: HeroSectionProps) {
  const stats = [
    { value: '10+ Years', label: 'Teaching Legacy' },
    { value: 'M.Sc. Yoga', label: 'Academic Rigor' },
    { value: 'Vietnam', label: 'Global Practice' },
  ];

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-ivory pt-32 pb-20 sm:pt-36 lg:pt-40 lg:pb-28"
    >
      {/* Layered backdrop: two soft glows + film grain + a pair of rings */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-hero-glow" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-[0.05] bg-grain mix-blend-multiply"
      />
      <div
        aria-hidden="true"
        className="absolute -right-32 -top-24 -z-10 h-[460px] w-[460px] rounded-full border border-earth/30"
      />
      <div
        aria-hidden="true"
        className="absolute -right-10 top-10 -z-10 h-[300px] w-[300px] rounded-full border border-olive/20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-hero-veil"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* ── Editorial column ────────────────────────────────────────── */}
        <div className="lg:col-span-7">
          <p
            className="animate-riseIn inline-flex items-center gap-2.5 border border-olive/25 bg-sage/70 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-forest"
            style={{ animationDelay: '60ms' }}
          >
            <Sparkles className="h-3.5 w-3.5 text-earth" aria-hidden="true" />
            Classical Yoga with {instructorName} · M.Sc. Yoga
          </p>

          <h1 className="mt-7 font-serif text-display-1 text-forest">
            <span className="block animate-riseIn" style={{ animationDelay: '160ms' }}>
              Find Your Balance.
            </span>
            <span
              className="block animate-riseIn font-light italic text-forest-light"
              style={{ animationDelay: '300ms' }}
            >
              Discover Your Strength.
            </span>
          </h1>

          <div
            className="animate-riseIn mt-7 flex items-start gap-5"
            style={{ animationDelay: '440ms' }}
          >
            <span
              aria-hidden="true"
              className="mt-3 hidden h-px w-16 shrink-0 bg-earth sm:block"
            />
            <p className="max-w-xl text-base leading-relaxed text-charcoal/80 sm:text-lg">
              Step into a journey of mindful movement, inner strength and lasting wellness.
              Rooted in authentic tradition, guided by more than a decade of international
              teaching excellence.
            </p>
          </div>

          <div
            className="animate-riseIn mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
            style={{ animationDelay: '560ms' }}
          >
            <Link
              href="/schedule"
              className="group inline-flex items-center justify-center gap-3 bg-forest px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-ivory shadow-card transition-all duration-300 hover:bg-forest-light hover:shadow-elevated"
            >
              Begin Your Journey
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="/programs"
              className="inline-flex items-center justify-center gap-2 border border-forest/30 bg-ivory/70 px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-forest backdrop-blur-sm transition-all duration-300 hover:border-forest hover:bg-forest hover:text-ivory"
            >
              Explore Programs
            </Link>
          </div>

          {/* Credentials */}
          <dl
            className="animate-riseIn mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-sage-dark pt-6"
            style={{ animationDelay: '680ms' }}
          >
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block font-serif text-xl font-semibold text-forest sm:text-3xl">
                    {stat.value}
                  </span>
                  <span className="mt-1 block text-xs uppercase tracking-[0.14em] text-olive-dark">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* ── Visual column ───────────────────────────────────────────── */}
        <div className="animate-riseIn lg:col-span-5" style={{ animationDelay: '380ms' }}>
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden border border-earth/25 bg-forest/5 shadow-lift">
              <Image
                src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=1200"
                alt={`Seated meditation practice in the shala with ${instructorName}`}
                priority
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-center saturate-[0.92]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-forest/85 via-forest/10 to-transparent"
              />

              <div className="absolute inset-x-6 bottom-6 text-ivory">
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-earth-light">
                  Lead Instructor
                </span>
                <p className="mt-1 font-serif text-2xl tracking-wide">
                  {instructorName}
                  <span className="text-earth-light">, M.Sc. Yoga</span>
                </p>
                <p className="mt-1 text-xs text-ivory/85">
                  10+ years of international teaching experience
                </p>
              </div>
            </div>

            {/* Floating studio promise */}
            <figure className="absolute -bottom-8 -left-6 z-20 hidden max-w-[19rem] border border-earth/30 bg-ivory/95 p-5 shadow-card backdrop-blur-md sm:block">
              <blockquote className="font-serif text-sm italic leading-relaxed text-forest">
                The practice meets you exactly where you are — and asks only that you return
                tomorrow.
              </blockquote>
              <figcaption className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-olive-dark">
                — {brandTagline}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#philosophy"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-olive-dark transition-colors hover:text-forest lg:flex"
      >
        <span className="text-xs font-semibold uppercase tracking-[0.25em]">Scroll</span>
        <ChevronDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
        <span className="sr-only">Scroll to our philosophy</span>
      </a>
    </section>
  );
}
