import { Activity, Wind, Brain, Target, Shield, Eye } from 'lucide-react';

const PILLARS = [
  {
    icon: Activity,
    title: 'Physical Strength',
    subtitle: 'Sthira Sukham Asanam',
    description:
      'Cultivate enduring posture stability, functional core strength, and natural spinal alignment that supports lifelong mobility.',
  },
  {
    icon: Wind,
    title: 'Conscious Breathing',
    subtitle: 'Pranayama & Life Force',
    description:
      'Regulate the nervous system and expand vital lung capacity through time-tested rhythmic breath control techniques.',
  },
  {
    icon: Brain,
    title: 'Mental Stillness',
    subtitle: 'Citta Vritti Nirodha',
    description:
      'Quiet mental turbulence and chronic stress, transitioning brainwaves into states of deep, restorative equanimity.',
  },
  {
    icon: Eye,
    title: 'Mindful Presence',
    subtitle: 'Dharana & Awareness',
    description:
      'Heighten bodily awareness, emotional clarity, and present-moment attention that radiates into every day choice.',
  },
  {
    icon: Target,
    title: 'Devoted Discipline',
    subtitle: 'Sadhana & Consistency',
    description:
      'Build self-sustaining daily rituals that transform temporary effort into a joyful, disciplined lifelong lifestyle.',
  },
  {
    icon: Shield,
    title: 'Self-Awareness',
    subtitle: 'Svadhyaya & Inner Truth',
    description:
      'Awaken deep harmony between the physical body, the subtle breath, and the inner observer with gentle non-judgment.',
  },
] as const;

/**
 * Philosophy — pure server component. Scroll entrance is CSS `[data-reveal]`;
 * no client JavaScript is shipped for this section.
 */
export default function PhilosophySection({ businessName = 'RBS Yoga Studio' }: { businessName?: string }) {
  return (
    <section
      id="philosophy"
      data-reveal="fade"
      className="relative overflow-hidden border-y border-sage-dark/40 bg-sage-light py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        {/* Section header */}
        <div className="mx-auto mb-10 max-w-3xl space-y-3 text-center sm:mb-12" data-reveal="fade">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-forest">
            The Studio Philosophy
          </span>
          <h2 className="font-serif text-3xl font-normal leading-tight text-forest sm:text-5xl lg:text-6xl">
            More Than Movement. <br />
            <span className="font-light italic">A Way of Living.</span>
          </h2>
          <div className="my-4 mx-auto h-[2px] w-16 bg-earth" aria-hidden="true" />
          <p className="text-sm leading-relaxed text-charcoal/85 sm:text-base">
            At {businessName}, we believe yoga transcends mere exercise. It is a profound
            science of living that unifies physical resilience, mental poise, conscious breath,
            and unshakeable peace.
          </p>
        </div>

        {/* Six pillars */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                data-reveal="fade"
                style={{ transitionDelay: `${idx * 70}ms` }}
                className="group border border-sage-dark/30 bg-ivory/90 p-8 backdrop-blur-sm transition-all duration-300 hover:border-earth/50 hover:shadow-card sm:p-10"
              >
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center bg-sage text-forest transition-colors group-hover:bg-forest group-hover:text-ivory">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span className="font-serif text-2xl font-light text-earth/60" aria-hidden="true">
                    0{idx + 1}
                  </span>
                </div>

                <span className="mb-1 block text-xs font-semibold uppercase tracking-widest text-olive-dark">
                  {pillar.subtitle}
                </span>

                <h3 className="mb-3 font-serif text-2xl text-forest">{pillar.title}</h3>

                <p className="text-sm leading-relaxed text-charcoal/85">{pillar.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
