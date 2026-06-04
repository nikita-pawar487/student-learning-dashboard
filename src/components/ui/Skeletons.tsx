/**
 * Skeleton components for loading states.
 * Uses CSS shimmer animation defined in globals.css.
 * All Server Components — no "use client" needed.
 */

function SkeletonBlock({ className = "" }: { className?: string }) {
  return <div className={`skeleton rounded-lg ${className}`} />;
}

/** Skeleton for a single course card */
function CourseCardSkeleton() {
  return (
    <div className="rounded-2xl bg-surface border border-surface-border p-5 space-y-4">
      <div className="flex items-start justify-between">
        <SkeletonBlock className="w-10 h-10 rounded-xl" />
        <SkeletonBlock className="w-12 h-6 rounded-full" />
      </div>
      <SkeletonBlock className="w-3/4 h-4" />
      <SkeletonBlock className="w-1/2 h-3" />
      <SkeletonBlock className="w-full h-1.5 rounded-full" />
    </div>
  );
}

/** Shown inside Suspense while courses are being fetched */
export function CoursesSkeleton() {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <SkeletonBlock className="w-28 h-4" />
        <SkeletonBlock className="w-16 h-3" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <CourseCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}

/** Full page skeleton shown by loading.tsx */
export function FullPageSkeleton() {
  return (
    <section className="p-4 md:p-6 lg:p-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5 max-w-7xl mx-auto">
        {/* Hero skeleton */}
        <div className="col-span-1 md:col-span-2 lg:col-span-3">
          <div className="rounded-2xl bg-surface border border-surface-border p-6 lg:p-8 space-y-4">
            <SkeletonBlock className="w-32 h-4" />
            <SkeletonBlock className="w-64 h-8" />
            <SkeletonBlock className="w-48 h-4" />
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <SkeletonBlock key={i} className="h-16 rounded-xl" />
              ))}
            </div>
          </div>
        </div>

        {/* Courses skeleton */}
        <div className="col-span-1 md:col-span-2">
          <CoursesSkeleton />
        </div>

        {/* Activity skeleton */}
        <div className="col-span-1 md:col-span-2 lg:col-span-1">
          <div className="rounded-2xl bg-surface border border-surface-border p-5 h-full min-h-64 space-y-4">
            <div className="flex items-center justify-between">
              <SkeletonBlock className="w-20 h-4" />
              <SkeletonBlock className="w-20 h-3" />
            </div>
            <div className="flex gap-1">
              {Array.from({ length: 14 }).map((_, wi) => (
                <div key={wi} className="flex flex-col gap-1">
                  {Array.from({ length: 7 }).map((_, di) => (
                    <SkeletonBlock key={di} className="w-3 h-3 rounded-sm" />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
