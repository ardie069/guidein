/* eslint-disable @next/next/no-img-element */
"use client";

import clsx from "clsx";
import { useContext, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AuthContext } from "@/features/auth/auth.context";
import {
  Bell,
  Menu,
  User,
  LogOut,
  ChevronDown,
  Settings,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";
import { mockNotifications } from "@/lib/mocks/notifications";

type NavbarProps = {
  collapsed: boolean;
  onToggleSidebar: () => void;
};

export default function Navbar({ collapsed, onToggleSidebar }: NavbarProps) {
  const { user, logout } = useContext(AuthContext);
  const router = useRouter();
  const [openProfile, setOpenProfile] = useState(false);
  const [openNotif, setOpenNotif] = useState(false);

  const profileRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  const getHeaderTitle = (path: string) => {
    const segments = path.split("/").filter(Boolean);
    const titles: Record<string, string> = {
      dashboard: "System Overview",
      guides: "Guides Management",
      bookings: "Expedition Orders",
      permissions: "Security Access",
      settings: "Engine Settings",
    };

    const lastSegment = segments[segments.length - 1] || "dashboard";
    return titles[lastSegment] || lastSegment.toUpperCase();
  };

  const currentTitle = getHeaderTitle(pathname);

  // Handle Outside Click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(e.target as Node))
        setOpenProfile(false);
      if (notifRef.current && !notifRef.current.contains(e.target as Node))
        setOpenNotif(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 flex items-center justify-between sticky top-0 z-40 transition-all duration-300">
      <div className="flex items-center gap-4">
        {/* Toggle Button - Adaptive Icon */}
        <button
          className="p-2 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-900 transition-all cursor-pointer active:scale-90"
          onClick={onToggleSidebar}
        >
          {/* ICON MOBILE: Hamburger muncul di < 1024px */}
          <div className="lg:hidden">
            <Menu className="h-5 w-5" />
          </div>

          {/* ICON DESKTOP: Chevron muncul di > 1024px */}
          <div className="hidden lg:block">
            {collapsed ? (
              <ChevronRight className="h-5 w-5" />
            ) : (
              <ChevronLeft className="h-5 w-5" />
            )}
          </div>
        </button>

        <div className="flex items-center gap-2 overflow-hidden">
          <span className="hidden sm:block text-[10px] font-black uppercase tracking-[0.2em] text-slate-300 whitespace-nowrap">
            Operational /
          </span>
          <h1 className="text-sm font-black text-slate-900 tracking-tighter uppercase truncate">
            {currentTitle}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Notification Hub */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => {
              setOpenNotif(!openNotif);
              setOpenProfile(false);
            }}
            className={clsx(
              "relative rounded-xl p-2.5 transition-all cursor-pointer",
              openNotif
                ? "bg-slate-900 text-white shadow-lg"
                : "text-slate-500 hover:bg-slate-50",
            )}
          >
            <Bell className="h-5 w-5" />
            {mockNotifications.some((n) => n.unread) && (
              <span className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-rose-500 border-2 border-white" />
            )}
          </button>

          {openNotif && (
            <>
              {/* Backdrop Mobile Only: Biar fokus baca notif */}
              <div
                className="fixed inset-0 bg-slate-950/20 backdrop-blur-[2px] z-[-1] lg:hidden"
                onClick={() => setOpenNotif(false)}
              />

              <div
                className={clsx(
                  // Responsivitas: Fixed di tengah layar mobile, Absolute di desktop
                  "fixed inset-x-4 top-20 z-50 lg:absolute lg:inset-auto lg:right-0 lg:top-full lg:mt-3",
                  "w-auto lg:w-80 rounded-[1.5rem] border border-slate-100 bg-white shadow-2xl p-2 animate-in fade-in slide-in-from-top-4 lg:slide-in-from-top-2 duration-300",
                )}
              >
                {/* Header */}
                <div className="p-4 flex justify-between items-center border-b border-slate-50">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-900">
                      Live Feeds
                    </span>
                    <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  </div>
                  <button className="text-[9px] font-black uppercase text-emerald-600 hover:underline">
                    Mark all read
                  </button>
                </div>

                {/* Notif List */}
                <ul className="max-h-[60vh] lg:max-h-64 overflow-auto custom-scrollbar">
                  {mockNotifications.length > 0 ? (
                    mockNotifications.map((n) => (
                      <li
                        key={n.id}
                        className="p-4 hover:bg-slate-50 rounded-2xl transition-all cursor-pointer group border-b border-slate-50 last:border-0"
                      >
                        <div className="flex justify-between items-start gap-3">
                          <p
                            className={clsx(
                              "text-xs leading-relaxed",
                              n.unread
                                ? "font-black text-slate-900"
                                : "text-slate-500",
                            )}
                          >
                            {n.title}
                          </p>
                          {n.unread && (
                            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0 mt-1.5" />
                          )}
                        </div>
                        <p className="text-[9px] text-slate-300 mt-2 uppercase font-bold tracking-widest">
                          {n.time}
                        </p>
                      </li>
                    ))
                  ) : (
                    <div className="p-8 text-center">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                        No New Alerts
                      </p>
                    </div>
                  )}
                </ul>

                {/* Footer Action */}
                <button className="w-full mt-1 p-3 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition-all">
                  View All Activity
                </button>
              </div>
            </>
          )}
        </div>

        {/* Admin Profile */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => {
              setOpenProfile(!openProfile);
              setOpenNotif(false);
            }}
            className={clsx(
              "flex items-center gap-3 rounded-xl p-1.5 transition-all cursor-pointer border",
              openProfile
                ? "bg-slate-100 border-slate-200"
                : "border-transparent hover:bg-slate-50",
            )}
          >
            <img
              alt="Avatar"
              src={`https://ui-avatars.com/api/?name=${user?.name ?? "Admin"}&background=0f172a&color=fff&bold=true`}
              className="h-8 w-8 rounded-lg"
            />
            <div className="hidden md:block text-left mr-2">
              <p className="text-[10px] font-black text-slate-900 leading-none uppercase tracking-tight">
                {user?.name ?? "Basecamp Command"}
              </p>
              <p className="text-[9px] text-emerald-600 font-bold uppercase mt-1 tracking-widest">
                Master Admin
              </p>
            </div>
            <ChevronDown
              className={clsx(
                "h-3 w-3 text-slate-400 transition-transform",
                openProfile && "rotate-180",
              )}
            />
          </button>

          {openProfile && (
            <div className="absolute right-0 mt-3 w-48 rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50 p-2 animate-in fade-in zoom-in duration-200">
              <button className="flex items-center gap-2 w-full px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl transition-colors cursor-pointer">
                <User className="h-4 w-4" /> Profile
              </button>
              <button className="flex items-center gap-2 w-full px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl transition-colors cursor-pointer">
                <Settings className="h-4 w-4" /> Settings
              </button>
              <div className="my-1 border-t border-slate-100" />
              <button
                className="flex items-center gap-2 w-full px-3 py-2 text-sm font-bold text-rose-600 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
                onClick={() => {
                  logout();
                  router.replace("/login");
                }}
              >
                <LogOut className="h-4 w-4" /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
