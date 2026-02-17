export default function AboutValues() {
  const values = [
    {
      title: "Safety-First Logic",
      description:
        "Bagi kami, keamanan bukan fitur tambahan, tapi fondasi dari setiap baris kode yang kami tulis. Integritas data mitra adalah kunci keselamatan pendaki.",
      tag: "#Security",
    },
    {
      title: "Radical Transparency",
      description:
        "Kami menghilangkan 'hidden layers'. Semua pihak harus tahu apa yang mereka bayar dan apa yang mereka dapatkan tanpa ada variabel yang disembunyikan.",
      tag: "#Integrity",
    },
    {
      title: "Local Empowerment",
      description:
        "Teknologi kami bukan untuk menggantikan peran manusia, tapi menjadi 'exoskeleton' bagi porter dan guide lokal agar lebih berdaya saing.",
      tag: "#Community",
    },
  ];

  return (
    <section className="w-full py-24 px-6 bg-slate-50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl text-slate-900 font-black tracking-tight">
            Nilai yang Menjaga Kami Tetap di Jalur
          </h2>
          <p className="mt-4 text-slate-500">
            Prinsip dasar dalam setiap keputusan arsitektur sistem kami.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((v, i) => (
            <div
              key={i}
              className="p-8 bg-white border border-slate-200 rounded-3xl hover:border-emerald-500 transition-all group"
            >
              <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">
                {v.tag}
              </span>
              <h3 className="text-slate-900 font-bold text-xl mt-3 mb-4">
                {v.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {v.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
