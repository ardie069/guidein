import { Plus, Check, RefreshCw, Clock, ArrowRight } from "lucide-react";
import clsx from "clsx";

export default function RecentActivity() {
  const activities = [
    {
      message: "Guide “Bromo Sunrise” created",
      time: "2 minutes ago",
      type: "create",
      icon: <Plus className="h-4 w-4" />,
      color: "bg-blue-100 text-blue-600",
    },
    {
      message: "Booking #1234 approved",
      time: "1 hour ago",
      type: "approve",
      icon: <Check className="h-4 w-4" />,
      color: "bg-emerald-100 text-emerald-600",
    },
    {
      message: "Guide “Ijen Trip” updated",
      time: "Yesterday",
      type: "update",
      icon: <RefreshCw className="h-4 w-4" />,
      color: "bg-amber-100 text-amber-600",
    },
  ];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      {/* Header with Action */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-black text-slate-900 tracking-tight">
            Recent Activity
          </h2>
          <p className="text-xs text-slate-500 font-medium uppercase tracking-widest mt-0.5">
            System Log
          </p>
        </div>
        <button className="group flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:text-emerald-700 transition-colors cursor-pointer">
          View All
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </button>
      </div>

      <div className="space-y-6">
        {activities.map((item, idx) => (
          <div key={idx} className="group relative flex gap-4">
            {/* Timeline Line (Vertical) */}
            {idx !== activities.length - 1 && (
              <span
                className="absolute left-5 top-10 h-full w-px bg-slate-100"
                aria-hidden="true"
              />
            )}

            {/* Status Icon */}
            <div
              className={clsx(
                "relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all group-hover:scale-110",
                item.color,
              )}
            >
              {item.icon}
            </div>

            {/* Content */}
            <div className="flex flex-col justify-center">
              <p className="text-sm font-semibold text-slate-800 leading-snug">
                {item.message}
              </p>
              <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
                <Clock className="h-3 w-3" />
                <span className="font-medium">{item.time}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Hint */}
      <div className="mt-8 rounded-xl bg-slate-50 p-4 text-center">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
          End of recent logs
        </p>
      </div>
    </div>
  );
}
