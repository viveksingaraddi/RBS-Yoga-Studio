'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Clock, MapPin, Video, Users, ArrowRight } from 'lucide-react';

export interface ScheduleItem {
  id: string;
  startTime: string | Date;
  endTime: string | Date;
  capacity: number;
  bookedCount: number;
  deliveryType: string;
  location: string | null;
  class: {
    title: string;
    price: number | string;
    instructor: string;
  };
}

type FilterType = 'ALL' | 'PHYSICAL' | 'ONLINE';

function fmtTime(d: Date, tz: string) {
  return new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: tz }).format(d);
}

/**
 * Client island: format filter + list. The section wrapper is a server
 * component. Dates are formatted with an explicit IANA `timeZone` so server
 * and browser agree regardless of runtime timezone.
 */
export default function TimetableFilters({
  schedules,
  timeZone = 'Asia/Kolkata',
}: {
  schedules: ScheduleItem[];
  timeZone?: string;
}) {
  const [filterType, setFilterType] = useState<FilterType>('ALL');

  const filtered = schedules.filter((s) => filterType === 'ALL' || s.deliveryType === filterType);
  const tzName = new Intl.DateTimeFormat('en', { timeZoneName: 'short', timeZone }).formatToParts(new Date()).find(p => p.type === 'timeZoneName')?.value ?? timeZone;

  const FILTERS: { key: FilterType; label: string }[] = [
    { key: 'ALL', label: 'All Formats' },
    { key: 'PHYSICAL', label: 'Physical Shala' },
    { key: 'ONLINE', label: 'Online Live' },
  ];

  return (
    <div>
      <div role="group" aria-label="Filter by format" className="mt-6 flex items-center space-x-2 border border-sage-dark/40 bg-sage p-1 md:mt-0">
        {FILTERS.map((f) => {
          const selected = filterType === f.key;
          return (
            <button
              key={f.key}
              type="button"
              aria-pressed={selected}
              onClick={() => setFilterType(f.key)}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                selected ? 'bg-forest text-ivory shadow-sm' : 'text-charcoal/80 hover:text-forest'
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      <div className="mt-8">
        {filtered.length === 0 ? (
          <div className="border border-sage-dark/30 bg-sage-light py-16 text-center">
            <p className="text-sm text-charcoal/80">No sessions found matching the selected filter.</p>
          </div>
        ) : (
          <div className="divide-y divide-sage-dark/40 border-y border-sage-dark/40">
            {filtered.slice(0, 6).map((item) => {
              const start = new Date(item.startTime);
              const end = new Date(item.endTime);
              const availableSlots = Math.max(0, item.capacity - item.bookedCount);
              const isFull = availableSlots <= 0;

              const timeStr = `${fmtTime(start, timeZone)} - ${fmtTime(end, timeZone)}`;
              const dayStr = new Intl.DateTimeFormat('en-GB', { weekday: 'short', month: 'short', day: 'numeric', timeZone }).format(start);
              const monthStr = new Intl.DateTimeFormat('en-GB', { month: 'short', timeZone }).format(start);
              const dayNum = new Intl.DateTimeFormat('en-GB', { day: 'numeric', timeZone }).format(start);

              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-6 px-4 py-6 transition-colors hover:bg-sage-light/50 sm:py-8 lg:flex-row lg:items-center"
                >
                  <div className="flex items-start space-x-6 sm:items-center">
                    <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center border border-olive/20 bg-sage">
                      <span className="text-xs font-semibold uppercase tracking-wider text-olive-dark">{monthStr}</span>
                      <span className="font-serif text-2xl font-semibold text-forest">{dayNum}</span>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-semibold uppercase tracking-widest text-forest">{dayStr}</span>
                        <span className="text-xs text-olive-dark" aria-hidden="true">·</span>
                        <span className="flex items-center space-x-1 text-xs font-medium text-olive-dark">
                          <Clock className="h-3 w-3 text-earth-dark" aria-hidden="true" />
                          <span>{timeStr}</span>
                        </span>
                      </div>

                      <h3 className="font-serif text-2xl font-medium text-forest">{item.class.title}</h3>

                      <div className="flex flex-wrap items-center gap-3 pt-0.5 text-xs text-charcoal/85">
                        <span className="font-medium text-forest">Instructor: {item.class.instructor}</span>
                        <span aria-hidden="true">·</span>
                        <span className="flex items-center space-x-1">
                          {item.deliveryType === 'ONLINE' ? (
                            <Video className="h-3.5 w-3.5 text-earth-dark" aria-hidden="true" />
                          ) : (
                            <MapPin className="h-3.5 w-3.5 text-earth-dark" aria-hidden="true" />
                          )}
                          <span>{item.location || 'Studio Shala'}</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between space-x-6 border-t border-sage-dark/30 pt-4 lg:justify-end lg:border-t-0 lg:pt-0">
                    <div className="text-left lg:text-right">
                      <div className="flex items-center space-x-1.5 text-xs font-medium text-olive-dark lg:justify-end">
                        <Users className="h-3.5 w-3.5 text-earth-dark" aria-hidden="true" />
                        <span>
                          {isFull ? <strong className="text-red-800">Full</strong> : <span>{availableSlots} spots left</span>}
                        </span>
                      </div>
                      <span className="block font-serif text-xl font-semibold text-forest">₹{Number(item.class.price)}</span>
                    </div>

                    {isFull ? (
                      <span className="inline-flex items-center space-x-2 bg-sage px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-olive-dark" aria-disabled="true">
                        <span>Full</span>
                      </span>
                    ) : (
                      <Link
                        href={`/schedule/book/${item.id}`}
                        className="inline-flex items-center space-x-2 bg-forest px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-ivory shadow-sm transition-all hover:bg-forest-light"
                      >
                        <span>Reserve Slot</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Screen-reader summary + timezone note */}
        <p className="sr-only" aria-live="polite">{filtered.slice(0, 6).length} sessions shown</p>
        <p className="mt-4 text-center text-xs text-olive-dark">Times shown in {tzName} ({timeZone})</p>
      </div>
    </div>
  );
}
