import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://guidein-landing.vercel.app/"),

  title: {
    default: "GUIDEin | Digital Infrastructure for Mountain Climbing",
    template: "%s | GUIDEin",
  },
  description:
    "Menata ulang layanan pendakian Indonesia melalui sistem yang transparan, aman, dan berpihak pada mitra lokal.",
  keywords: [
    "Mountain Guide",
    "Porter Indonesia",
    "Pendakian Aman",
    "GUIDEin",
    "Sistem Informasi Gunung",
  ],
  authors: [{ name: "GUIDEin Team" }],
  // Open Graph buat preview di WA/LinkedIn/Twitter
  openGraph: {
    title: "GUIDEin - Safer Hiking Ecosystem",
    description:
      "Menghubungkan pendaki dengan porter dan guide lokal lewat satu pintu digital.",
    url: "https://guidein-landing.vercel.app/", // Ganti kalau domain udah fix
    siteName: "GUIDEin",
    images: [
      {
        url: "/logo-guidein.png",
        width: 1200,
        height: 630,
        alt: "GUIDEin Platform Preview",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GUIDEin",
    description: "Digitalizing Mountain Guide & Porter Services",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" data-scroll-behavior="smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
