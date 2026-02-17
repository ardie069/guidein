"use client";

export default function GuidesTableSkeleton() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
      <div className="animate-pulse">
        <div className="hidden lg:grid grid-cols-5 gap-4 bg-slate-50/50 border-b border-slate-200 p-4">
          <div className="h-3 w-24 bg-slate-200 rounded-full" />
          <div className="h-3 w-20 bg-slate-200 rounded-full" />
          <div className="h-3 w-28 bg-slate-200 rounded-full" />
          <div className="h-3 w-24 bg-slate-200 rounded-full" />
          <div className="h-3 w-16 bg-slate-200 rounded-full justify-self-center" />
        </div>

        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="p-4 block lg:grid lg:grid-cols-5 gap-4 items-center border-b border-slate-100 last:border-b-0"
          >
            {/* 1. Identity Section */}
            <div className="flex items-center gap-4 mb-4 lg:mb-0">
              <div className="h-10 w-10 rounded-xl bg-slate-100 shrink-0" />
              <div className="space-y-2">
                <div className="h-4 w-32 bg-slate-200 rounded-md" />
                <div className="h-2.5 w-20 bg-slate-100 rounded-md lg:hidden" />{" "}
                {/* ID label di mobile */}
              </div>
            </div>

            {/* 2. Roles Section */}
            <div className="flex gap-2 mb-4 lg:mb-0">
              <div className="h-6 w-14 bg-slate-100 rounded-lg" />
              <div className="h-6 w-14 bg-slate-50 rounded-lg" />
            </div>

            {/* 3. License Info - Layout stack di mobile */}
            <div className="flex items-center justify-between lg:block lg:space-y-2 mb-4 lg:mb-0">
              <div className="h-3 w-16 bg-slate-100 rounded-md lg:hidden" />{" "}
              {/* Label mobile */}
              <div className="flex items-center gap-2">
                <div className="hidden lg:block h-3 w-24 bg-slate-100 rounded-md" />
                <div className="h-5 w-16 bg-slate-200 rounded-full" />
              </div>
            </div>

            {/* 4. Platform Status - Layout stack di mobile */}
            <div className="flex items-center justify-between lg:block mb-4 lg:mb-0">
              <div className="h-3 w-16 bg-slate-100 rounded-md lg:hidden" />{" "}
              {/* Label mobile */}
              <div className="h-7 w-20 bg-slate-100 rounded-full" />
            </div>

            {/* 5. Actions - Full width & border top di mobile */}
            <div className="flex justify-end lg:justify-center gap-2 pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-50">
              <div className="h-9 flex-1 lg:flex-none lg:w-9 bg-slate-100 rounded-xl" />
              <div className="h-9 flex-1 lg:flex-none lg:w-9 bg-slate-50 rounded-xl" />
            </div>
          </div>
        ))}
      </div>

      {/* Footer Skeleton */}
      <div className="p-4 bg-slate-50/30 border-t border-slate-100 flex justify-between items-center">
        <div className="h-3 w-32 bg-slate-200 rounded-full opacity-50" />
        <div className="flex gap-1">
          <div className="h-6 w-6 bg-slate-100 rounded-md" />
          <div className="h-6 w-6 bg-slate-100 rounded-md" />
        </div>
      </div>
    </div>
  );
}
