"use client";

import { useState, useMemo } from "react";
import { History, Filter, DollarSign } from "lucide-react";
import type { Transaction } from "@guidein/shared";
import { useTransactions } from "@/lib/queries/transactions.query";
import TransactionsTable from "./TransactionsTable";
import TransactionDetailDialog from "./TransactionsDetailDialog";

export default function TransactionsView() {
  const [sortKey, setSortKey] = useState<"date" | "total" | "status">("date");
  const [fromDate, setFromDate] = useState<string>("");
  const [toDate, setToDate] = useState<string>("");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [selected, setSelected] = useState<Transaction | null>(null);

  const { data = [], isLoading } = useTransactions("");

  const filterThisMonth = () => {
    const now = new Date();

    const firstDay = new Date(now.getFullYear(), now.getMonth(), 1)
      .toISOString()
      .split("T")[0];

    const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0)
      .toISOString()
      .split("T")[0];

    setFromDate(firstDay);
    setToDate(lastDay);
  };

  const filteredAndSortedTransactions = useMemo(() => {
    const statusWeight: Partial<Record<Transaction["status"], number>> = {
      pending: 1,
      paid: 2,
    };

    const filtered = data.filter((trx) => {
      if (!fromDate && !toDate) return true;

      const trxTime = new Date(trx.date).getTime();

      const fromTime = fromDate ? new Date(fromDate).getTime() : null;
      const toTime = toDate ? new Date(toDate).getTime() : null;

      if (fromTime && trxTime < fromTime) return false;
      if (toTime && trxTime > toTime) return false;

      return true;
    });

    return [...filtered].sort((a, b) => {
      let valueA: number = 0;
      let valueB: number = 0;

      if (sortKey === "date") {
        valueA = new Date(a.date).getTime();
        valueB = new Date(b.date).getTime();
      } else if (sortKey === "total") {
        valueA = a.total;
        valueB = b.total;
      } else if (sortKey === "status") {
        valueA = statusWeight[a.status] ?? 0;
        valueB = statusWeight[b.status] ?? 0;
      }

      return sortOrder === "asc" ? valueA - valueB : valueB - valueA;
    });
  }, [data, sortKey, sortOrder, fromDate, toDate]);

  if (isLoading) return <LoadingAudit />;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header View - Responsive layout */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-2">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 bg-slate-900 rounded-4xl flex items-center justify-center shadow-lg shadow-slate-100 shrink-0">
            <History className="h-6 w-6 text-emerald-400" />
          </div>
          <div>
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-tighter">
              Audit Trail
            </h3>
            <p className="text-[9px] text-slate-400 font-bold uppercase tracking-[0.2em]">
              Financial Ledger & System Logs
            </p>
          </div>
        </div>

        {/* Mobile Sort Trigger Indicator */}
        <div className="flex items-center gap-2 self-start sm:self-center px-3 py-1.5 bg-emerald-50 rounded-lg">
          <Filter className="h-3 w-3 text-emerald-600" />
          <span className="text-[9px] font-black text-emerald-700 uppercase tracking-widest">
            Sorted by {sortKey} ({sortOrder})
          </span>
        </div>
      </div>

      {/* Soting range */}
      <div className="flex flex-col sm:flex-row gap-3 sm:items-end px-2">
        <div className="flex flex-col">
          <label className="text-[9px] font-black uppercase tracking-widest text-slate-400">
            From
          </label>
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="px-3 py-2 text-xs rounded-x border border-slate-200"
          />
        </div>

        <div className="flex flex-col">
          <label className="text-[9px] font-black uppercase tracking-widest text-slate-400">
            To
          </label>
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="px-3 py-2 text-xs rounded-x border border-slate-200"
          />
        </div>

        <button
          onClick={() => {
            setFromDate("");
            setToDate("");
          }}
          className="px-4 py-2 text-[9px] font-black uppercase tracking-widest bg-slate-100 rounded-xl hover:bg-slate-200 cursor-pointer"
        >
          Reset
        </button>

        <button
          onClick={filterThisMonth}
          className="px-4 py-2 text-[9px] font-black uppercase tracking-widest bg-emerald-100 text-emerald-700 rounded-xl cursor-pointer"
        >
          This Month
        </button>
      </div>

      {/* Table Container - Essential for Card Mode in Mobile */}
      <div className="bg-transparent lg:bg-white lg:rounded-2xl lg:border lg:border-slate-200 lg:overflow-hidden lg:shadow-sm">
        {data.length === 0 ? (
          <div className="py-20 bg-white rounded-[2.5rem] border-2 border-dashed border-slate-100 text-center">
            <div className="mx-auto h-12 w-12 bg-slate-50 rounded-full flex items-center justify-center mb-4">
              <DollarSign className="h-6 w-6 text-slate-300" />
            </div>
            <p className="text-sm font-bold text-slate-900 uppercase">
              No Financial Records
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Sistem belum mencatat adanya transaksi keluar/masuk.
            </p>
          </div>
        ) : (
          <TransactionsTable
            transactions={filteredAndSortedTransactions}
            sortKey={sortKey}
            sortOrder={sortOrder}
            onView={setSelected}
            onSort={(key) => {
              if (key === sortKey) {
                setSortOrder(sortOrder === "asc" ? "desc" : "asc");
              } else {
                setSortKey(key);
                setSortOrder("asc");
              }
            }}
          />
        )}
      </div>

      {selected && (
        <TransactionDetailDialog
          transaction={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}

function LoadingAudit() {
  return (
    <div className="flex h-64 items-center justify-center bg-white rounded-[2.5rem] border border-slate-100">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 border-4 border-slate-100 border-t-emerald-500 rounded-full animate-spin" />
        <p className="text-[9px] font-black text-slate-300 uppercase tracking-[0.3em]">
          Auditing Records...
        </p>
      </div>
    </div>
  );
}
