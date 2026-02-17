"use client";

import clsx from "clsx";
import {
  X,
  User,
  Shield,
  Calendar,
  Map,
  Hash,
  Mountain,
  Luggage,
  Printer,
} from "lucide-react";
import { Guide, formatDate } from "@guidein/shared";
import GuideStatusBadge from "./GuideStatusBadge";
import LicenseStatusBadge from "./LicenseStatusBadge";

type Props = {
  guide: Guide;
  onClose: () => void;
};

const ROLE_UI = {
  guide: {
    icon: <Mountain className="h-3 w-3" />,
    color: "text-emerald-600 bg-emerald-50 border-emerald-100",
  },
  porter: {
    icon: <Luggage className="h-3 w-3" />,
    color: "text-blue-600 bg-blue-50 border-blue-100",
  },
};

export default function GuideDetailDialog({ guide, onClose }: Props) {
  if (!guide) return null;

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center bg-slate-950/40 backdrop-blur-sm p-4 animate-in fade-in duration-300">
      <div className="w-full max-w-lg max-h-[90vh] flex flex-col rounded-[2rem] sm:rounded-[2.5rem] bg-white shadow-2xl border border-slate-100 overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="shrink-0 bg-slate-900 px-6 py-5 sm:px-8 sm:py-7 text-white flex items-center justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl -mr-10 -mt-10" />

          <div className="flex items-center gap-3 sm:gap-4 relative z-10">
            <div className="h-10 w-10 sm:h-12 sm:w-12 bg-white/10 backdrop-blur-md rounded-xl sm:rounded-2xl flex items-center justify-center border border-white/20 font-black text-lg sm:text-xl">
              {guide.personName.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <h2 className="text-lg sm:text-xl font-black tracking-tighter uppercase leading-none truncate">
                Detail Guide
              </h2>
              <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-slate-400 mt-1 font-bold">
                ID: #{guide.id.slice(0, 8)}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-full transition-colors cursor-pointer relative z-10"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* CONTENT - Area yang Bisa Scroll (flex-1) */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 sm:p-8 space-y-6 sm:space-y-8">
          {/* Roles & Status */}
          <div className="grid grid-cols-1 gap-4">
            <div className="flex flex-wrap gap-2">
              {guide.roles.map((role) => {
                const ui = ROLE_UI[role as keyof typeof ROLE_UI];
                return (
                  <span
                    key={role}
                    className={clsx(
                      "px-3 py-1.5 rounded-xl text-[9px] sm:text-[10px] font-black uppercase tracking-widest border flex items-center gap-2",
                      ui?.color ||
                        "bg-slate-50 text-slate-500 border-slate-200",
                    )}
                  >
                    {ui?.icon}
                    {role}
                  </span>
                );
              })}
            </div>
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <span className="text-[9px] sm:text-[10px] font-black text-slate-400 uppercase tracking-widest">
                Platform Presence
              </span>
              <GuideStatusBadge status={guide.status} />
            </div>
          </div>

          {/* Identity */}
          <div className="space-y-4">
            <SectionHeader label="Identity details" />
            <InfoBlock
              icon={<User />}
              label="Full Name / PIC"
              value={guide.personName}
            />
          </div>

          {/* License assets */}
          <div className="space-y-4 pb-2">
            <SectionHeader label="Verification assets" />
            {guide.license ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <InfoBlock
                    icon={<Map />}
                    label="Authority"
                    value={guide.license.authority}
                  />
                  <InfoBlock
                    icon={<Hash />}
                    label="License No."
                    value={guide.license.licenseNumber || "—"}
                  />
                  <InfoBlock
                    icon={<Calendar />}
                    label="Issue Date"
                    value={formatDate(guide.license.validFrom)}
                  />
                  <InfoBlock
                    icon={<Calendar />}
                    label="Expiry Date"
                    value={formatDate(guide.license.validUntil)}
                  />
                </div>
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100 flex justify-between items-center">
                  <span className="text-[9px] sm:text-[10px] font-black text-emerald-700 uppercase tracking-widest">
                    Live Status
                  </span>
                  <LicenseStatusBadge validUntil={guide.license.validUntil} />
                </div>
              </div>
            ) : (
              <div className="p-6 rounded-[2rem] border-2 border-dashed border-slate-100 flex flex-col items-center text-center">
                <Shield className="h-8 w-8 text-slate-100 mb-3" />
                <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">
                  No Professional License Filed
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="shrink-0 p-6 sm:p-8 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row justify-end gap-3">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-all cursor-pointer text-center"
          >
            Close
          </button>
          <button
            onClick={() => window.print()}
            className="w-full sm:w-auto px-8 py-3 rounded-xl bg-slate-900 text-white text-[10px] font-black uppercase tracking-[0.2em] hover:bg-emerald-600 transition-all active:scale-95 shadow-lg flex items-center justify-center gap-2 cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" />
            Download PDF
          </button>
        </div>
      </div>
    </div>
  );
}

// --- Helper Components Tetap Sama (Pastikan wrap-break-word diganti break-words) ---
function SectionHeader({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-[9px] sm:text-[10px] font-black text-slate-900 uppercase tracking-[0.3em] whitespace-nowrap">
        {label}
      </span>
      <div className="h-px w-full bg-slate-100" />
    </div>
  );
}

function InfoBlock({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="space-y-1.5 min-w-0">
      <div className="flex items-center gap-2 text-slate-400">
        <span className="scale-75 origin-left text-slate-300">{icon}</span>
        <span className="text-[8px] sm:text-[9px] font-black uppercase tracking-[0.15em] leading-none">
          {label}
        </span>
      </div>
      <p className="text-xs font-bold text-slate-900 leading-tight wrap-break-word">
        {value}
      </p>
    </div>
  );
}
