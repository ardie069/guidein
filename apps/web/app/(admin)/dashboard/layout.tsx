import { Metadata } from "next";
import { AdminGuard } from "@/features/auth/auth.guard";
import DashboardClientLayout from "./DashboardClientLayout";

export const metadata: Metadata = {
  title: "Admin Dashboard",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // <AdminGuard>
      <DashboardClientLayout>{children}</DashboardClientLayout>
    // </AdminGuard>
  );
}
