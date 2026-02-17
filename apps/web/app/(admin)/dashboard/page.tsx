"use client";

import BookingChart from "@/components/admin/dashboard/BookingChart";
import DashboardMetrics from "@/components/admin/dashboard/DashboardMetrics";
import RecentActivity from "@/components/admin/dashboard/RecentActivity";
import NotificationHandler from "@/components/admin/dashboard/NotificationHandler";
import { ArrowUpRight, Compass, LayoutGrid } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-400 px-4 sm:px-6 lg:px-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">
        Dashboard
      </h1>

      <NotificationHandler />

      <div className="relative pt-4">
        <div className="absolute -left-4 top-0 h-full w-1 bg-emerald-500 rounded-full opacity-20 hidden lg:block" />
        <DashboardMetrics />
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
        {/* Chart */}
        <div className="md:col-span-2 space-y-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between px-2">
            <div className="flex items-center gap-2 text-slate-900">
              <Compass className="h-5 w-5" />
              <h2 className="text-sm font-black uppercase tracking-widest">
                Growth Analytics
              </h2>
            </div>

            <button className="self-start sm:self-auto text-[10px] font-black text-emerald-600 uppercase tracking-widest hover:underline flex items-center gap-1">
              Export PDF <ArrowUpRight className="h-3 w-3" />
            </button>
          </div>

          <div className="rounded-2xl bg-white border border-slate-100">
            <BookingChart />
          </div>
        </div>

        {/* Activity */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-slate-900 px-2">
            <LayoutGrid className="h-5 w-5" />
            <h2 className="text-sm font-black uppercase tracking-widest">
              Live Activity
            </h2>
          </div>

          <div className="rounded-2xl bg-white border border-slate-100">
            <RecentActivity />
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
        <p>©️ 2026 GUIDEin Operations Hub</p>
        <div className="flex gap-6">
          <span className="hover:text-slate-900 cursor-pointer">
            Documentation
          </span>
          <span className="hover:text-slate-900 cursor-pointer">
            Support API
          </span>
        </div>
      </div>
    </div>
  );
}
