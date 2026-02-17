import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bookings - Admin Dashboard",
};

export default function BookingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
