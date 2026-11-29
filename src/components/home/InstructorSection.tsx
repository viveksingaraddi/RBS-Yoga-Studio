import Link from 'next/link';
import Image from 'next/image';
import { CheckCircle2, ArrowRight } from 'lucide-react';

interface InstructorSectionProps {
  instructorName?: string;
  instructorBiography?: string;
}

const CREDENTIALS = [
  { title: 'M.Sc. Yoga', detail: 'Postgraduate Degree in Yogic Science' },
  { title: '10+ Years Experience', detail: 'Dedicated Full-Time Teaching' },
  { title: 'International Work', detail: 'Extensive Teaching Experience in Vietnam' },
  { title: 'Lead Yoga Instructor', detail: 'Curriculum & Practice Director' },
] as const;

/**
 * Instructor — pure server component; entrance via CSS `[data-reveal]`.
 */
export default function InstructorSection({
  instructorName = 'Master Sangu',
  instructorBiography,
}: InstructorSectionProps) {
  const defaultBio =
    `${instructorName} is the Lead Yoga Instructor at RBS Yoga Studio, bringing an authentic ` +
    `blend of rigorous academic study and deep practical immersion to every practitioner. ` +
    `Holding a prestigious M.Sc. in Yoga, ${instructorName} possesses over a decade of ` +
    `dedicated teaching experience across premier studios, including extensive international instruction in Vietnam.`;

  const bioToDisplay = instructorBiography || defaultBio;

  return (
    <section id="instructor" className="relative overflow-hidden bg-ivory py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Portrait + credentials */}
          <div className="relative lg:col-span-5" data-reveal="left">
            <div className="relative aspect-[3/4] overflow-hidden border border-earth/25 bg-forest/5 shadow-elevated">
              <Image
                src="https://images.unsplash.com/photo-1588286840104-8957b019727f?auto=format&fit=crop&q=80&w=1200"
                alt={`Lead Yoga Instructor ${instructorName} - Master of Science in Yoga`}
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover object-center saturate-[0.88] transition-transform duration-700 hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest/80 via-forest/20 to-transparent" />

              <div className="absolute inset-x-6 bottom-6 text-ivory">
                <span className="mb-1 inline-block text-xs font-semibold uppercase tracking-[0.25em] text-earth-light">
                  Lead Yoga Instructor
                </span>
                <h3 className="font-serif text-3xl font-medium tracking-wide">{instructorName}</h3>
                <p className="mt-1 text-xs text-ivory/85">M.Sc. Yoga · 10+ Years Teaching Experience</p>
              </div>
            </div>

            {/* International badge */}
            <div className="absolute -right-4 -top-4 border border-earth/30 bg-forest px-4 py-3 text-ivory shadow-card">
              <span className="block text-xs font-semibold uppercase tracking-widest text-earth-light">
                International Experience
              </span>
              <span className="font-serif text-lg">Vietnam</span>
            </div>
          </div>

          {/* Biography + credentials */}
          <div className="space-y-6 lg:col-span-7" data-reveal="right">
            <div className="space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-forest">
                Guiding Your Sadhana
              </span>
              <h2 className="font-serif text-3xl font-normal leading-tight text-forest sm:text-5xl">
                Authentic Wisdom. <br />
                <span className="font-light italic">Rooted in Mastery.</span>
              </h2>
            </div>

            <p className="text-base font-normal leading-relaxed text-charcoal/90">{bioToDisplay}</p>

            <p className="text-sm leading-relaxed text-charcoal/85">
              His pedagogical philosophy emphasizes non-competitive progression, anatomical safety,
              breath synchronization, and unlocking inner mental stability. Whether guiding beginner
              seekers through foundational Hatha asanas or coaching advanced disciples in subtle
              pranayama, his compassionate presence empowers authentic transformation.
            </p>

            <div className="grid grid-cols-1 gap-4 border-t border-sage-dark/50 pt-4 sm:grid-cols-2">
              {CREDENTIALS.map((cred, idx) => (
                <div
                  key={cred.title}
                  data-reveal="fade"
                  style={{ transitionDelay: `${idx * 70}ms` }}
                  className="flex items-start space-x-3"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-earth-dark" aria-hidden="true" />
                  <div>
                    <h4 className="font-serif text-lg text-forest">{cred.title}</h4>
                    <p className="text-xs text-olive-dark">{cred.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col items-stretch space-y-3 pt-4 sm:flex-row sm:items-center sm:space-x-4 sm:space-y-0">
              <Link
                href="/schedule"
                className="inline-flex items-center justify-center space-x-2 bg-forest px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-ivory shadow-sm transition-all hover:bg-forest-light"
              >
                <span>Book Class with {instructorName}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center space-x-2 border border-forest/30 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-forest transition-colors hover:bg-sage/40"
              >
                <span>Request Personal Mentorship</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
