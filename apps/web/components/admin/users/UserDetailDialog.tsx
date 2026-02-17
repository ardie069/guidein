"use client";

import {
  X,
  User as UserIcon,
  ShieldCheck,
  Calendar,
  Mail,
  Printer,
  Phone,
  HeartPulse,
} from "lucide-react";
import { User, formatDate } from "@guidein/shared";
import UserStatusBadge from "./UserStatusBadge";
import UserRoleBadge from "./UserRoleBadge";

type Props = {
  user: User;
  onClose: () => void;
};

export default function UserDetailDialog({ user, onClose }: Props) {
  if (!user) return null;

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center bg-slate-950/40 backdrop-blur-sm p-4 animate-in fade-in duration-300">
      <div className="w-full max-w-lg max-h-[90vh] flex flex-col rounded-[2rem] sm:rounded-[2.5rem] bg-white shadow-2xl border border-slate-100 overflow-hidden animate-in zoom-in-95 duration-200">
        {/* HEADER */}
        <div className="shrink-0 bg-slate-900 px-6 py-6 text-white flex items-center justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -mr-10 -mt-10" />

          <div className="flex items-center gap-4 relative z-10">
            <div className="h-12 w-12 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20 font-black text-xl">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="text-xl font-black tracking-tighter uppercase leading-none">
                User Profile
              </h2>
              <p className="text-[10px] uppercase tracking-[0.2em] text-slate-400 mt-1 font-bold">
                ID: #{user.id.slice(0, 8)}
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

        {/* CONTENT */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-8">
          {/* Roles */}
          <div className="space-y-4">
            <SectionHeader label="Role & Access" />
            <div className="flex flex-wrap gap-2">
              <UserRoleBadge role={user.role} />
              <div className="px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border bg-blue-50 text-blue-700 border-blue-100 flex items-center gap-2">
                <ShieldCheck className="h-3 w-3" />
                Standard Access
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                Account Status
              </span>
              <UserStatusBadge status={user.status} />
            </div>
          </div>

          {/* Identity */}
          <div className="space-y-4">
            <SectionHeader label="Identity Information" />

            <InfoBlock
              icon={<UserIcon />}
              label="Full Name"
              value={user.name}
            />

            <InfoBlock
              icon={<Mail />}
              label="Email Address"
              value={user.email}
            />

            <InfoBlock
              icon={<Calendar />}
              label="Registered At"
              value={formatDate(user.createdAt)}
            />
          </div>

          {/* Emergency Contact */}
          <div className="space-y-4">
            <SectionHeader label="Emergency Contact" />
            <div className="p-5 bg-rose-50/50 rounded-2xl border border-rose-100 space-y-4">
              {user.emergencyContact ? (
                <>
                  <InfoBlock
                    icon={<HeartPulse className="text-rose-500" />}
                    label="Contact Name"
                    value={user.emergencyContact.name}
                  />

                  <InfoBlock
                    icon={<Phone className="text-rose-500" />}
                    label="Emergency Phone"
                    value={user.emergencyContact.phone}
                  />

                  <InfoBlock
                    icon={<UserIcon className="text-rose-500" />}
                    label="Relationship"
                    value={user.emergencyContact.relationship}
                  />
                </>
              ) : (
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest text-center py-4">
                  No Emergency Contact Registered         
                </p>
              )}
            </div>
          </div>

          {/* System */}
          {/* <div className="space-y-4 pb-2">
            <SectionHeader label="System Metadata" />

            <InfoBlock icon={<Hash />} label="User ID" value={user.id} />

            <InfoBlock
              icon={<Shield />}
              label="Last Login"
              value={user.lastLoginAt ? formatDate(user.lastLoginAt) : "Never"}
            />
          </div> */}
        </div>

        {/* FOOTER */}
        <div className="shrink-0 p-6 sm:p-8 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row justify-end gap-3">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-all cursor-pointer text-center"
          >
            Close
          </button>

          <button
            onClick={() => window.print()}
            className="w-full sm:w-auto px-8 py-3 rounded-xl bg-slate-900 text-white text-[10px] font-black uppercase tracking-[0.2em] hover:bg-blue-600 transition-all active:scale-95 shadow-lg flex items-center justify-center gap-2 cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" />
            Download PDF
          </button>
        </div>
      </div>
    </div>
  );
}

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
