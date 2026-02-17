export default function AboutHero() {
  return (
    <section className="w-full py-32 px-6 bg-slate-50 border-b border-slate-100">
      <div className="max-w-4xl mx-auto text-center flex flex-col gap-8">
        {/* Badge Kecil */}
        <div className="flex justify-center">
          <span className="px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold uppercase tracking-[0.2em]">
            Our Foundation
          </span>
        </div>

        <h1 className="text-4xl md:text-6xl text-slate-900 font-black tracking-tighter leading-tight">
          Membangun Standar Baru <br /> di Jalur Pendakian.
        </h1>

        <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
          GUIDEin lahir dari pertemuan antara realitas di lapangan dan kebutuhan
          akan sistem yang lebih adil. Kami tidak hanya membangun aplikasi, kami
          menata ulang infrastruktur layanan pendakian Indonesia.
        </p>
      </div>
    </section>
  );
}
