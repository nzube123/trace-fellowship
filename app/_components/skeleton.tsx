type SkeletonProps = {
  count?: number;
};

export default function Skeleton({ count = 4 }: SkeletonProps) {
  return (
    <div className="space-y-4 p-6">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="animate-pulse rounded-3xl border border-slate-200 bg-slate-100 p-5">
          <div className="mb-4 h-5 w-1/3 rounded-full bg-slate-200"></div>
          <div className="space-y-3">
            <div className="h-4 rounded-full bg-slate-200"></div>
            <div className="h-4 rounded-full bg-slate-200"></div>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="h-3 rounded-full bg-slate-200"></div>
            <div className="h-3 rounded-full bg-slate-200"></div>
            <div className="h-3 rounded-full bg-slate-200"></div>
          </div>
        </div>
      ))}
    </div>
  );
}
