/**
 * Root navigation fallback shown while a route's server components stream.
 * Matches the studio's ivory/forest palette so there is no flash of
 * unstyled content between pages.
 */
export default function Loading() {
  return (
    <div
      className="min-h-screen bg-ivory flex flex-col items-center justify-center px-6"
      role="status"
      aria-label="Loading"
    >
      <div className="text-center">
        <span className="block text-[11px] uppercase tracking-[0.35em] text-earth font-semibold mb-6">
          RBS Yoga Studio
        </span>

        <div className="flex items-end justify-center gap-1.5 h-8" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => (
            <span
              key={i}
              className="w-1 h-full bg-forest/70 rounded-full animate-breathe"
              style={{ animationDelay: `${i * 120}ms` }}
            />
          ))}
        </div>

        <span className="sr-only">Loading…</span>
      </div>
    </div>
  );
}
