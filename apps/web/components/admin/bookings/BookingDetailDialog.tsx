"use client";

import type { Booking } from "@guidein/shared";
import { X, Info, Clock, User, CheckCircle2, Hash } from "lucide-react";
import clsx from "clsx";

type Props = {
  booking: Booking;
  onClose: () => void;
};

export default function BookingDetailDialog({ booking, onClose }: Props) {
  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center bg-slate-950/40 backdrop-blur-sm p-4 animate-in fade-in duration-300">
      <div className="w-full max-w-md max-h-[90vh] flex flex-col rounded-[2rem] sm:rounded-[2.5rem] bg-white shadow-2xl border border-slate-100 overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="shrink-0 bg-slate-900 p-6 sm:p-8 text-white relative overflow-hidden">
          {/* Accent Decor */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 rounded-full blur-2xl -mr-8 -mt-8" />

          <div className="flex justify-between items-start mb-6 relative z-10">
            <div className="px-3 py-1 bg-emerald-500/20 rounded-full border border-emerald-500/30">
              <span className="text-[9px] font-black uppercase tracking-[0.2em] text-emerald-400">
                Booking Pass
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-white/10 rounded-full transition-colors text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative z-10">
            <h2 className="text-xl sm:text-2xl font-black tracking-tighter uppercase leading-none">
              Order Details
            </h2>
            <div className="flex items-center gap-2 mt-2">
              <Hash className="h-3 w-3 text-slate-500" />
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">
                {booking.id.toUpperCase()}
              </p>
            </div>
          </div>
        </div>

        {/* CONTENT AREA - Scrollable (flex-1) */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 sm:p-8 space-y-6">
          {/* Detail Information Grid */}
          <div className="space-y-5">
            <DetailRow
              icon={<User className="h-4 w-4" />}
              label="Customer"
              value={booking.customerName}
            />
            <DetailRow
              icon={<Clock className="h-4 w-4" />}
              label="Expedition Date"
              value={booking.date}
            />
            <DetailRow
              icon={<Info className="h-4 w-4" />}
              label="Platform Status"
              value={
                <span
                  className={clsx(
                    "px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border",
                    booking.status === "approved"
                      ? "bg-emerald-50 text-emerald-600 border-emerald-100"
                      : "bg-slate-50 text-slate-500 border-slate-200",
                  )}
                >
                  {booking.status}
                </span>
              }
            />
          </div>

          {/* Price Highlight Section */}
          <div className="p-5 sm:p-6 bg-slate-50 rounded-[2rem] border border-slate-100 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest truncate">
                Total Transaction
              </p>
              <p className="text-xl sm:text-2xl font-black text-slate-900 mt-1 truncate">
                Rp {booking.total.toLocaleString("id-ID")}
              </p>
            </div>
            <div className="h-12 w-12 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-slate-100 shrink-0">
              <CheckCircle2 className="h-6 w-6 text-emerald-500" />
            </div>
          </div>
        </div>

        {/* FOOTER ACTION - Locked (flex-shrink-0) */}
        <div className="shrink-0 p-6 sm:p-8 pt-0 bg-white">
          <button
            onClick={onClose}
            className="w-full py-4 rounded-2xl bg-slate-900 text-white font-black text-[10px] uppercase tracking-[0.2em] hover:bg-emerald-600 transition-all active:scale-95 shadow-xl shadow-slate-200 cursor-pointer"
          >
            Close Expedition Data
          </button>
        </div>
      </div>
    </div>
  );
}

function DetailRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 group">
      <div className="flex items-center gap-2 text-slate-400 group-hover:text-emerald-600 transition-colors">
        <span className="scale-75 origin-left">{icon}</span>
        <span className="text-[9px] font-black uppercase tracking-[0.15em]">
          {label}
        </span>
      </div>
      <div className="text-xs sm:text-sm font-bold text-slate-900 truncate pl-5 sm:pl-0">
        {value}
      </div>
    </div>
  );
}
