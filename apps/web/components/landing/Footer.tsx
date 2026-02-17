"use client";

import { Instagram, Mail, Globe } from "lucide-react";
import Link from "next/link";
import Logo from "../brand/Logo";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-slate-100 py-20 px-6 bg-white relative overflow-hidden">
      {/* Visual Accent - Emerald Glow */}
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-emerald-50/50 rounded-full blur-[100px] -z-10" />

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
        {/* Brand & Mission */}
        <div className="col-span-1 md:col-span-2 flex flex-col items-start gap-8">
          {/* Logo Container - Dikasih mb-2 buat kompensasi scale */}
          <div className="scale-110 origin-left mb-2 transition-transform hover:scale-[1.15]">
            <Logo withLink={true} size="h-12 md:h-10" />
          </div>

          {/* Mission Statement */}
          <div className="space-y-6">
            <p className="text-slate-500 leading-relaxed max-w-sm text-sm font-medium">
              Membangun standar baru di jalur pendakian Indonesia. Fokus pada
              transparansi, keamanan, dan pemberdayaan mitra lokal melalui
              infrastruktur teknologi modern.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-4">
              <SocialIcon
                href="https://www.instagram.com/guideinoffc.21"
                icon={<Instagram className="h-5 w-5" />}
              />
              <SocialIcon
                href="https://www.tiktok.com/@guidein.official"
                icon={<TikTokIcon />}
              />
              <SocialIcon
                href="mailto:guideinofficial2026@gmail.com"
                icon={<Mail className="h-5 w-5" />}
              />
            </div>
          </div>
        </div>

        {/* Navigation - Project (Fixed Links) */}
        <div className="flex flex-col gap-6">
          <span className="text-slate-900 font-black text-xs uppercase tracking-[0.2em]">
            The Project
          </span>
          <nav className="flex flex-col gap-4 text-sm">
            {/* Tambahin "/" sebelum "#" agar bisa diakses dari halaman manapun */}
            <FooterLink href="/#problem" label="The Problem" />
            <FooterLink href="/#solution" label="Our Solution" />
            <FooterLink href="/#mvp" label="Roadmap MVP" />
          </nav>
        </div>

        {/* Navigation - Reach Out */}
        <div className="flex flex-col gap-6">
          <span className="text-slate-900 font-black text-xs uppercase tracking-[0.2em]">
            Company
          </span>
          <nav className="flex flex-col gap-4 text-sm">
            <FooterLink href="/about" label="About Us" />
            <FooterLink href="/login" label="Admin Portal" />
            <div className="pt-2 flex items-center gap-2 text-emerald-600 font-bold">
              <Globe className="h-4 w-4" />
              <span>Indonesia</span>
            </div>
          </nav>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-6xl mx-auto mt-20 pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
          <p className="text-[10px] md:text-xs text-slate-400 font-bold uppercase tracking-[0.2em]">
            © {currentYear} GUIDEin Ecosystem
          </p>
        </div>

        <div className="flex gap-8 text-[10px] md:text-xs text-slate-400 font-bold uppercase tracking-[0.2em]">
          <Link
            href="/privacy"
            className="hover:text-emerald-600 transition-colors"
          >
            Privacy
          </Link>
          <Link
            href="/terms"
            className="hover:text-emerald-600 transition-colors"
          >
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}

// --- Helper Components ---

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="text-slate-500 hover:text-emerald-600 font-medium transition-all hover:translate-x-1 inline-block"
    >
      {label}
    </Link>
  );
}

function TikTokIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

function SocialIcon({ href, icon }: { href: string; icon: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="h-10 w-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-emerald-600 hover:text-white transition-all active:scale-90 shadow-sm"
    >
      {icon}
    </a>
  );
}
