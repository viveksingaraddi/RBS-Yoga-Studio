import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import TimetableFilters, { type ScheduleItem } from './TimetableFilters';

/**
 * Timetable — server component shell; only the filter + list rendering is a
 * small client island (it needs interactivity and must be timezone-correct
 * on both server and client). No GSAP.
 */
export default function TimetableSection({
  schedules,
  timeZone = 'Asia/Kolkata',
}: {
  schedules: ScheduleItem[];
  timeZone?: string;
}) {
  return (
    <section id="schedule" className="overflow-hidden border-t border-sage-dark/30 bg-ivory py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="mb-8 flex flex-col justify-between md:mb-10 md:flex-row md:items-end" data-reveal="fade">
          <div className="space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-forest">
              Live Studio & Online Batches (Monday to Friday · 5 Days a Week)
            </span>
            <h2 className="font-serif text-3xl font-normal leading-tight text-forest sm:text-5xl">
              Join a Daily Practice Batch
            </h2>
            <p className="max-w-xl text-sm font-normal text-charcoal/85">
              Morning Batches: <strong>6:00 AM – 7:00 AM</strong> & <strong>7:15 AM – 8:15 AM</strong>.
              <br />
              Evening Batches: <strong>6:00 PM – 7:00 PM</strong> & <strong>7:15 PM – 8:15 PM</strong>.
            </p>
          </div>
        </div>

        <TimetableFilters schedules={schedules} timeZone={timeZone} />

        <div className="mt-12 text-center">
          <Link
            href="/schedule"
            className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-widest text-forest underline underline-offset-8 transition-colors hover:text-forest-light"
          >
            <span>View Full Month Calendar & Sittings</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
