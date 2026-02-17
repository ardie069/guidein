"use client";

import clsx from "clsx";
import { Eye, ShieldAlert, ShieldCheck, Mountain, Luggage } from "lucide-react";
import { Guide } from "@guidein/shared";
import GuideStatusBadge from "./GuideStatusBadge";
import LicenseStatusBadge from "./LicenseStatusBadge";

type Props = {
  guides: Guide[];
  onView: (guide: Guide) => void;
  onSuspend?: (guide: Guide) => void;
  onUnsuspend?: (guide: Guide) => void;
};

export default function GuidesTable({
  guides,
  onView,
  onSuspend,
  onUnsuspend,
}: Props) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
      <div className="overflow-x-auto lg:overflow-visible">
        <table className="w-full text-sm text-left border-collapse">
          {/* Header: Sembunyikan di mobile, muncul di Desktop */}
          <thead className="hidden lg:table-header-group bg-slate-50/50 border-b border-slate-200">
            <tr>
              <th className="p-4 font-black text-slate-400 uppercase tracking-[0.2em] text-[10px]">
                Identity
              </th>
              <th className="p-4 font-black text-slate-400 uppercase tracking-[0.2em] text-[10px]">
                Roles
              </th>
              <th className="p-4 font-black text-slate-400 uppercase tracking-[0.2em] text-[10px]">
                License
              </th>
              <th className="p-4 font-black text-slate-400 uppercase tracking-[0.2em] text-[10px]">
                Status
              </th>
              <th className="p-4 text-center font-black text-slate-400 uppercase tracking-[0.2em] text-[10px]">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 block lg:table-row-group">
            {guides.map((guide) => (
              <tr
                key={guide.id}
                className={clsx(
                  "block lg:table-row transition-all duration-200",
                  guide.status === "inactive"
                    ? "bg-slate-50/50 opacity-60"
                    : "hover:bg-slate-50/50",
                )}
              >
                {/* Identity & Avatar */}
                <td className="p-4 block lg:table-cell">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-slate-900 flex items-center justify-center font-black text-white border border-slate-200 shrink-0 shadow-sm">
                      {guide.personName.charAt(0)}
                    </div>
                    <div className="flex flex-col">
                      <p className="font-black text-slate-900 leading-none uppercase tracking-tighter">
                        {guide.personName}
                      </p>
                      <p className="lg:hidden text-[10px] text-slate-400 mt-1 font-bold uppercase tracking-widest">
                        ID: #{guide.id.slice(0, 5)}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Roles: Flex-wrap di mobile */}
                <td className="px-4 py-2 lg:p-4 block lg:table-cell">
                  <div className="flex flex-wrap gap-1.5">
                    {guide.roles.map((role) => (
                      <span
                        key={role}
                        className={clsx(
                          "px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-widest flex items-center gap-1 border",
                          role === "guide"
                            ? "bg-emerald-50 text-emerald-700 border-emerald-100"
                            : "bg-blue-50 text-blue-700 border-blue-100",
                        )}
                      >
                        {role === "guide" ? (
                          <Mountain className="h-2.5 w-2.5" />
                        ) : (
                          <Luggage className="h-2.5 w-2.5" />
                        )}
                        {role}
                      </span>
                    ))}
                  </div>
                </td>

                {/* License: Ringkas di mobile */}
                <td className="px-4 py-2 lg:p-4 block lg:table-cell">
                  <div className="flex lg:flex-col items-center lg:items-start justify-between lg:justify-start gap-2">
                    <span className="lg:hidden text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      License:
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-slate-700 font-bold text-xs italic hidden lg:inline">
                        {guide.license?.authority ?? "-"}
                      </span>
                      {guide.license ? (
                        <LicenseStatusBadge
                          validUntil={guide.license.validUntil}
                        />
                      ) : (
                        <span className="text-[10px] font-bold text-slate-300 uppercase italic">
                          Not Filed
                        </span>
                      )}
                    </div>
                  </div>
                </td>

                {/* Platform Status */}
                <td className="px-4 py-2 lg:p-4 block lg:table-cell">
                  <div className="flex items-center justify-between lg:justify-start">
                    <span className="lg:hidden text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      System:
                    </span>
                    <GuideStatusBadge status={guide.status} />
                  </div>
                </td>

                {/* Actions: Full width button group di mobile */}
                <td className="p-4 block lg:table-cell">
                  <div className="flex items-center justify-end lg:justify-center gap-2 border-t lg:border-t-0 border-slate-50 pt-3 lg:pt-0 mt-2 lg:mt-0">
                    <button
                      onClick={() => onView(guide)}
                      className="flex-1 lg:flex-none flex justify-center p-2.5 lg:p-2 rounded-xl text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-all active:scale-90 cursor-pointer"
                    >
                      <Eye className="h-4.5 w-4.5" />
                      <span className="lg:hidden ml-2 text-[10px] font-black uppercase tracking-widest">
                        View Detail
                      </span>
                    </button>

                    {guide.status === "active" && onSuspend ? (
                      <button
                        onClick={() => onSuspend(guide)}
                        className="flex-1 lg:flex-none flex justify-center p-2.5 lg:p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-all active:scale-90 cursor-pointer"
                      >
                        <ShieldAlert className="h-4.5 w-4.5" />
                        <span className="lg:hidden ml-2 text-[10px] font-black uppercase tracking-widest">
                          Suspend
                        </span>
                      </button>
                    ) : guide.status === "suspended" && onUnsuspend ? (
                      <button
                        onClick={() => onUnsuspend(guide)}
                        className="flex-1 lg:flex-none flex justify-center p-2.5 lg:p-2 rounded-xl text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 transition-all active:scale-90 cursor-pointer"
                      >
                        <ShieldCheck className="h-4.5 w-4.5" />
                        <span className="lg:hidden ml-2 text-[10px] font-black uppercase tracking-widest">
                          Restore
                        </span>
                      </button>
                    ) : null}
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
