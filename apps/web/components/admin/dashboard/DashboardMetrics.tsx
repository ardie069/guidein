import {
  Users,
  CalendarCheck,
  MessageSquare,
  Wallet,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react"; // Asumsi pake Lucide icons, standar shadcn

export default function DashboardMetrics() {
  const metrics = [
    {
      label: "Total Guides",
      value: 12,
      trend: "+4%",
      trendType: "up",
      icon: <Users className="h-4 w-4" />,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "Active Bookings",
      value: 34,
      trend: "+12%",
      trendType: "up",
      icon: <CalendarCheck className="h-4 w-4" />,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      label: "Pending Reviews",
      value: 5,
      trend: "-2%",
      trendType: "down",
      icon: <MessageSquare className="h-4 w-4" />,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      label: "Total Revenue",
      value: "Rp 8.5jt",
      trend: "+8%",
      trendType: "up",
      icon: <Wallet className="h-4 w-4" />,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {metrics.map((item) => (
        <div
          key={item.label}
          className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:shadow-md"
        >
          {/* Header Metric */}
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">{item.label}</p>
            <div className={`rounded-xl p-2.5 ${item.bg} ${item.color}`}>
              {item.icon}
            </div>
          </div>

          {/* Value */}
          <div className="mt-4 flex items-baseline gap-2">
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">
              {item.value}
            </h3>
          </div>

          {/* Trend Indicator - DaisyUI + shadcn style */}
          <div className="mt-4 flex items-center gap-2">
            <div
              className={`flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                item.trendType === "up"
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-rose-100 text-rose-700"
              }`}
            >
              {item.trendType === "up" ? (
                <ArrowUpRight className="h-3 w-3" />
              ) : (
                <ArrowDownRight className="h-3 w-3" />
              )}
              {item.trend}
            </div>
            <span className="text-[10px] font-medium text-slate-400 uppercase tracking-widest">
              vs last week
            </span>
          </div>

          {/* Decorative Sparkline (Optional/Visual Only) */}
          <div className="absolute bottom-0 left-0 h-1 w-full bg-slate-50">
            <div
              className={`h-full transition-all duration-1000 ${
                item.trendType === "up"
                  ? "bg-emerald-500 w-2/3"
                  : "bg-rose-500 w-1/3"
              }`}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
