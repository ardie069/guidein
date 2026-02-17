import press from "@/content/about/press.json";

export default function PressList() {
  if (!press || press.length === 0) return null;

  return (
    <section className="w-full py-24 px-6 bg-slate-50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl text-slate-900 font-black tracking-tight">
            Media & Publikasi
          </h2>
          <p className="mt-4 text-slate-500">
            Dokumentasi eksternal tentang pergerakan kami.
          </p>
        </div>

        <div className="grid gap-4">
          {press.map((item) => (
            <a
              key={item.url}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 bg-white border border-slate-200 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-emerald-500 hover:shadow-lg transition-all"
            >
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">
                  {item.source}
                </span>
                <h3 className="text-slate-900 font-bold text-lg group-hover:text-emerald-700 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-400">
                  {new Date(item.date).toLocaleDateString("id-ID", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>

              {/* Arrow Icon */}
              <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
