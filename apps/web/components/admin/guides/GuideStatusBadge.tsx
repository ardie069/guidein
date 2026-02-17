"use client";

import { GuideStatus } from "@guidein/shared";
import clsx from "clsx";

type Props = {
  status: GuideStatus;
};

const STATUS_CONFIG: Record<
  GuideStatus,
  { container: string; dot: string; label: string }
> = {
  active: {
    container: "bg-emerald-50 text-emerald-700 border-emerald-100",
    dot: "bg-emerald-500",
    label: "Active Duty",
  },
  inactive: {
    container: "bg-slate-100 text-slate-500 border-slate-200",
    dot: "bg-slate-400",
    label: "Off-Grid",
  },
  suspended: {
    container: "bg-rose-50 text-rose-700 border-rose-100",
    dot: "bg-rose-500 animate-pulse",
    label: "Suspended",
  },
};

export default function GuideStatusBadge({ status }: Props) {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.inactive;

  return (
    <div
      className={clsx(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[9px] font-black uppercase tracking-[0.15em] transition-all duration-300",
        config.container,
      )}
    >
      {/* Status Dot Indikator */}
      <span className={clsx("h-1.5 w-1.5 rounded-full", config.dot)} />

      {/* Label Status */}
      {config.label}
    </div>
  );
}
