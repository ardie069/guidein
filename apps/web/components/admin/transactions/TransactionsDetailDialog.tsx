"use client";

import clsx from "clsx";
import { Transaction } from "@guidein/shared";
import { formatCurrency, formatDate } from "@guidein/shared";
import {
  X,
  Receipt,
  Calendar,
  User,
  ShoppingBag,
  Printer,
  Clock,
} from "lucide-react";

type Props = {
  transaction: Transaction;
  onClose: () => void;
};

export default function TransactionDetailDialog({
  transaction,
  onClose,
}: Props) {
  return (
    <div className="fixed inset-0 z-120 flex items-center justify-center bg-slate-950/40 backdrop-blur-sm p-4 animate-in fade-in duration-300">
      <div className="w-full max-w-md max-h-[90vh] flex flex-col rounded-[2.5rem] bg-white shadow-2xl border border-slate-100 overflow-hidden animate-in zoom-in-95 duration-200">
        {/* 1. HEADER - Fixed (flex-shrink-0) */}
        <div className="shrink-0 bg-slate-900 p-6 sm:p-8 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl -mr-10 -mt-10" />

          <div className="flex justify-between items-start mb-6 relative z-10">
            <div className="p-3 bg-emerald-500/20 rounded-2xl border border-emerald-500/20 shadow-inner">
              <Receipt className="h-6 w-6 text-emerald-400" />
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/10 rounded-full transition-colors cursor-pointer text-slate-400 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="relative z-10">
            <h2 className="text-xl sm:text-2xl font-black tracking-tighter uppercase leading-none">
              Financial <span className="text-emerald-500">Record</span>
            </h2>
            <p className="text-[10px] font-bold text-slate-500 tracking-[0.2em] mt-2 uppercase">
              Audit No: {transaction.id.toUpperCase()}
            </p>
          </div>
        </div>

        {/* 2. CONTENT - Area Scrollable (flex-1) */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 sm:p-8 pt-4 sm:pt-6 space-y-8">
          {/* Metadata Grid */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="h-px flex-1 bg-slate-100" />
              <span className="text-[9px] font-black text-slate-300 uppercase tracking-[0.3em]">
                Ledger Info
              </span>
              <div className="h-px flex-1 bg-slate-100" />
            </div>

            <InfoRow
              icon={<Calendar />}
              label="Posting Date"
              value={formatDate(transaction.date)}
            />
            <InfoRow
              icon={<User />}
              label="Recipient"
              value={transaction.vendorName}
            />

            <div className="flex justify-between items-center py-1">
              <div className="flex items-center gap-2 text-slate-400">
                <Clock className="h-3.5 w-3.5" />
                <span className="text-[10px] font-black uppercase tracking-widest">
                  Auth Status
                </span>
              </div>
              <span
                className={clsx(
                  "px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border",
                  transaction.status === "paid"
                    ? "bg-emerald-50 text-emerald-600 border-emerald-100"
                    : "bg-amber-50 text-amber-600 border-amber-100",
                )}
              >
                {transaction.status}
              </span>
            </div>
          </div>

          {/* Invoice Items */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <ShoppingBag className="h-3.5 w-3.5 text-slate-400" />
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                Invoice Items
              </h3>
            </div>

            <div className="bg-slate-50 rounded-[2rem] border border-slate-100 p-6 space-y-4">
              <ul className="space-y-3">
                {transaction.items.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex justify-between items-start gap-4"
                  >
                    <span className="text-xs font-bold text-slate-600 uppercase tracking-tight">
                      {item.label}
                    </span>
                    <span className="font-mono text-xs font-black text-slate-900 shrink-0">
                      {formatCurrency(item.amount)}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Grand Total */}
              <div className="mt-4 pt-4 border-t border-slate-200 flex justify-between items-center">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  Settlement Total
                </span>
                <span className="text-xl font-black text-emerald-600 font-mono tracking-tighter">
                  {formatCurrency(transaction.total)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 3. FOOTER - Fixed (flex-shrink-0) */}
        <div className="shrink-0 p-6 sm:p-8 bg-slate-50 border-t border-slate-100 flex flex-col gap-3">
          <button
            onClick={() =>
              window.open(
                `/dashboard/transactions/print/${transaction.id}`,
                "_blank",
                "noopener,noreferrer",
              )
            }
            className="w-full py-4 rounded-2xl bg-slate-900 text-white font-black text-[10px] uppercase tracking-[0.2em] hover:bg-emerald-600 transition-all active:scale-95 flex items-center justify-center gap-2 shadow-xl shadow-slate-200 cursor-pointer"
          >
            <Printer className="h-4 w-4 text-emerald-400" />
            Print Official Receipt
          </button>
          <button
            onClick={onClose}
            className="w-full py-3 rounded-2xl border border-slate-200 text-slate-400 font-black text-[10px] uppercase tracking-widest hover:bg-white hover:text-slate-900 transition-all cursor-pointer"
          >
            Close Audit Log
          </button>
        </div>
      </div>
    </div>
  );
}

// Helper: Responsive Info Row
function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 group">
      <div className="flex items-center gap-2 text-slate-400 group-hover:text-emerald-600 transition-colors">
        <span className="scale-75 origin-left">{icon}</span>
        <span className="text-[9px] font-black uppercase tracking-widest">
          {label}
        </span>
      </div>
      <span className="text-xs font-bold text-slate-900 pl-5 sm:pl-0 truncate">
        {value}
      </span>
    </div>
  );
}
