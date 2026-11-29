'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Check, ArrowRight, Zap, Calendar, Sparkles } from 'lucide-react';

export interface PlanItem {
  id: string;
  name: string;
  slug: string;
  description: string;
  durationDays: number;
  price: number | string;
  benefits: string[];
  sortOrder: number;
}

type Tab = 'MEMBERSHIP' | 'CHALLENGE';

/**
 * Client island: membership vs challenge tab + cards. Section shell is a
 * server component. Typography floor is 12px; accent `text-earth` is only
 * used for non-text rules; small text uses compliant forest/olive-dark.
 */
export default function MembershipsTabs({ plans }: { plans: PlanItem[] }) {
  const [activeTab, setActiveTab] = useState<Tab>('MEMBERSHIP');

  const regularPlans = plans.filter((p) => !p.slug.includes('challenge'));
  const challengePlans = plans.filter((p) => p.slug.includes('challenge'));
  const displayedPlans = activeTab === 'MEMBERSHIP' ? regularPlans : challengePlans;

  return (
    <div>
      {/* Tab selector */}
      <div className="mt-4 flex justify-center">
        <div className="inline-flex items-center rounded-sm border border-sage-dark/60 bg-ivory p-1.5 shadow-sm">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'MEMBERSHIP'}
          onClick={() => setActiveTab('MEMBERSHIP')}
          className={`flex cursor-pointer items-center space-x-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-widest transition-colors duration-200 sm:px-6 ${
            activeTab === 'MEMBERSHIP' ? 'bg-forest text-ivory shadow-sm' : 'text-charcoal/85 hover:bg-sage/40 hover:text-forest'
          }`}
        >
          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Regular Memberships (1 to 12 Mos)</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'CHALLENGE'}
          onClick={() => setActiveTab('CHALLENGE')}
          className={`flex cursor-pointer items-center space-x-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-widest transition-colors duration-200 sm:px-6 ${
            activeTab === 'CHALLENGE' ? 'bg-earth text-forest-dark shadow-sm' : 'text-charcoal/85 hover:bg-sage/40 hover:text-forest'
          }`}
        >
          <Zap className="h-3.5 w-3.5" aria-hidden="true" />
          <span>21 &amp; 90 Days Challenges</span>
        </button>
        </div>
      </div>

      {/* Cards */}
      {displayedPlans.length === 0 ? (
        <div className="mx-auto mt-10 max-w-md border border-sage-dark/40 bg-ivory p-10 text-center">
          <p className="font-serif text-xl text-forest">No plans in this category yet.</p>
          <Link href="/memberships" className="mt-4 inline-block text-xs font-semibold uppercase tracking-wider text-forest underline underline-offset-4">
            Browse all memberships
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-4">
          {displayedPlans.map((plan) => {
            const isFeatured = plan.slug === '4-month-membership' || plan.slug === '90-day-challenge-morning';
            return (
              <div
                key={plan.id}
                className={`group relative flex flex-col justify-between border bg-ivory p-6 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-elevated sm:p-7 ${
                  isFeatured
                    ? 'border-earth bg-ivory-pure shadow-card ring-1 ring-earth/40 hover:border-earth hover:ring-earth/70'
                    : 'border-sage-dark/50 shadow-sm hover:border-earth/60 hover:bg-ivory-pure'
                }`}
              >
                <div aria-hidden="true" className={`absolute inset-x-0 top-0 h-[3px] transition-colors duration-300 ${isFeatured ? 'bg-earth' : 'bg-transparent group-hover:bg-earth/80'}`} />

                {isFeatured && (
                  <div className="absolute -top-3 left-1/2 z-10 flex -translate-x-1/2 items-center space-x-1 whitespace-nowrap bg-earth px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-forest-dark shadow-sm">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    <span>Best Value Sadhana</span>
                  </div>
                )}

                <div className="space-y-5">
                  <div>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="block text-xs font-semibold uppercase tracking-widest text-olive-dark">
                        {plan.durationDays} Days Sadhana
                      </span>
                      {plan.slug.includes('morning') && (
                        <span className="rounded-xs bg-sage px-2 py-0.5 text-xs font-semibold uppercase tracking-wider text-forest">Morning Batch</span>
                      )}
                      {plan.slug.includes('evening') && (
                        <span className="rounded-xs bg-forest/10 px-2 py-0.5 text-xs font-semibold uppercase tracking-wider text-forest">Evening Batch</span>
                      )}
                    </div>
                    <h3 className="font-serif text-2xl font-medium leading-snug text-forest transition-colors group-hover:text-forest-dark">
                      {plan.name}
                    </h3>
                    <p className="mt-2 min-h-[38px] text-xs leading-relaxed text-charcoal/85">{plan.description}</p>
                  </div>

                  <div className="border-y border-sage-dark/30 py-3 transition-colors group-hover:border-earth/30">
                    <span className="block text-xs font-medium text-olive-dark">Investment</span>
                    <div className="mt-0.5 flex items-baseline space-x-1">
                      <span className="font-serif text-3xl font-semibold tracking-tight text-forest sm:text-4xl">
                        ₹{Number(plan.price).toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-olive-dark">/ pass</span>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <span className="block text-xs font-semibold uppercase tracking-wider text-forest">Privileges</span>
                    <ul className="space-y-2 text-xs text-charcoal/85">
                      {plan.benefits.map((benefit, bIdx) => (
                        <li key={bIdx} className="flex items-start space-x-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-earth-dark" aria-hidden="true" />
                          <span className="leading-snug">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-6">
                  <Link
                    href={`/memberships/checkout?plan=${plan.slug}`}
                    className={`flex w-full cursor-pointer items-center justify-center space-x-2 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] transition-all duration-200 ${
                      isFeatured
                        ? 'bg-forest text-ivory shadow-sm hover:bg-forest-light hover:shadow-md'
                        : 'border border-forest text-forest hover:bg-forest hover:text-ivory group-hover:border-forest group-hover:bg-forest group-hover:text-ivory'
                    }`}
                  >
                    <span>Enroll Now</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
