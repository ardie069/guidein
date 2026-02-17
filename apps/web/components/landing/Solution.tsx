"use client";

import {
  Layers,
  ShieldCheck,
  Users2,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

export default function Solution() {
  return (
    <section
      id="solution"
      className="w-full py-32 md:py-48 px-6 bg-slate-50 relative overflow-hidden"
    >
      {/* Background Accent - Microsoft Aura */}
      <div className="absolute top-0 right-0 w-125 h-125 bg-emerald-100/30 rounded-full blur-[120px] -z-10 translate-x-1/2 -translate-y-1/2" />

      <div className="max-w-6xl mx-auto">
        {/* Header - Microsoft Impact Style */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-24">
          <div className="max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 text-white text-[10px] font-black uppercase tracking-[0.2em]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              The Resolution
            </div>
            <h2 className="text-5xl md:text-7xl text-slate-900 font-black tracking-tighter leading-[0.95]">
              Menata Ulang <br />
              <span className="text-emerald-600">Infrastruktur Jalur.</span>
            </h2>
          </div>
          <p className="text-lg text-slate-500 max-w-sm leading-relaxed border-l-2 border-emerald-500 pl-6">
            Kami tidak merusak tradisi, kami memperkuatnya dengan sistem yang
            terukur. Membangun standar baru untuk setiap langkah pendakian.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Solution 1: Unified System */}
          <div className="group p-8 md:p-10 rounded-[3rem] bg-white border border-slate-200 hover:border-emerald-500 transition-all duration-500 hover:shadow-2xl hover:shadow-emerald-100 flex flex-col justify-between min-h-100">
            <div>
              <div className="h-14 w-14 bg-slate-900 rounded-2xl flex items-center justify-center text-white mb-8 group-hover:scale-110 transition-transform duration-500 shadow-xl">
                <Layers className="h-7 w-7" />
              </div>
              <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-4 tracking-tight">
                Unified <br /> Ecosystem
              </h3>

              {/* Checklist - Scaled for Mobile */}
              <ul className="space-y-4 md:space-y-3">
                {[
                  "Harga Flat & Transparan",
                  "Penjadwalan Otomatis",
                  "Real-time Analytics",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 md:gap-2 text-base md:text-sm text-slate-500 font-medium"
                  >
                    <CheckCircle2 className="h-5 w-5 md:h-4 md:w-4 text-emerald-500 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Description Paragraph - Scaled for Mobile */}
            <p className="text-slate-500 text-base md:text-sm leading-relaxed mt-10 md:mt-8">
              Semua proses pemesanan ditarik ke satu pintu. Gak ada lagi kata{" "}
              <q className="font-bold">katanya</q> soal harga dan ketersediaan.
            </p>
          </div>

          {/* Solution 2: Verified Pros */}
          <div className="group p-8 md:p-10 rounded-[3rem] bg-white border border-slate-200 hover:border-emerald-500 transition-all duration-500 hover:shadow-2xl hover:shadow-emerald-100 flex flex-col justify-between min-h-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
              <ShieldCheck className="h-32 w-32" />
            </div>
            <div>
              <div className="h-14 w-14 bg-emerald-600 rounded-2xl flex items-center justify-center text-white mb-8 group-hover:rotate-12 transition-transform duration-500 shadow-xl shadow-emerald-200">
                <ShieldCheck className="h-7 w-7" />
              </div>
              <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-4 tracking-tight">
                Verified <br /> Professionals
              </h3>
              <p className="text-slate-500 text-base md:text-sm leading-relaxed">
                Verifikasi profil mitra lokal melalui data historis dan
                sertifikasi. <br className="hidden md:block" />
                <span className="italic mt-2 block opacity-80">
                  Trust is earned, and we track it.
                </span>
              </p>
            </div>
            <div className="pt-6 border-t border-slate-100">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-10 w-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden"
                  >
                    <div className="h-full w-full bg-slate-300 animate-pulse" />
                  </div>
                ))}
                <div className="h-10 w-10 rounded-full border-2 border-white bg-emerald-100 flex items-center justify-center text-[10px] font-bold text-emerald-600">
                  +50
                </div>
              </div>
            </div>
          </div>

          {/* Solution 3: Empowering Locals */}
          <div className="group p-8 md:p-10 rounded-[3rem] bg-slate-900 text-white flex flex-col justify-between min-h-100 shadow-2xl shadow-slate-300">
            <div>
              <div className="h-14 w-14 bg-white/10 rounded-2xl flex items-center justify-center text-white mb-8 backdrop-blur-md">
                <Users2 className="h-7 w-7 text-emerald-400" />
              </div>
              <h3 className="text-2xl md:text-3xl font-black mb-4 tracking-tight">
                Empowering <br /> Local Wisdom
              </h3>
              <p className="text-slate-400 text-base md:text-sm leading-relaxed">
                Kami memberikan <q className="italic">tools</q> digital agar
                keahlian mereka lebih dihargai dan memiliki rekam jejak
                profesional yang permanen.
              </p>
            </div>
            <button className="flex items-center gap-2 text-emerald-400 font-bold text-base md:text-sm group-hover:gap-4 transition-all mt-8">
              Pelajari Kemitraan <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
