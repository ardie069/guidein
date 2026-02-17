"use client";

import clsx from "clsx";
import { useMemo, useState } from "react";
import { FileDown, Search, CalendarDays, Wallet } from "lucide-react";
import type { Booking } from "@guidein/shared";
import { useBookings } from "@/lib/queries/bookings.query";
import BookingsTable from "@/components/admin/bookings/BookingsTable";
import TransactionsView from "@/components/admin/transactions/TransactionsView";
import BookingDetailDialog from "@/components/admin/bookings/BookingDetailDialog";

export default function BookingsPage() {
  const [activeTab, setActiveTab] = useState<"bookings" | "transactions">(
    "bookings",
  );
  const { data = [], isLoading } = useBookings();
  const [selected, setSelected] = useState<Booking | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<
    "all" | Booking["category"]
  >("all");

  const filteredBookings = useMemo(() => {
    if (categoryFilter === "all") return data;

    return data.filter((b) => b.category === categoryFilter);
  }, [data, categoryFilter]);

  if (isLoading) return <LoadingSync />;

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      {/* Header Page - Dossier Style (Strict Mobile) */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 flex-1">
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 tracking-tighter uppercase truncate">
            Reservations <span className="text-emerald-600">&</span> Logs
          </h1>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest sm:tracking-[0.2em] mt-1 truncate">
            Operational Flow & Audit Trail
          </p>
        </div>

        <div className="flex flex-col items-start sm:items-end">
          <button className="inline-flex items-center justify-center gap-2 px-4 py-3 sm:px-6 sm:py-3.5 rounded-2xl bg-slate-900 text-white text-[10px] font-black uppercase tracking-normal sm:tracking-widest hover:bg-emerald-600 transition-all active:scale-95 shadow-xl shadow-slate-200 cursor-pointer w-fit max-w-full">
            <FileDown className="h-4 w-4 shrink-0 text-emerald-400" />
            <span className="truncate whitespace-nowrap">Export Report</span>
          </button>
        </div>
      </div>

      {/* Modern Tabs Section - Scrollable on Mobile */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 gap-4">
        <div className="flex gap-6 sm:gap-8 overflow-x-auto no-scrollbar -mb-px px-1">
          <TabButton
            active={activeTab === "bookings"}
            onClick={() => setActiveTab("bookings")}
            label="Expeditions"
            icon={<CalendarDays className="h-4 w-4" />}
          />
          <TabButton
            active={activeTab === "transactions"}
            onClick={() => setActiveTab("transactions")}
            label="Financials"
            icon={<Wallet className="h-4 w-4" />}
          />
        </div>

        {/* Search Bar - Full Width on Mobile */}
        <div className="flex items-center gap-3 px-4 py-2.5 bg-slate-100 rounded-xl text-slate-400 focus-within:text-emerald-600 focus-within:bg-white focus-within:ring-2 focus-within:ring-emerald-500/10 transition-all border border-transparent focus-within:border-emerald-100 mb-4 sm:mb-0">
          <Search className="h-4 w-4 shrink-0" />
          <input
            type="text"
            placeholder="Search reference..."
            className="bg-transparent text-[11px] font-black uppercase tracking-wider outline-none text-slate-900 placeholder:text-slate-400 w-full"
          />
        </div>
      </div>

      {/* Content Area */}
      <main className="min-h-100">
        {activeTab === "bookings" && (
          <div className="animate-in fade-in duration-300">
            <div className="flex flex-wrap gap-2 mb-6">
              {[
                "all",
                "open_trip",
                "private_trip",
                "porter_only",
                "equipment_rental",
              ].map((cat) => (
                <button
                  key={cat}
                  onClick={() =>
                    setCategoryFilter(cat as typeof categoryFilter)
                  }
                  className={clsx(
                    "px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest border transition-all cursor-pointer",
                    categoryFilter === cat
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-white text-slate-500 border-slate-200 hover:bg-slate-50",
                  )}
                >
                  {cat === "all" ? "All" : cat.replace("_", " ")}
                </button>
              ))}
            </div>

            {filteredBookings.length === 0 ? (
              <EmptyState
                title="No Records Found"
                desc="Tidak ada data reservasi yang ditemukan untuk kategori atau kriteria pencarian ini."
              />
            ) : (
              <BookingsTable bookings={filteredBookings} onView={setSelected} />
            )}
          </div>
        )}

        {activeTab === "transactions" && (
          <div className="animate-in fade-in duration-300">
            <TransactionsView />
          </div>
        )}
      </main>

      {selected && (
        <BookingDetailDialog
          booking={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}

function TabButton({
  active,
  onClick,
  label,
  icon,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        "flex items-center gap-2 pb-4 text-[10px] font-black uppercase tracking-[0.2em] transition-all border-b-2 cursor-pointer",
        active
          ? "text-emerald-600 border-emerald-600"
          : "text-slate-400 border-transparent hover:text-slate-600",
      )}
    >
      {icon}
      {label}
    </button>
  );
}

function LoadingSync() {
  return (
    <div className="flex h-[60vh] items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 border-4 border-slate-100 border-t-emerald-600 rounded-full animate-spin" />
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">
          Syncing Records...
        </p>
      </div>
    </div>
  );
}

function EmptyState({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-[2.5rem] border-2 border-dashed border-slate-100 bg-white p-10 sm:p-20 text-center">
      <div className="mx-auto w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mb-6">
        <CalendarDays className="h-6 w-6 text-slate-200" />
      </div>
      <h3 className="text-sm font-black text-slate-900 uppercase tracking-[0.2em]">
        {title}
      </h3>
      <p className="mt-2 text-[11px] text-slate-400 max-w-50 sm:max-w-xs mx-auto font-bold uppercase leading-relaxed">
        {desc}
      </p>
    </div>
  );
}
