/* eslint-disable @next/next/no-img-element */
"use client";

export default function Hero() {
  const scrollToCTA = () => {
    const ctaSection = document.getElementById("cta");
    if (ctaSection) {
      ctaSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="w-full min-h-screen flex items-center px-6 py-20 bg-white"
    >
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* LEFT: COPY */}
        <div className="flex flex-col gap-6 text-center md:text-left">
          {/* Eyebrow */}
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600">
            Step up your hiking game
          </span>

          {/* Headline */}
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 tracking-[-0.04em] leading-[1.15] md:leading-[1.1]">
            The New Standard <br />
            <span className="text-emerald-600">for the Trail.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-slate-600 max-w-xl">
            Temukan guide dan porter lokal yang sudah terverifikasi. Sistem
            transparan, pembayaran aman, dan kamu tinggal fokus ke puncaknya
            aja.
          </p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-4 mt-6 justify-center md:justify-start">
            <button
              onClick={scrollToCTA}
              className="px-8 py-4 rounded-full bg-slate-900 text-white font-semibold hover:bg-slate-800 transition-all shadow-lg shadow-slate-200 cursor-pointer"
            >
              Join Waitlist
            </button>
            <button className="px-8 py-4 rounded-full border border-slate-200 text-slate-600 font-semibold hover:bg-slate-50 transition-all">
              Mobile App Soon
            </button>
          </div>

          {/* Trust hint */}
          <div className="mt-12 flex flex-col gap-4 items-center md:items-start animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-300">
            {/* Label dengan aksen garis tipis ala Windows UI */}
            <div className="flex items-center gap-3">
              <div className="h-px w-8 bg-slate-200" />
              <p className="text-[10px] uppercase tracking-[0.3em] text-slate-400 font-black">
                Available Tracks
              </p>
            </div>

            {/* Mountain Pills - Stylish & Interactive */}
            <div className="flex flex-wrap justify-center md:justify-start gap-2 max-w-xl">
              {[
                "Arjuno",
                "Welirang",
                "Butak",
                "Penanggungan",
                "Argopuro",
                "Ranu Kumbolo",
                "Raung",
              ].map((mountain) => (
                <span
                  key={mountain}
                  className="px-4 py-1.5 rounded-full border border-slate-100 bg-slate-50/50 text-slate-500 text-xs font-medium hover:border-emerald-500/30 hover:bg-emerald-50 hover:text-emerald-700 transition-all duration-300 cursor-default"
                >
                  {mountain}
                </span>
              ))}
              <span className="px-4 py-1.5 rounded-full border border-dashed border-slate-200 text-slate-400 text-xs font-medium italic">
                + More coming soon
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT: MOCKUP */}
        <div className="mockup-phone ml-5 border-[#ff8938]">
          <div className="mockup-phone-camera"></div>
          <div className="mockup-phone-screen">
            <img
              alt="wallpaper"
              src="https://img.daisyui.com/images/stock/453966.webp"
              width={350}
            />
          </div>
        </div>

        {/* <div className="relative group">
          <div className="absolute -inset-4 bg-emerald-500/10 rounded-[3rem] blur-2xl transition-all group-hover:bg-emerald-500/20" />
          <img
            src="/app-showcase.png"
            className="relative rounded-[2rem] shadow-2xl border border-slate-200"
            alt="GUIDEin Interface"
          />
        </div> */}
      </div>
    </section>
  );
}
