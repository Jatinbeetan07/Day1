export default function LoadingSkeleton() {
  return (
    <div className="space-y-6 animate-pulse" role="status" aria-label="Loading weather forecast">
      {/* Hero Skeleton */}
      <div className="glass-card rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-4 flex-1">
            <div className="h-7 w-48 rounded-xl bg-slate-900/10 dark:bg-white/10" />
            <div className="h-4 w-64 rounded-lg bg-slate-900/10 dark:bg-white/10" />
            <div className="flex items-center gap-5 pt-2">
              <div className="h-24 w-24 rounded-3xl bg-slate-900/10 dark:bg-white/10" />
              <div className="space-y-3">
                <div className="h-14 w-36 rounded-2xl bg-slate-900/10 dark:bg-white/10" />
                <div className="h-5 w-28 rounded-lg bg-slate-900/10 dark:bg-white/10" />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 lg:w-[400px]">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-24 rounded-2xl bg-slate-900/10 dark:bg-white/10"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Hourly Skeleton */}
      <div className="glass-card rounded-3xl p-6">
        <div className="h-5 w-40 rounded-lg bg-slate-900/10 dark:bg-white/10 mb-4" />
        <div className="flex gap-3 overflow-hidden">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
            <div
              key={item}
              className="h-36 min-w-[88px] rounded-2xl bg-slate-900/10 dark:bg-white/10"
            />
          ))}
        </div>
      </div>

      {/* Lower Grid Skeleton */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="glass-card rounded-3xl p-6 lg:col-span-7 h-80 bg-slate-900/10 dark:bg-white/10" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:col-span-5">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="glass-card rounded-3xl h-36 bg-slate-900/10 dark:bg-white/10"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
