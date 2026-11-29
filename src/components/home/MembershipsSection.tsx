import MembershipsTabs, { type PlanItem } from './MembershipsTabs';

/**
 * Memberships — server component shell; only the tab + cards is a client
 * island. No GSAP; entrance via CSS `[data-reveal]`.
 */
export default function MembershipsSection({
  plans,
  instructorName = 'Master Sangu',
}: {
  plans: PlanItem[];
  instructorName?: string;
}) {
  return (
    <section id="memberships" data-reveal="fade" className="border-t border-sage-dark/30 bg-sage-light py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="mx-auto max-w-3xl space-y-3 text-center" data-reveal="fade">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-forest">Commitment to Growth</span>
          <h2 className="font-serif text-3xl font-normal leading-tight text-forest sm:text-5xl lg:text-6xl">
            Memberships & Intensive Challenges
          </h2>
          <div className="my-3 mx-auto h-[2px] w-16 bg-earth" aria-hidden="true" />
          <p className="text-sm font-normal leading-relaxed text-charcoal/85 sm:text-base">
            Disciplined 5-day weekly practice (Monday to Friday) under {instructorName}.
            Choose regular ongoing memberships or our intensive 21-Day and 90-Day transformation challenges.
          </p>
        </div>

        <MembershipsTabs plans={plans} />
      </div>
    </section>
  );
}
