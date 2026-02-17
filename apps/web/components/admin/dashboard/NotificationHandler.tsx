"use client";

import { useEffect, useCallback, useState } from "react";
import { toast, Toaster } from "sonner";
import { useRouter } from "next/navigation";
import { BellRing, ShieldAlert, Zap } from "lucide-react";

// --- Types & Mocks ---
export type NotificationCategory =
  | "booking"
  | "verification"
  | "system"
  | "emergency";
export interface AppNotification {
  id: string | number;
  type: NotificationCategory;
  message: string;
  targetPath?: string;
}

const mockIncomingNotifications: AppNotification[] = [
  { id: 1, type: "booking", message: "Booking baru di Gunung Butak" },
  { id: 2, type: "verification", message: "Porter baru butuh verifikasi" },
];

export default function NotificationHandler() {
  const router = useRouter();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleNotifications = useCallback(
    (notifications: AppNotification[]) => {
      if (notifications.length === 0) return;

      if (notifications.length === 1) {
        const item = notifications[0];
        const icons = {
          booking: <Zap className="h-4 w-4 text-amber-500" />,
          verification: <ShieldAlert className="h-4 w-4 text-emerald-600" />,
          system: <BellRing className="h-4 w-4 text-slate-400" />,
          emergency: <BellRing className="h-4 w-4 text-rose-600" />,
        };

        toast.success("System Update", {
          description: item.message,
          icon: icons[item.type] || <BellRing className="h-4 w-4" />,
          className: "rounded-2xl border-slate-100 shadow-2xl",
        });
      } else {
        toast("Attention Required", {
          description: `Ada ${notifications.length} tugas operasional menunggu.`,
          icon: <BellRing className="h-4 w-4 text-emerald-600" />,
          action: {
            label: "Kelola",
            onClick: () => router.push("/dashboard/guides"),
          },
          duration: 8000,
          actionButtonStyle: {
            backgroundColor: "#0f172a",
            color: "#fff",
            borderRadius: "0.75rem",
            fontSize: "10px",
            fontWeight: "900",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
          },
        });
      }
    },
    [router],
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      handleNotifications(mockIncomingNotifications);
    }, 3000);
    return () => clearTimeout(timer);
  }, [handleNotifications]);

  return (
    <Toaster
      position={isMobile ? "bottom-center" : "top-right"}
      richColors
      closeButton
      expand={false}
      theme="light"
      toastOptions={{
        style: {
          padding: "16px",
          borderRadius: "1.25rem",
        },
      }}
    />
  );
}
