export default function AboutIntro() {
  return (
    <section className="w-full py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
        {/* Kiri: Filosofi & Latar Belakang */}
        <div className="flex flex-col gap-6">
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
            Filosofi di Balik GUIDEin
          </h2>
          <div className="space-y-4 text-lg text-slate-600 leading-relaxed">
            <p>
              Kami percaya bahwa teknologi seharusnya tidak menjauhkan manusia
              dari alam, melainkan mempermudah interaksi di dalamnya. Selama
              bertahun-tahun, layanan pendakian berjalan secara manual, penuh
              ketidakpastian, dan minim proteksi bagi pekerja lokal.
            </p>
            <p>
              GUIDEin hadir untuk mengisi celah tersebut. Sebagai jembatan
              digital, kami memastikan setiap pendaki mendapatkan layanan
              profesional dan setiap mitra lokal mendapatkan apresiasi yang
              layak atas keahlian mereka.
            </p>
          </div>
        </div>

        {/* Kanan: Pilar Strategis (Visi & Misi) */}
        <div className="bg-slate-900 rounded-3xl p-8 md:p-12 text-white shadow-2xl">
          <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
            <span className="w-8 h-px bg-emerald-500"></span>
            Pilar Pergerakan Kami
          </h2>

          <ul className="space-y-8">
            <li className="flex gap-4">
              <span className="text-emerald-500 font-black text-xl">01</span>
              <div>
                <h3 className="font-bold text-lg">Integritas & Keamanan</h3>
                <p className="text-slate-400 text-sm mt-1 leading-relaxed">
                  Menjadikan keselamatan sebagai parameter utama melalui sistem
                  verifikasi mitra dan standarisasi prosedur layanan.
                </p>
              </div>
            </li>

            <li className="flex gap-4">
              <span className="text-emerald-500 font-black text-xl">02</span>
              <div>
                <h3 className="font-bold text-lg">Keadilan Ekonomi Lokal</h3>
                <p className="text-slate-400 text-sm mt-1 leading-relaxed">
                  Mendorong transparansi tarif agar mitra lokal mendapatkan upah
                  yang adil tanpa potongan yang memberatkan.
                </p>
              </div>
            </li>

            <li className="flex gap-4">
              <span className="text-emerald-500 font-black text-xl">03</span>
              <div>
                <h3 className="font-bold text-lg">Ekosistem Berkelanjutan</h3>
                <p className="text-slate-400 text-sm mt-1 leading-relaxed">
                  Membangun histori profesional bagi porter dan guide sebagai
                  aset digital untuk pertumbuhan karir mereka ke depan.
                </p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
