// Shown by Next.js while the teams page is being prepared: pulsing grey cards
export default function Loading() {
  return (
    <div role="status" className="mx-auto max-w-6xl px-gutter py-12">
      <span className="sr-only">Loading the teams…</span>
      <div className="h-12 w-48 rounded-card bg-pitch-100 motion-safe:animate-pulse dark:bg-pitch-900" />
      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div key={n} className="h-48 rounded-card bg-pitch-100 motion-safe:animate-pulse dark:bg-pitch-900" />
        ))}
      </div>
    </div>
  );
}
