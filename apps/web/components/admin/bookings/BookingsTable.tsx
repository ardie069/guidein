"use client";

import type { Booking } from "@guidein/shared";
import { formatCurrency, formatDate } from "@guidein/shared";
import { Eye, Calendar, User, Hash, ArrowRight } from "lucide-react";
import clsx from "clsx";

type Props = {
  bookings: Booking[];
  onView: (booking: Booking) => void;
};

export default function BookingsTable({ bookings, onView }: Props) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm lg:shadow-none lg:border-none">
      <div className="overflow-x-auto lg:overflow-visible">
        <table className="w-full text-sm text-left border-collapse">
          {/* Header: Muncul hanya di Desktop */}
          <thead className="hidden lg:table-header-group bg-slate-50/50 border-b border-slate-200 text-slate-400">
            <tr>
              <th className="px-6 py-4 font-black uppercase tracking-[0.15em] text-[10px]">
                Ref ID
              </th>
              <th className="px-6 py-4 font-black uppercase tracking-[0.15em] text-[10px]">
                Customer
              </th>
              <th className="px-6 py-4 font-black uppercase tracking-[0.15em] text-[10px]">
                Expedition Date
              </th>
              <th className="px-6 py-4 font-black uppercase tracking-[0.15em] text-[10px]">
                Category
              </th>
              <th className="px-6 py-4 font-black uppercase tracking-[0.15em] text-[10px]">
                Status
              </th>
              <th className="px-6 py-4 font-black uppercase tracking-[0.15em] text-[10px] text-right">
                Total Amount
              </th>
              <th className="px-6 py-4 font-black uppercase tracking-[0.15em] text-[10px] text-center">
                Action
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 block lg:table-row-group">
            {bookings.map((booking) => (
              <tr
                key={booking.id}
                className="group block lg:table-row hover:bg-slate-50/80 transition-all duration-200"
              >
                {/* ID - Paling atas di Mobile */}
                <td className="px-4 py-3 lg:px-6 lg:py-4 block lg:table-cell bg-slate-50/30 lg:bg-transparent">
                  <div className="flex items-center justify-between lg:justify-start gap-2">
                    <div className="flex items-center gap-2">
                      <Hash className="h-3 w-3 text-slate-300" />
                      <span className="font-mono text-[10px] lg:text-xs font-black text-slate-400 group-hover:text-slate-900 transition-colors uppercase tracking-widest">
                        {booking.id.slice(0, 8)}
                      </span>
                    </div>
                    {/* Status Badge pindah ke sini di Mobile biar ringkas */}
                    <div className="lg:hidden">
                      <StatusBadge status={booking.status} />
                    </div>
                  </div>
                </td>

                {/* Customer Info */}
                <td className="px-4 py-3 lg:px-6 lg:py-4 block lg:table-cell">
                  <div className="flex items-center gap-3">
                    <User className="h-4 w-4 text-slate-300 lg:hidden" />
                    <p className="font-black text-slate-900 leading-none uppercase tracking-tight text-sm lg:text-base">
                      {booking.customerName}
                    </p>
                  </div>
                </td>

                {/* Date */}
                <td className="px-4 py-2 lg:px-6 lg:py-4 block lg:table-cell">
                  <div className="flex items-center justify-between lg:justify-start gap-2 text-slate-500 font-bold uppercase text-[10px]">
                    <span className="lg:hidden text-slate-300 tracking-widest">
                      Schedule:
                    </span>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3.5 w-3.5 text-slate-300" />
                      {formatDate(booking.date)}
                    </div>
                  </div>
                </td>

                {/* Category */}
                <td className="px-4 py-2 lg:px-6 lg:py-4 block lg:table-cell">
                  <div className="flex items-center justify-between lg:justify-start">
                    <span className="lg:hidden text-[10px] font-black text-slate-300 uppercase tracking-widest">
                      Category:
                    </span>
                    <CategoryBadge category={booking.category} />
                  </div>
                </td>

                {/* Status (Desktop Only in this Cell) */}
                <td className="hidden lg:table-cell px-6 py-4">
                  <StatusBadge status={booking.status} />
                </td>

                {/* Total - Highlighted in Mobile */}
                <td className="px-4 py-3 lg:px-6 lg:py-4 block lg:table-cell border-t lg:border-t-0 border-slate-50 mt-2 lg:mt-0">
                  <div className="flex items-center justify-between lg:justify-end gap-2">
                    <span className="lg:hidden text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      Total Payment:
                    </span>
                    <span className="font-mono font-black text-slate-900 text-sm lg:text-base">
                      {formatCurrency(booking.total)}
                    </span>
                  </div>
                </td>

                {/* Action - Button Gede di Mobile */}
                <td className="px-4 py-4 lg:px-6 lg:py-4 block lg:table-cell">
                  <button
                    onClick={() => onView(booking)}
                    className="w-full lg:w-auto flex items-center justify-center gap-2 px-4 py-3 lg:p-2 rounded-xl bg-slate-100 lg:bg-transparent text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 transition-all active:scale-95 cursor-pointer"
                  >
                    <Eye className="h-4.5 w-4.5" />
                    <span className="lg:hidden text-[10px] font-black uppercase tracking-[0.2em]">
                      Review Reservation
                    </span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer Mobile Optimization */}
      <div className="px-6 py-5 bg-slate-50/50 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
          Showing {bookings.length} Active Records
        </p>
        <div className="flex items-center gap-1 text-[10px] font-black text-emerald-600 uppercase tracking-widest cursor-pointer hover:underline">
          View Archive <ArrowRight className="h-3 w-3" />
        </div>
      </div>
    </div>
  );
}

// Helper Badge biar rapi
function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[9px] font-black uppercase tracking-widest border shadow-sm",
        status === "approved" &&
          "bg-emerald-50 text-emerald-700 border-emerald-100",
        status === "pending" && "bg-amber-50 text-amber-700 border-amber-100",
        status === "cancelled" && "bg-rose-50 text-rose-700 border-rose-100",
      )}
    >
      <span
        className={clsx(
          "h-1 w-1 rounded-full",
          status === "approved"
            ? "bg-emerald-500"
            : status === "pending"
              ? "bg-amber-500"
              : "bg-rose-500",
        )}
      />
      {status}
    </span>
  );
}

function CategoryBadge({ category }: { category: string }) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[9px] font-black uppercase tracking-widest border",
        category === "open_trip" && "bg-blue-50 text-blue-700 border-blue-100",
        category === "private_trip" &&
          "bg-purple-50 text-purple-700 border-purple-100",
        category === "porter_only" &&
          "bg-amber-50 text-amber-700 border-amber-100",
        category === "equipment_rental" &&
          "bg-slate-50 text-slate-700 border-slate-100",
      )}
    >
      {category.replace("_", " ")}
    </span>
  );
}
