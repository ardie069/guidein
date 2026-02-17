"use client";

import {
  Milestone,
  Search,
  BarChart3,
  Rocket,
  Compass,
  Quote,
} from "lucide-react";

export default function MVP() {
  return (
    <section
      id="mvp"
      className="w-full py-32 md:py-56 px-6 bg-white relative overflow-hidden"
    >
      {/* Visual Accent - Microsoft Gradient Style */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl bg-emerald-50/40 rounded-full blur-[160px] -z-10" />

      <div className="max-w-6xl mx-auto flex flex-col gap-24">
        {/* Heading - Strategic Mission */}
        <div className="max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-black uppercase tracking-[0.3em]">
            <Compass className="h-3 w-3" />
            Strategic Mission
          </div>
          <h2 className="text-5xl md:text-7xl text-slate-900 font-black tracking-tighter leading-[0.95]">
            The Main Quest: <br />
            <span className="text-slate-400">Porter & Guide First.</span>
          </h2>
          <p className="text-xl text-slate-500 leading-relaxed font-medium">
            Kami memilih untuk menyelesaikan masalah fundamental. Bukan karena
            acak, namun karena di sinilah <strong>nyawa</strong> dari setiap
            ekspedisi dimulai.
          </p>
        </div>

        {/* The Logic Box - Elevated Glassmorphism */}
        <div className="relative">
          {/* Phase Tag */}
          <div className="absolute -top-4 left-10 z-20 bg-slate-900 text-white px-6 py-2 rounded-full font-black text-[10px] uppercase tracking-[0.3em] shadow-xl">
            Phase 1 Focus
          </div>

          <div className="bg-white border border-slate-100 rounded-[3.5rem] p-10 md:p-20 shadow-2xl shadow-slate-200/50 relative overflow-hidden">
            {/* Quote Background Accent */}
            <Quote className="absolute -top-10 -right-10 h-64 w-64 text-slate-50 opacity-[0.03]" />

            <div className="relative z-10">
              <div className="max-w-3xl mx-auto text-center mb-20">
                <p className="text-2xl md:text-3xl text-slate-800 font-bold leading-tight tracking-tight">
                  <q className="italic text-emerald-600">
                    Kita tidak butuh seribu fitur jika masalah fundamentalnya
                    belum selesai. Keamanan pendaki dan kesejahteraan mitra
                    adalah prioritas mutlak.
                  </q>
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                {/* Reason 01 */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="text-4xl font-black text-slate-400 tracking-tighter">
                      01
                    </span>
                    <div className="h-px flex-1 bg-slate-100" />
                    <Milestone className="h-5 w-5 text-emerald-500" />
                  </div>
                  <h4 className="text-slate-900 font-black text-lg tracking-tight">
                    The Gatekeepers
                  </h4>
                  <p className="text-sm text-slate-500 leading-relaxed font-medium">
                    Porter dan guide adalah lini pertama dalam menangani{" "}
                    <strong>situasi darurat</strong>. Standarisasi mereka adalah
                    investasi nyawa.
                  </p>
                </div>

                {/* Reason 02 */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="text-4xl font-black text-slate-400 tracking-tighter">
                      02
                    </span>
                    <div className="h-px flex-1 bg-slate-100" />
                    <Search className="h-5 w-5 text-emerald-500" />
                  </div>
                  <h4 className="text-slate-900 font-black text-lg tracking-tight">
                    The Broken Root
                  </h4>
                  <p className="text-sm text-slate-500 leading-relaxed font-medium">
                    Masalah harga dan kepercayaan berakar di sini. Jika akarnya
                    sehat, seluruh ekosistem pendakian akan mengikuti secara
                    otomatis.
                  </p>
                </div>

                {/* Reason 03 */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="text-4xl font-black text-slate-400 tracking-tighter">
                      03
                    </span>
                    <div className="h-px flex-1 bg-slate-100" />
                    <BarChart3 className="h-5 w-5 text-emerald-500" />
                  </div>
                  <h4 className="text-slate-900 font-black text-lg tracking-tight">
                    Future Scaling
                  </h4>
                  <p className="text-sm text-slate-500 leading-relaxed font-medium">
                    Data interaksi ini akan menjadi basis infrastruktur layanan
                    kami di masa depan.
                    <i> Start small, think big.</i>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Callout - The "Microsoft Next" Vibe */}
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-6 px-8 py-4 rounded-[2rem] bg-slate-50 border border-slate-100">
            <Rocket className="h-6 w-6 text-emerald-600 animate-bounce" />
            <p className="text-sm font-bold text-slate-900 uppercase tracking-widest">
              Next Milestone:{" "}
              <span className="text-slate-400">
                Integrated Logistics & Rescue
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
