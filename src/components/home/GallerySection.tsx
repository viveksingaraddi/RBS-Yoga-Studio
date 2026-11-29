import Image from 'next/image';

const IMAGES = [
  {
    url: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&q=80&w=1000',
    title: 'Precision Alignment & Asana Balance',
    category: 'Asana Practice',
  },
  {
    url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=1000',
    title: 'Morning Breathwork & Pranayama Sanctuary',
    category: 'Pranayama',
  },
  {
    url: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=1000',
    title: 'Deep Mindful Stillness & Meditation',
    category: 'Meditation',
  },
  {
    url: 'https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&q=80&w=1000',
    title: 'Community Shala Group Energy',
    category: 'Group Practice',
  },
  {
    url: 'https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?auto=format&fit=crop&q=80&w=1000',
    title: 'Personal Posture Guidance',
    category: 'Instruction',
  },
  {
    url: 'https://images.unsplash.com/photo-1552196563-55cd4e45efb3?auto=format&fit=crop&q=80&w=1000',
    title: 'Sunset Shala Harmony & Serenity',
    category: 'Studio Ambience',
  },
];

/**
 * Gallery — pure server component; entrance via CSS `[data-reveal]`.
 *
 * Captions are VISIBLE by default (crucial for touch devices, which have no
 * hover) and only fade in via hover at `lg:` on pointer devices.
 */
export default function GallerySection({ businessName = 'RBS Yoga Studio' }: { businessName?: string }) {
  return (
    <section id="gallery" className="overflow-hidden border-t border-sage-dark/30 bg-ivory py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="mx-auto mb-10 max-w-3xl space-y-3 text-center sm:mb-12" data-reveal="fade">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-forest">Visual Harmony</span>
          <h2 className="font-serif text-3xl font-normal leading-tight text-forest sm:text-5xl">
            The Spirit of {businessName}
          </h2>
          <p className="text-sm font-normal text-charcoal/85">
            Moments of devotion, mindful concentration, and serene atmosphere across our physical
            and virtual spaces.
          </p>
        </div>

        {/* Gallery grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {IMAGES.map((img, idx) => (
            <div
              key={img.url}
              data-reveal="scale"
              style={{ transitionDelay: `${idx * 60}ms` }}
              className="group relative aspect-[4/3] overflow-hidden border border-sage-dark/40 bg-forest/5 shadow-sm"
            >
              <Image
                src={img.url}
                alt={img.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover object-center saturate-[0.9] transition-transform duration-700 group-hover:scale-105"
              />
              {/* Scrim: always on for captions; hover-reveal only on pointer devices */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-forest/85 via-forest/25 to-transparent transition-opacity duration-300 lg:opacity-70 lg:group-hover:opacity-100"
              />
              <div className="absolute inset-x-5 bottom-5 text-ivory transition-transform duration-300 lg:translate-y-1 lg:group-hover:translate-y-0">
                <span className="block text-xs font-semibold uppercase tracking-widest text-earth-light">
                  {img.category}
                </span>
                <p className="font-serif text-lg font-medium leading-snug">{img.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
