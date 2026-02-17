"use client";

import clsx from "clsx";
import { Eye, ShieldAlert, ShieldCheck } from "lucide-react";
import { User as UserType } from "@guidein/shared";
import UserStatusBadge from "./UserStatusBadge";
import UserRoleBadge from "./UserRoleBadge";
import { formatDate } from "@guidein/shared";

type Props = {
  users: UserType[];
  onView: (user: UserType) => void;
  onSuspend?: (user: UserType) => void;
  onUnsuspend?: (user: UserType) => void;
};

export default function UsersTable({
  users,
  onView,
  onSuspend,
  onUnsuspend,
}: Props) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
      <div className="overflow-x-auto lg:overflow-visible">
        <table className="w-full text-sm text-left border-collapse">
          {/* Desktop Header */}
          <thead className="hidden lg:table-header-group bg-slate-50/50 border-b border-slate-200">
            <tr>
              <th className="p-4 font-black text-slate-400 uppercase tracking-[0.2em] text-[10px]">
                Identity
              </th>
              <th className="p-4 font-black text-slate-400 uppercase tracking-[0.2em] text-[10px]">
                Role
              </th>
              <th className="p-4 font-black text-slate-400 uppercase tracking-[0.2em] text-[10px]">
                Last Login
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
            {users.map((user) => (
              <tr
                key={user.id}
                className={clsx(
                  "block lg:table-row transition-all duration-200",
                  user.status === "suspended"
                    ? "bg-slate-50/50 opacity-70"
                    : "hover:bg-slate-50/50",
                )}
              >
                {/* Identity */}
                <td className="p-4 block lg:table-cell">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-slate-900 flex items-center justify-center font-black text-white border border-slate-200 shadow-sm">
                      {user.name.charAt(0)}
                    </div>
                    <div className="flex flex-col">
                      <p className="font-black text-slate-900 leading-none uppercase tracking-tighter">
                        {user.name}
                      </p>
                      <p className="text-[10px] text-slate-400 mt-1 font-bold">
                        {user.email}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Role */}
                <td className="px-4 py-2 lg:p-4 block lg:table-cell">
                  <UserRoleBadge role={user.role} />
                </td>

                {/* Last Login */}
                <td className="px-4 py-2 lg:p-4 block lg:table-cell text-xs font-mono text-slate-600">
                  {user.lastLoginAt ? formatDate(user.lastLoginAt) : "Never"}
                </td>

                {/* Status */}
                <td className="px-4 py-2 lg:p-4 block lg:table-cell">
                  <UserStatusBadge status={user.status} />
                </td>

                {/* Actions */}
                <td className="p-4 block lg:table-cell">
                  <div className="flex items-center justify-end lg:justify-center gap-2 border-t lg:border-t-0 border-slate-50 pt-3 lg:pt-0 mt-2 lg:mt-0">
                    {/* View */}
                    <button
                      onClick={() => onView(user)}
                      className="flex-1 lg:flex-none flex justify-center p-2.5 lg:p-2 rounded-xl text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-all active:scale-90"
                    >
                      <Eye className="h-4.5 w-4.5" />
                    </button>

                    {/* Suspend / Restore */}
                    {user.status === "active" && onSuspend ? (
                      <button
                        onClick={() => onSuspend(user)}
                        className="flex-1 lg:flex-none flex justify-center p-2.5 lg:p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-all active:scale-90"
                      >
                        <ShieldAlert className="h-4.5 w-4.5" />
                      </button>
                    ) : user.status === "suspended" && onUnsuspend ? (
                      <button
                        onClick={() => onUnsuspend(user)}
                        className="flex-1 lg:flex-none flex justify-center p-2.5 lg:p-2 rounded-xl text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 transition-all active:scale-90"
                      >
                        <ShieldCheck className="h-4.5 w-4.5" />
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
