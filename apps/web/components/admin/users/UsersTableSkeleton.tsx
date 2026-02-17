"use client";

export default function UsersTableSkeleton() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm animate-pulse">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left border-collapse">
          <thead className="hidden lg:table-header-group bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="p-4 text-[10px] uppercase tracking-widest text-slate-300 font-black">
                Identity
              </th>
              <th className="p-4 text-[10px] uppercase tracking-widest text-slate-300 font-black">
                Role
              </th>
              <th className="p-4 text-[10px] uppercase tracking-widest text-slate-300 font-black">
                Status
              </th>
              <th className="p-4 text-center text-[10px] uppercase tracking-widest text-slate-300 font-black">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 block lg:table-row-group">
            {Array.from({ length: 6 }).map((_, i) => (
              <tr key={i} className="block lg:table-row">
                {/* Identity */}
                <td className="p-4 block lg:table-cell">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-slate-200" />
                    <div className="space-y-2 w-full">
                      <div className="h-3 w-32 bg-slate-200 rounded" />
                      <div className="h-2 w-20 bg-slate-100 rounded lg:hidden" />
                    </div>
                  </div>
                </td>

                {/* Role */}
                <td className="px-4 py-2 lg:p-4 block lg:table-cell">
                  <div className="flex gap-2">
                    <div className="h-5 w-16 bg-slate-200 rounded-md" />
                    <div className="h-5 w-14 bg-slate-100 rounded-md" />
                  </div>
                </td>

                {/* Status */}
                <td className="px-4 py-2 lg:p-4 block lg:table-cell">
                  <div className="h-5 w-20 bg-slate-200 rounded-full" />
                </td>

                {/* Actions */}
                <td className="p-4 block lg:table-cell">
                  <div className="flex justify-end lg:justify-center gap-2">
                    <div className="h-9 w-9 bg-slate-200 rounded-xl" />
                    <div className="h-9 w-9 bg-slate-200 rounded-xl" />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
