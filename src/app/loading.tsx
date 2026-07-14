export default function Loading() {
  return (
    <main className="min-h-screen bg-white dark:bg-navy">
      <section className="relative min-h-[92svh] overflow-hidden bg-navy pt-20">
        <div className="absolute inset-0 bg-navy" />
        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-24 sm:px-6 lg:px-8">
          <div className="h-4 w-64 animate-pulse rounded-md bg-white/20" />
          <div className="mt-6 h-16 max-w-3xl animate-pulse rounded-md bg-white/25 sm:h-24" />
          <div className="mt-5 h-5 max-w-2xl animate-pulse rounded-md bg-white/18" />
          <div className="mt-10 flex gap-3">
            <div className="h-12 w-36 animate-pulse rounded-md bg-white/25" />
            <div className="h-12 w-36 animate-pulse rounded-md bg-white/15" />
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-5 px-4 py-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="h-28 animate-pulse rounded-md border border-navy/10 bg-section dark:border-white/10 dark:bg-white/5"
          />
        ))}
      </section>
    </main>
  );
}
