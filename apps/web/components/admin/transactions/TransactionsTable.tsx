"use client";

import { Transaction } from "@guidein/shared";
import { formatCurrency, formatDate } from "@guidein/shared";
import {
  ArrowUpDown,
  ChevronUp,
  ChevronDown,
  Eye,
  Receipt,
  User,
} from "lucide-react";
import clsx from "clsx";

type SortKey = "date" | "total" | "status";
type SortOrder = "asc" | "desc";

type Props = {
  transactions: Transaction[];
  sortKey: SortKey;
  sortOrder: SortOrder;
  onSort: (key: SortKey) => void;
  onView: (trx: Transaction) => void;
};

// Polished Sort Icon Component
const SortIcon = ({ active, order }: { active: boolean; order: SortOrder }) => {
  if (!active) return <ArrowUpDown className="ml-2 h-3 w-3 opacity-30" />;
  return order === "asc" ? (
    <ChevronUp className="ml-2 h-3 w-3 text-emerald-600 transition-all" />
  ) : (
    <ChevronDown className="ml-2 h-3 w-3 text-emerald-600 transition-all" />
  );
};

export default function TransactionsTable({
  transactions,
  sortKey,
  sortOrder,
  onSort,
  onView,
}: Props) {
  return (
    <div className="overflow-x-auto lg:overflow-visible">
      <table className="w-full text-sm text-left border-collapse">
        {/* Header Desktop Only */}
        <thead className="hidden lg:table-header-group border-b border-slate-100 bg-slate-50/50 text-slate-500">
          <tr>
            <th className="px-6 py-4 font-black uppercase tracking-[0.15em] text-[10px]">
              Reference
            </th>
            <th
              onClick={() => onSort("date")}
              className="cursor-pointer px-6 py-4 font-black uppercase tracking-[0.15em] text-[10px] hover:text-slate-900 transition-colors"
            >
              <div className="flex items-center">
                Posting Date{" "}
                <SortIcon active={sortKey === "date"} order={sortOrder} />
              </div>
            </th>
            <th className="px-6 py-4 font-black uppercase tracking-[0.15em] text-[10px]">
              Vendor/Partner
            </th>
            <th
              onClick={() => onSort("status")}
              className="cursor-pointer px-6 py-4 font-black uppercase tracking-[0.15em] text-[10px] hover:text-slate-900 transition-colors"
            >
              <div className="flex items-center">
                Status{" "}
                <SortIcon active={sortKey === "status"} order={sortOrder} />
              </div>
            </th>
            <th
              onClick={() => onSort("total")}
              className="cursor-pointer px-6 py-4 font-black uppercase tracking-[0.15em] text-[10px] text-right hover:text-slate-900 transition-colors"
            >
              <div className="flex items-center justify-end">
                Total Amount{" "}
                <SortIcon active={sortKey === "total"} order={sortOrder} />
              </div>
            </th>
            <th className="px-6 py-4 font-black uppercase tracking-[0.15em] text-[10px] text-center">
              Action
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100 block lg:table-row-group">
          {transactions.map((trx) => (
            <tr
              key={trx.id}
              className="group block lg:table-row hover:bg-slate-50/80 transition-all duration-200"
            >
              {/* Reference ID - Mobile Card Header */}
              <td className="px-4 py-3 lg:px-6 lg:py-4 block lg:table-cell bg-slate-50/50 lg:bg-transparent">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Receipt className="h-3.5 w-3.5 text-slate-300" />
                    <span className="font-mono text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      {trx.id}
                    </span>
                  </div>
                  <div className="lg:hidden">
                    <StatusBadge status={trx.status} />
                  </div>
                </div>
              </td>

              {/* Date */}
              <td className="px-4 py-2 lg:px-6 lg:py-4 block lg:table-cell">
                <div className="flex justify-between lg:block">
                  <span className="lg:hidden text-[10px] font-black text-slate-300 uppercase tracking-widest">
                    Date:
                  </span>
                  <span className="text-xs font-bold text-slate-600 uppercase tracking-tight">
                    {formatDate(trx.date)}
                  </span>
                </div>
              </td>

              {/* Vendor */}
              <td className="px-4 py-2 lg:px-6 lg:py-4 block lg:table-cell">
                <div className="flex items-center gap-2">
                  <div className="h-6 w-6 rounded-lg bg-slate-900 flex items-center justify-center text-white shrink-0">
                    <User className="h-3 w-3" />
                  </div>
                  <span className="font-black text-slate-900 text-[11px] uppercase truncate">
                    {trx.vendorName}
                  </span>
                </div>
              </td>

              {/* Status (Hidden in Mobile Cell, already in Header) */}
              <td className="hidden lg:table-cell px-6 py-4">
                <StatusBadge status={trx.status} />
              </td>

              {/* Total Amount */}
              <td className="px-4 py-3 lg:px-6 lg:py-4 block lg:table-cell mt-2 border-t lg:border-t-0 border-slate-50">
                <div className="flex items-center justify-between lg:justify-end gap-2">
                  <span className="lg:hidden text-[10px] font-black text-slate-300 uppercase tracking-widest">
                    Total Bill:
                  </span>
                  <span className="font-mono font-black text-slate-900 text-sm">
                    {formatCurrency(trx.total)}
                  </span>
                </div>
              </td>

              {/* Action */}
              <td className="px-4 py-4 lg:px-6 lg:py-4 block lg:table-cell">
                <button
                  onClick={() => onView(trx)}
                  className="w-full lg:w-auto flex items-center justify-center gap-2 px-4 py-3 lg:p-2 rounded-xl bg-slate-900 lg:bg-transparent text-white lg:text-slate-400 hover:lg:text-emerald-600 transition-all cursor-pointer"
                >
                  <Eye className="h-4 w-4" />
                  <span className="lg:hidden text-[10px] font-black uppercase tracking-widest">
                    View Audit Details
                  </span>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[9px] font-black uppercase tracking-widest border shadow-sm",
        status === "paid"
          ? "bg-emerald-50 text-emerald-700 border-emerald-100"
          : "bg-amber-50 text-amber-700 border-amber-100",
      )}
    >
      <span
        className={clsx(
          "h-1 w-1 rounded-full",
          status === "paid" ? "bg-emerald-500" : "bg-amber-500",
        )}
      />
      {status}
    </span>
  );
}
