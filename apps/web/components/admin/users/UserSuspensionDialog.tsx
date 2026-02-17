"use client";

import { useState } from "react";
import { AlertOctagon, X, ShieldAlert, Loader2, Info } from "lucide-react";
import { User } from "@guidein/shared";
import clsx from "clsx";

type Props = {
  user: User;
  isLoading?: boolean;
  onCancel: () => void;
  onConfirm: (reason?: string) => void;
};

export default function UserSuspensionDialog({
  user,
  isLoading,
  onCancel,
  onConfirm,
}: Props) {
  const [reason, setReason] = useState("");

  return (
    <div className="fixed inset-0 z-120 flex items-center justify-center bg-slate-950/60 backdrop-blur-md p-4 animate-in fade-in duration-300">
      <div className="w-full max-w-md max-h-[90vh] flex flex-col rounded-[2.5rem] bg-white shadow-2xl border border-rose-100 overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="shrink-0 p-6 sm:p-8 pb-0 flex justify-between items-start">
          <div className="p-4 bg-rose-50 rounded-[2rem] border border-rose-100 shadow-sm shadow-rose-100">
            <AlertOctagon className="h-8 w-8 text-rose-600 animate-pulse" />
          </div>

          <button
            onClick={onCancel}
            disabled={isLoading}
            className="p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-all cursor-pointer disabled:opacity-50"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-black text-slate-900 tracking-tighter uppercase leading-none">
              Suspend <span className="text-rose-600">User?</span>
            </h2>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-3 mt-4">
              <Info className="h-4 w-4 text-slate-400 mt-0.5 shrink-0" />
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                Kamu akan membekukan akses sistem milik
                <span className="font-black text-slate-900 mx-1 uppercase tracking-tight">
                  <q>{user?.name}</q>
                </span>
                . User tidak akan bisa login atau melakukan transaksi selama
                status suspend aktif.
              </p>
            </div>
          </div>

          <div className="space-y-2.5">
            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">
              Suspension Reason
            </label>

            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Contoh: Aktivitas mencurigakan, pelanggaran kebijakan, atau permintaan manual..."
              rows={3}
              className={clsx(
                "w-full rounded-[1.5rem] border border-slate-200 bg-white px-5 py-4 text-sm text-slate-700",
                "focus:outline-none focus:ring-4 focus:ring-rose-500/10 focus:border-rose-500 transition-all",
                "placeholder:text-slate-300 placeholder:font-medium resize-none",
              )}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="shrink-0 p-6 sm:p-8 pt-0 bg-white border-t border-slate-50 flex flex-col sm:flex-row gap-3">
          <button
            onClick={onCancel}
            disabled={isLoading}
            className="flex-1 order-2 sm:order-1 px-6 py-4 rounded-2xl border border-slate-200 text-[10px] font-black uppercase tracking-widest text-slate-500 hover:bg-slate-50 transition-all active:scale-95 disabled:opacity-50 cursor-pointer"
          >
            Cancel
          </button>

          <button
            onClick={() => onConfirm(reason)}
            disabled={isLoading || !reason.trim()}
            className={clsx(
              "flex-1 order-1 sm:order-2 px-6 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 shadow-xl shadow-rose-100",
              "bg-rose-600 text-white hover:bg-rose-700 active:scale-95",
              "disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none disabled:cursor-not-allowed",
            )}
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <ShieldAlert className="h-4 w-4" />
            )}
            {isLoading ? "Processing..." : "Confirm Suspend"}
          </button>
        </div>
      </div>
    </div>
  );
}
