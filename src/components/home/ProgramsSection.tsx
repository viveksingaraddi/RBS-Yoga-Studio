import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Clock } from 'lucide-react';

interface ProgramItem {
  id: string;
  title: string;
  slug: string;
  shortDesc: string | null;
  imageUrl: string;
  deliveryType: string;
  duration: string;
  price: number | null;
}

/**
 * Programs — pure server component; entrance via CSS `[data-reveal]`.
 */
export default function ProgramsSection({
  programs,
  instructorName = 'Master Sangu',
}: {
  programs: ProgramItem[];
  instructorName?: string;
}) {
  return (
    <section id="programs" className="overflow-hidden border-t border-sage-dark/30 bg-ivory-pure py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        {/* Section header */}
        <div className="mb-10 flex flex-col justify-between md:mb-12 md:flex-row md:items-end" data-reveal="fade">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-forest">
              Holistic Offerings
            </span>
            <h2 className="font-serif text-3xl font-normal leading-tight text-forest sm:text-5xl">
              Curated Yogic Disciplines
            </h2>
            <p className="text-sm font-normal leading-relaxed text-charcoal/85">
              Whether you are taking your first mindful breath or seeking advanced mastery,
              our programs are architected to meet your schedule and elevate your wellbeing under {instructorName}.
            </p>
          </div>

          <Link
            href="/schedule"
            className="group mt-6 inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-widest text-forest transition-colors hover:text-forest-light md:mt-0"
          >
            <span>View Full Timetable</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Programs grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {programs.map((program, idx) => (
            <div
              key={program.id}
              data-reveal="fade"
              style={{ transitionDelay: `${idx * 70}ms` }}
              className="group flex flex-col overflow-hidden border border-sage-dark/40 bg-ivory transition-all duration-300 hover:border-earth/50 hover:shadow-card"
            >
              {/* Image frame */}
              <div className="relative aspect-[16/10] overflow-hidden bg-forest/5">
                <Image
                  src={program.imageUrl}
                  alt={program.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover object-center saturate-[0.9] transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute left-4 top-4 z-10">
                  <span className="bg-forest/90 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-ivory backdrop-blur-sm">
                    {program.deliveryType}
                  </span>
                </div>
              </div>

              {/* Card body */}
              <div className="flex flex-1 flex-col justify-between space-y-6 p-6 sm:p-8">
                <div className="space-y-2">
                  <div className="flex items-center space-x-3 text-xs font-medium text-olive-dark">
                    <span className="flex items-center space-x-1">
                      <Clock className="h-3.5 w-3.5 text-earth-dark" aria-hidden="true" />
                      <span>{program.duration}</span>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{instructorName}</span>
                  </div>

                  <h3 className="font-serif text-2xl text-forest transition-colors group-hover:text-forest-light">
                    {program.title}
                  </h3>

                  <p className="line-clamp-3 text-sm leading-relaxed text-charcoal/85">
                    {program.shortDesc ||
                      'Authentic yogic instruction focusing on posture precision, breath synchronization, and mindful calmness.'}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-sage-dark/40 pt-4">
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-olive-dark">Single Session</span>
                    <span className="font-serif text-xl font-semibold text-forest">
                      {program.price ? `₹${program.price}` : 'On request'}
                    </span>
                  </div>

                  <Link
                    href={`/schedule?program=${program.slug}`}
                    className="inline-flex items-center space-x-1.5 bg-forest px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-ivory shadow-sm transition-all hover:bg-forest-light"
                  >
                    <span>Reserve</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
