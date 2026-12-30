export function SpineSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="aspect-[2/3] rounded-sm bg-ink-200 border border-ink-100" />
      <div className="h-3 bg-ink-200 rounded mt-2 w-4/5" />
      <div className="h-2.5 bg-ink-200 rounded mt-1.5 w-3/5" />
    </div>
  );
}

export function ShelfRowSkeleton({ count = 12 }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-6">
      {Array.from({ length: count }).map((_, i) => <SpineSkeleton key={i} />)}
    </div>
  );
}
