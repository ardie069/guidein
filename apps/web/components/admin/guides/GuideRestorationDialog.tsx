"use client";

import clsx from "clsx";
import { ShieldCheck, X, CheckCircle2, Loader2, Info } from "lucide-react";
import { Guide } from "@guidein/shared";

type Props = {
  guide: Guide;
  isLoading?: boolean;
  onConfirm: () => void;
  onClose: () => void;
};

export default function GuideRestorationDialog({
  guide,
  isLoading,
  onConfirm,
  onClose,
}: Props) {
  return (
    <div className="fixed inset-0 z-120 flex items-center justify-center bg-slate-950/40 backdrop-blur-sm p-4 animate-in fade-in duration-300">
      <div className="w-full max-w-sm max-h-[90vh] flex flex-col rounded-[2.5rem] bg-white shadow-2xl border border-emerald-100 overflow-hidden animate-in zoom-in-95 duration-200">
        {/* HEADER - Fixed */}
        <div className="shrink-0 p-6 sm:p-8 pb-0 flex justify-between items-start">
          <div className="p-4 bg-emerald-50 rounded-[2rem] border border-emerald-100 shadow-sm shadow-emerald-100">
            <ShieldCheck className="h-8 w-8 text-emerald-600" />
          </div>
          <button
            onClick={onClose}
            disabled={isLoading}
            className="p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-all cursor-pointer disabled:opacity-50"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* CONTENT - Scrollable */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 sm:p-8 space-y-4">
          <div className="space-y-2">
            <h2 className="text-2xl font-black text-slate-900 tracking-tighter uppercase leading-none">
              Restore <span className="text-emerald-600">Access?</span>
            </h2>
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-3 mt-4">
              <Info className="h-4 w-4 text-slate-400 mt-0.5 shrink-0" />
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                Kamu akan mengaktifkan kembali akun
                <span className="font-black text-slate-900 mx-1 uppercase tracking-tight">
                  <q>{guide?.personName}</q>
                </span>
                ke dalam platform GUIDEin. Pastikan dokumen terbaru sudah valid.
              </p>
            </div>
          </div>
        </div>

        <div className="shrink-0 p-6 sm:p-8 pt-0 bg-white border-t border-slate-50 flex flex-col gap-3">
          <button
            type="button"
            onClick={onConfirm}
            disabled={isLoading}
            className={clsx(
              "w-full px-6 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 shadow-xl shadow-emerald-100",
              isLoading
                ? "bg-emerald-300 cursor-not-allowed text-white"
                : "bg-emerald-600 text-white hover:bg-emerald-700 active:scale-95 cursor-pointer",
            )}
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Restoring...</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="h-4 w-4" />
                Confirm Restoration
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            disabled={isLoading}
            className="w-full px-6 py-4 rounded-2xl border border-slate-200 text-[10px] font-black uppercase tracking-widest text-slate-500 hover:bg-slate-50 transition-all active:scale-95 disabled:opacity-50"
          >
            Wait, Review Again
          </button>
        </div>
      </div>
    </div>
  );
}
