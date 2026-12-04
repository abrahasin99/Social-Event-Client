export function SkeletonCard() {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800">

      <div className="h-48 animate-pulse bg-slate-100 dark:bg-slate-800" />

      <div className="space-y-4 p-5">

        <div className="h-3 w-28 animate-pulse rounded bg-slate-100 dark:bg-slate-800" />

        <div className="h-6 w-3/4 animate-pulse rounded bg-slate-100 dark:bg-slate-800" />

        <div className="h-4 w-full animate-pulse rounded bg-slate-100 dark:bg-slate-800" />

        <div className="h-10 animate-pulse rounded-full bg-slate-100 dark:bg-slate-800" />

      </div>
    </div>
  );
}