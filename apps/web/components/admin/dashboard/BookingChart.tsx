"use client";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Area,
  AreaChart,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import { TrendingUp } from "lucide-react";

const bookingData = [
  { month: "Jan-Feb", total: 20 },
  { month: "Mar-Apr", total: 35 },
  { month: "May-Jun", total: 25 },
  { month: "Jul-Aug", total: 40 },
  { month: "Sep-Oct", total: 30 },
  { month: "Nov-Dec", total: 50 },
];

export default function BookingChart() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      {/* Header Chart */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-lg font-black text-slate-900 tracking-tight">
            Booking Overview
          </h2>
          <div className="flex items-center gap-1.5 mt-0.5">
            <TrendingUp className="h-3.5 w-3.5 text-emerald-500" />
            <p className="text-xs text-slate-500 font-medium uppercase tracking-widest">
              +12.5% Growth this season
            </p>
          </div>
        </div>

        {/* Filter Pill (DaisyUI Style) */}
        <select className="select select-ghost select-xs font-bold text-slate-500 focus:bg-transparent cursor-pointer">
          <option>Year 2025</option>
          <option>Year 2026</option>
        </select>
      </div>

      <ChartContainer
        config={{
          total: {
            label: "Bookings",
            color: "hsl(var(--emerald-600))",
          },
        }}
        className="h-75px w-full"
      >
        {/* Pake AreaChart biar lebih sexy daripada LineChart biasa */}
        <AreaChart
          data={bookingData}
          margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
        >
          <defs>
            <linearGradient id="fillTotal" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.1} />
              <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid
            vertical={false}
            strokeDasharray="3 3"
            stroke="#f1f5f9"
          />

          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#94a3b8", fontSize: 12, fontWeight: 500 }}
            dy={10}
          />

          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#94a3b8", fontSize: 12 }}
          />

          <ChartTooltip
            cursor={{ stroke: "#e2e8f0", strokeWidth: 2 }}
            content={<ChartTooltipContent hideLabel />}
          />

          <Area
            type="monotone"
            dataKey="total"
            stroke="#10b981"
            strokeWidth={3}
            fillOpacity={1}
            fill="url(#fillTotal)"
            activeDot={{ r: 6, style: { fill: "#10b981", opacity: 0.8 } }}
          />
        </AreaChart>
      </ChartContainer>

      {/* Footer Info */}
      <div className="mt-6 pt-6 border-t border-slate-50 flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
        <span>Source: GUIDEin Internal DB</span>
        <span className="flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-emerald-500" /> Live Data
        </span>
      </div>
    </div>
  );
}
