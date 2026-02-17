import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Users - Admin Dashboard",
};

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
