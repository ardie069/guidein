"use client";

import {
  MessageCircleWarning,
  ShieldAlert,
  Coins,
  TrendingDown,
  AlertTriangle,
} from "lucide-react";

export default function Problem() {
  return (
    <section
      id="problem"
      className="w-full py-24 md:py-48 px-6 bg-white relative overflow-hidden"
    >
      {/* Background Decor */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-emerald-50 rounded-full blur-[120px] opacity-60" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Heading - Scaled for Mobile */}
        <div className="mb-12 md:mb-20 space-y-4">
          <div className="flex items-center gap-2 text-emerald-600 font-bold tracking-[0.3em] uppercase text-[10px]">
            <AlertTriangle className="h-3 w-3" />
            The Current Reality
          </div>
          <h2 className="text-4xl md:text-7xl text-slate-900 font-black tracking-tighter leading-[0.95] max-w-3xl">
            Sistem Lama <br />
            <span className="text-slate-400 font-medium">Masalah Baru.</span>
          </h2>
          <p className="text-base md:text-xl text-slate-500 max-w-2xl leading-relaxed">
            Gunung semakin ramai, namun infrastruktur layanan masih terjebak di
            masa lalu. Kami membedah <strong>titik buta</strong> yang merugikan
            semua pihak.
          </p>
        </div>

        {/* Bento Grid System - Fixed Height only for Desktop */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:auto-rows-[240px]">
          {/* Card 1: Manajemen WA - Flexible Height on Mobile */}
          <div className="md:col-span-7 md:row-span-2 p-8 md:p-12 rounded-[2.5rem] bg-slate-900 text-white flex flex-col justify-between group overflow-hidden relative shadow-2xl shadow-slate-200 min-h-80 md:min-h-0">
            <div className="relative z-10">
              <div className="h-12 w-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-md">
                <MessageCircleWarning className="h-6 w-6 text-emerald-400" />
              </div>
              <h3 className="text-2xl md:text-4xl font-black tracking-tight mb-4">
                Manajemen Lewat WA
              </h3>
              <p className="text-slate-400 text-base md:text-lg leading-relaxed max-w-md">
                Bergantung pada <q>japri</q> manual rawan miskomunikasi,{" "}
                <strong>double booking</strong>, hingga hilangnya data pendaki
                yang hanya tercatat di secarik kertas.
              </p>
            </div>
            {/* Visual Accent - Hidden on small screens to save space if needed, or scaled down */}
            <div className="absolute right-[-5%] bottom-[-5%] opacity-10 scale-100 md:scale-150 rotate-12 group-hover:rotate-0 transition-transform duration-700 pointer-events-none">
              <MessageCircleWarning className="h-48 w-48 md:h-64 md:w-64" />
            </div>
          </div>

          {/* Card 2: Harga Gacha */}
          <div className="md:col-span-5 p-8 md:p-10 rounded-[2.5rem] bg-emerald-50 border border-emerald-100 flex flex-col justify-between group min-h-50 md:min-h-0">
            <div className="flex justify-between items-start">
              <Coins className="h-8 w-8 text-emerald-600" />
              <span className="text-[10px] font-black text-emerald-600/50 uppercase tracking-widest">
                #StandardIssue
              </span>
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">
                Harga Masih <q>Gacha</q>
              </h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Tanpa transparansi tarif, pendaki sering merasa{" "}
                <strong>diketok</strong> dan guide tidak punya kepastian upah.
              </p>
            </div>
          </div>

          {/* Card 3: Trust Issue */}
          <div className="md:col-span-5 p-8 md:p-10 rounded-[2.5rem] bg-slate-50 border border-slate-200 flex flex-col justify-between hover:bg-white hover:shadow-xl transition-all duration-500 min-h-50 md:min-h-0">
            <ShieldAlert className="h-8 w-8 text-slate-400" />
            <div>
              <h3 className="text-xl font-black text-slate-900 italic">
                <q>Beli Kucing dalam Karung</q>
              </h3>
              <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                Sulit memverifikasi kredibilitas guide lokal tanpa adanya data
                track record yang valid.
              </p>
            </div>
          </div>

          {/* Card 4: Reputation - Full Width */}
          <div className="md:col-span-12 p-8 md:p-12 rounded-[2.5rem] border border-slate-100 bg-white flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8 shadow-sm">
            <div className="h-16 w-16 bg-slate-100 rounded-2xl flex items-center justify-center shrink-0">
              <TrendingDown className="h-8 w-8 text-slate-400" />
            </div>
            <div className="text-center md:text-left">
              <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">
                Reputasi yang Tidak Tercatat
              </h3>
              <p className="text-sm md:text-base text-slate-500 mt-2 max-w-3xl leading-relaxed">
                Banyak tenaga ahli lokal memiliki jam terbang tinggi, namun
                tidak didukung sistem dokumentasi mumpuni. Hal ini menghambat
                mereka untuk naik level atau mendapatkan pendapatan stabil.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
