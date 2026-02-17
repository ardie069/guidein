export default function ContactSection() {
  return (
    <section className="w-full py-32 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="bg-slate-50 rounded-[2.5rem] p-12 md:p-20 text-center border border-slate-100 shadow-sm">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tighter mb-6">
            Punya Ide Kolaborasi?
          </h2>
          <p className="text-slate-600 text-lg md:text-xl mb-12 max-w-xl mx-auto leading-relaxed">
            Dari kemitraan basecamp, liputan media, sampai diskusi soal tech
            stack, pintu kami selalu terbuka.{" "}
            <i>{"Let's"} scale this mission together</i>.
          </p>

          <div className="flex flex-col items-center gap-6">
            {/* Email Card */}
            <a
              href="mailto:contact@guidein.id"
              className="group relative inline-flex items-center gap-4 px-8 py-5 rounded-2xl bg-slate-900 text-white transition-all hover:bg-emerald-600 active:scale-95"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-emerald-400 group-hover:text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <span className="text-lg font-bold tracking-tight">
                contact@guidein.id
              </span>
            </a>

            <div className="flex gap-4 mt-4">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                Available for:
              </span>
              <span className="text-xs font-bold text-slate-900 uppercase tracking-widest">
                Partnership
              </span>
              <span className="text-xs font-bold text-slate-400 opacity-50">
                •
              </span>
              <span className="text-xs font-bold text-slate-900 uppercase tracking-widest">
                Media
              </span>
              <span className="text-xs font-bold text-slate-400 opacity-50">
                •
              </span>
              <span className="text-xs font-bold text-slate-900 uppercase tracking-widest">
                Inquiry
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
