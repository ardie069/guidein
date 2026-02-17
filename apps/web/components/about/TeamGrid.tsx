/* eslint-disable @next/next/no-img-element */
import team from "@/content/about/team.json";

export default function TeamGrid() {
  return (
    <section className="w-full py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl text-slate-900 font-black tracking-tight">
            The Minds Behind the System
          </h2>
          <p className="mt-4 text-slate-500">
            Kombinasi antara tech-enthusiast dan penikmat ketinggian.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-12">
          {team.map((person) => (
            <div
              key={person.name}
              className="group flex flex-col items-center text-center"
            >
              {/* Info */}
              <h3 className="text-xl font-black text-slate-900 tracking-tight">
                {person.name}
              </h3>
              <p className="text-emerald-600 text-xs font-bold uppercase tracking-widest mt-1 mb-3">
                {person.role}
              </p>
              <p className="text-slate-500 text-sm leading-relaxed max-w-62.5">
                <q>{person.bio}</q>
              </p>

              {/* Optional: Social Link (Simulasi) */}
              <div className="mt-4 flex gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-900 hover:text-white transition-all cursor-pointer">
                  <span className="text-[10px] font-bold">GH</span>
                </div>
                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-900 hover:text-white transition-all cursor-pointer">
                  <span className="text-[10px] font-bold">LI</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
