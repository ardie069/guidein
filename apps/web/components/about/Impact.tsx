export default function Impact() {
  return (
    <section className="w-full py-28 px-6 bg-slate-900 text-white relative overflow-hidden">
      {/* Subtle Background Pattern - Biar gak flat */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="grid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="white"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="inline-block px-4 py-1.5 mb-8 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-widest">
          The Long Game
        </div>

        <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-8">
          Dampak: Lebih dari Sekadar <br className="hidden md:block" /> Mencapai
          Puncak.
        </h2>

        <p className="text-lg md:text-xl text-slate-400 leading-relaxed max-w-3xl mx-auto">
          Setiap baris kode yang kami bangun punya satu tujuan: memastikan
          ekosistem pendakian Indonesia lebih manusiawi. Kami percaya bahwa
          keamanan pendaki dan kesejahteraan ekonomi lokal adalah dua sisi dari
          koin yang sama. *No-compromise.*
        </p>

        {/* Mini Stats/Points */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 text-left border-t border-slate-800 pt-12">
          <div>
            <h3 className="text-emerald-400 font-bold mb-2 uppercase text-xs tracking-widest">
              Social Impact
            </h3>
            <p className="text-sm text-slate-300">
              Menghilangkan diskriminasi tarif dan membangun reputasi digital
              bagi mitra lokal agar lebih dihargai secara profesional.
            </p>
          </div>
          <div>
            <h3 className="text-emerald-400 font-bold mb-2 uppercase text-xs tracking-widest">
              Environmental Safety
            </h3>
            <p className="text-sm text-slate-300">
              Sistem manajemen pendaki yang lebih tertib membantu meminimalisir
              risiko insiden dan mempermudah koordinasi darurat.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
