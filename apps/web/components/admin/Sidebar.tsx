"use client";

import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Compass,
  TicketCheck,
  ChevronRight,
  X,
} from "lucide-react";
import Logo from "../brand/Logo";

const MENU = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Guides", href: "/dashboard/guides", icon: Compass },
  { label: "Users", href: "/dashboard/users", icon: Users },
  { label: "Bookings", href: "/dashboard/bookings", icon: TicketCheck },
];

type SidebarProps = {
  collapsed: boolean;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
};

export default function Sidebar({
  collapsed,
  mobileOpen,
  setMobileOpen,
}: SidebarProps) {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/dashboard"
      ? pathname === "/dashboard"
      : pathname.startsWith(href);

  return (
    <>
      {/* 1. Backdrop Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-100 lg:hidden animate-in fade-in duration-300"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* 2. Sidebar Container */}
      <aside
        className={clsx(
          "fixed inset-y-0 left-0 z-110 lg:relative lg:z-0 bg-white border-r border-slate-100 transition-all duration-500 ease-in-out flex flex-col",
          collapsed ? "lg:w-20" : "lg:w-64 xl:w-72",
          mobileOpen
            ? "translate-x-0 w-72"
            : "-translate-x-full lg:translate-x-0",
        )}
      >
        <div className="flex-1 flex flex-col py-8">
          {/* Logo Section - Forced Center when Collapsed */}
          <div
            className={clsx(
              "mb-12 flex items-center transition-all duration-300",
              collapsed ? "justify-center px-0" : "justify-between px-6",
            )}
          >
            <div className="flex items-center gap-3">
              <Logo variant={collapsed ? "icon" : "full"} />
            </div>

            {/* Mobile Close Button */}
            <button
              onClick={() => setMobileOpen(false)}
              className="lg:hidden p-2 text-slate-400 hover:text-slate-900 transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Navigation Menu */}
          <nav className="px-3 space-y-8">
            <div className="flex flex-col">
              <p
                className={clsx(
                  "text-[9px] font-black text-slate-300 uppercase tracking-[0.3em] mb-6 transition-all duration-300",
                  collapsed ? "text-center opacity-0" : "px-4 opacity-100",
                )}
              >
                Menu
              </p>

              <ul className="space-y-2">
                {MENU.map((item) => {
                  const active = isActive(item.href);
                  const Icon = item.icon;

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={clsx(
                          "group flex items-center transition-all duration-300 relative h-12 rounded-2xl",
                          // Kuncinya di sini:
                          collapsed ? "justify-center px-0" : "px-4",
                          active
                            ? "bg-slate-900 text-white shadow-xl shadow-slate-200"
                            : "text-slate-500 hover:bg-slate-50",
                        )}
                        title={collapsed ? item.label : ""}
                      >
                        <div
                          className={clsx(
                            "flex items-center justify-center transition-all",
                            collapsed ? "w-full" : "gap-3",
                          )}
                        >
                          <Icon
                            className={clsx(
                              "h-5 w-5 shrink-0 transition-colors",
                              active
                                ? "text-emerald-400"
                                : "group-hover:text-slate-900",
                            )}
                          />
                          {(!collapsed || mobileOpen) && (
                            <span className="text-[11px] font-black uppercase tracking-widest whitespace-nowrap overflow-hidden">
                              {item.label}
                            </span>
                          )}
                        </div>

                        {/* Indicator pas Lebar */}
                        {active && !collapsed && (
                          <ChevronRight className="h-3 w-3 ml-auto text-emerald-400" />
                        )}

                        {/* Indicator pas Collapsed - Garis mungil di sisi */}
                        {active && collapsed && (
                          <div className="absolute right-0 h-6 w-1 bg-emerald-500 rounded-l-full" />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </nav>
        </div>
      </aside>
    </>
  );
}
