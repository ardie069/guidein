import timeline from "@/content/about/timeline.json";

export default function Timeline() {
  if (!timeline || timeline.length === 0) return null;

  return (
    <section className="w-full py-24 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl text-slate-900 font-black tracking-tight">
            The Journey Trail
          </h2>
          <p className="mt-4 text-slate-500">
            Melihat kembali jejak yang sudah kami lalui.
          </p>
        </div>

        <div className="relative border-l-2 border-slate-100 ml-4 md:ml-32">
          {timeline.map((item, index) => (
            <div key={index} className="mb-12 ml-8 relative">
              {/* Dot Indikator */}
              <div className="absolute -left-[41px] top-1.5 w-5 h-5 rounded-full border-4 border-white bg-emerald-500 shadow-sm"></div>

              {/* Year Label - Desktop Only (Absolute Position) */}
              <div className="hidden md:block absolute -left-40 top-1 text-sm font-black text-slate-400 uppercase tracking-widest w-24 text-right">
                {item.year}
              </div>

              {/* Mobile Year Label */}
              <div className="md:hidden text-xs font-bold text-emerald-600 uppercase tracking-widest mb-1">
                {item.year}
              </div>

              {/* Event Card */}
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:bg-white hover:shadow-md transition-all">
                <p className="text-slate-700 font-medium leading-relaxed">
                  {item.event}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
