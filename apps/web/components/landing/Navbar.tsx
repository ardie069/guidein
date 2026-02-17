"use client";

import Link from "next/link";
import clsx from "clsx";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "../brand/Logo";

const SECTIONS = ["problem", "solution", "mvp"];
const PLAYSTORE_URL =
  "https://play.google.com/store/apps/details?id=id.guidein.app";
const IS_RELEASED = false;

const CTAButton = ({
  mobile = false,
  onScroll,
}: {
  mobile?: boolean;
  onScroll: (id: string) => void;
}) => {
  const content = IS_RELEASED ? "Download App" : "Gabung Sekarang";
  const baseClass = mobile
    ? "mt-4 px-8 py-3 rounded-full bg-slate-900 text-white font-bold uppercase tracking-widest text-xs"
    : "hidden md:block px-5 py-2.5 rounded-full bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest hover:bg-emerald-600 transition-all active:scale-95 shadow-sm cursor-pointer";

  if (IS_RELEASED) {
    return (
      <a
        href={PLAYSTORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={baseClass}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      onClick={() => onScroll(mobile ? "cta" : "problem")}
      className={baseClass}
    >
      {content}
    </button>
  );
};

export default function Navbar() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isLanding = pathname === "/";
  const isAbout = pathname === "/about";

  useEffect(() => {
    const handleScroll = () => setHasScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isLanding) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px" },
    );
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [isLanding]);

  const scrollTo = (id: string) => {
    setIsMenuOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className={clsx(
        "sticky top-0 left-0 w-full z-50 transition-all duration-500",
        isMenuOpen || hasScrolled
          ? "bg-white/90 backdrop-blur-md border-b border-slate-100 py-3 shadow-sm"
          : "bg-transparent py-5 shadow-none",
      )}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Brand Area */}
        <Link
          href="/"
          onClick={() => setIsMenuOpen(false)}
          className="flex items-center shrink-0 z-50"
        >
          <Logo withLink={false} size="h-8 md:h-9" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 ml-auto mr-8">
          {isLanding ? (
            SECTIONS.map((section) => (
              <button
                key={section}
                onClick={() => scrollTo(section)}
                className={clsx(
                  "text-[10px] font-black uppercase transition-all relative py-1 tracking-[0.2em] cursor-pointer",
                  activeSection === section
                    ? "text-emerald-600"
                    : "text-slate-500 hover:text-emerald-600",
                )}
              >
                {section}
                {activeSection === section && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-emerald-600 rounded-full" />
                )}
              </button>
            ))
          ) : (
            <Link
              href="/"
              className="text-[10px] font-black uppercase transition-all relative py-1 tracking-[0.2em] text-slate-500 hover:text-emerald-600"
            >
              HOME
            </Link>
          )}
          <Link
            href="/about"
            className={clsx(
              "text-[10px] font-black uppercase transition-all relative py-1 tracking-[0.2em]",
              isAbout
                ? "text-emerald-600"
                : "text-slate-500 hover:text-emerald-600",
            )}
          >
            ABOUT
            {isAbout && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-emerald-600 rounded-full" />
            )}
          </Link>
        </nav>

        {/* Desktop Right Side */}
        <div className="flex items-center gap-4">
          {isLanding && <CTAButton onScroll={scrollTo} />}

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-slate-900 focus:outline-none z-50"
            aria-label="Toggle Menu"
          >
            <div className="w-6 h-4 relative flex flex-col justify-between items-center">
              <span
                className={clsx(
                  "w-full h-0.5 bg-slate-900 transition-all duration-300",
                  isMenuOpen ? "rotate-45 translate-y-1.75" : "rotate-0",
                )}
              />
              <span
                className={clsx(
                  "w-full h-0.5 bg-slate-900 transition-all duration-300",
                  isMenuOpen ? "opacity-0" : "opacity-100",
                )}
              />
              <span
                className={clsx(
                  "w-full h-0.5 bg-slate-900 transition-all duration-300",
                  isMenuOpen ? "-rotate-45 -translate-y-1.75" : "rotate-0",
                )}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={clsx(
          "absolute top-full left-0 w-full bg-white/95 backdrop-blur-xl border-b border-slate-200 transition-all duration-500 md:hidden overflow-hidden shadow-xl",
          isMenuOpen ? "max-h-125 opacity-100 py-8" : "max-h-0 opacity-0 py-0",
        )}
      >
        <div className="flex flex-col gap-8 text-center px-8">
          {isLanding ? (
            SECTIONS.map((section) => (
              <button
                key={section}
                onClick={() => scrollTo(section)}
                className={clsx(
                  "text-xs font-black uppercase transition-all relative py-2 tracking-[0.3em] cursor-pointer",
                  activeSection === section
                    ? "text-emerald-600"
                    : "text-slate-500",
                )}
              >
                {section}
                {activeSection === section && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-emerald-600 rounded-full" />
                )}
              </button>
            ))
          ) : (
            <Link
              href="/"
              onClick={() => setIsMenuOpen(false)}
              className="text-xs font-black uppercase tracking-[0.3em] text-slate-900 py-2"
            >
              HOME
            </Link>
          )}

          <Link
            href="/about"
            onClick={() => setIsMenuOpen(false)}
            className={clsx(
              "text-xs font-black uppercase tracking-[0.3em] py-2 relative",
              isAbout ? "text-emerald-600" : "text-slate-900",
            )}
          >
            ABOUT
            {isAbout && (
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-emerald-600 rounded-full" />
            )}
          </Link>

          {isLanding && (
            <div className="pt-4">
              <CTAButton mobile onScroll={scrollTo} />
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
