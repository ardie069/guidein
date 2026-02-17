import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Guides - Admin Dashboard",
};

export default function GuideLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
