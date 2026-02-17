"use client";

import { useState } from "react";
import { Send, CheckCircle2, Loader2, Sparkles } from "lucide-react";
import clsx from "clsx";

export default function CTA() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus("success");
        setMessage(data.message || "Selamat bergabung di ekspedisi ini.");
        setEmail("");
      } else {
        throw new Error(data.message || "Gagal bergabung. Coba lagi nanti.");
      }
    } catch (error: unknown) {
      setStatus("error");

      if (error instanceof Error) {
        setMessage(error.message);
      } else {
        setMessage("An unexpected error occurred");
      }
    }
  };

  return (
    <section
      id="cta"
      className="w-full py-40 px-6 bg-[#020617] text-white overflow-hidden relative"
    >
      {/* Microsoft Bloom Effect - Overlapping Emerald Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-emerald-600/10 blur-[140px] rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-[10%] -translate-y-[20%] w-100 h-100 bg-blue-600/10 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-4xl mx-auto flex flex-col items-center gap-12 text-center relative z-10">
        {/* Badge - Strategic Alignment */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-emerald-400 text-[10px] font-black uppercase tracking-[0.3em]">
          <Sparkles className="h-3 w-3" />
          Join the ecosystem
        </div>

        {/* Heading - Maximum Impact */}
        <h2 className="text-6xl md:text-8xl font-black leading-[0.85] tracking-[-0.05em] animate-in fade-in slide-in-from-bottom-8 duration-1000">
          Ready for the <br />
          <span className="text-transparent bg-clip-text bg-linear-to-b from-white to-white/40">
            Next Expedition?
          </span>
        </h2>

        <p className="text-xl md:text-2xl text-slate-400 max-w-2xl leading-relaxed font-medium">
          Kami tidak membangun hiasan. Kami membangun solusi nyata. Jadilah yang
          pertama merasakan sistem pendakian yang{" "}
          <span className="text-white">fair dan terorganisir.</span>
        </p>

        {/* The Form - Acrylic Design Style */}
        <div className="w-full max-w-lg relative group">
          <form
            className="relative flex flex-col sm:flex-row gap-3 p-2 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-2xl transition-all focus-within:border-emerald-500/50 shadow-2xl"
            onSubmit={handleSubmit}
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={status === "loading" || status === "success"}
              placeholder={
                status === "success"
                  ? "You're in!"
                  : "Enter your professional email"
              }
              className="flex-1 px-8 py-4 bg-transparent text-white placeholder:text-slate-500 focus:outline-none disabled:opacity-50 font-medium"
            />
            <button
              type="submit"
              disabled={status === "loading" || status === "success"}
              className={clsx(
                "px-10 py-4 rounded-full font-black text-xs uppercase tracking-widest transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer",
                status === "success"
                  ? "bg-emerald-500 text-white"
                  : "bg-white text-slate-950 hover:bg-emerald-500 hover:text-white",
              )}
            >
              {status === "loading" ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : status === "success" ? (
                <CheckCircle2 className="h-4 w-4" />
              ) : (
                <>
                  Join Waitlist <Send className="h-3 w-3" />
                </>
              )}
            </button>
          </form>

          {/* Error Message Positioning */}
          {status === "error" && (
            <p className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs font-bold text-red-400 uppercase tracking-widest">
              {message}
            </p>
          )}
        </div>

        {/* Stakeholders Chiplist */}
        <div className="mt-12 space-y-8">
          <div className="flex flex-wrap justify-center gap-4">
            {["Pendaki", "Porter", "Guide", "Partner"].map((role) => (
              <span
                key={role}
                className="px-5 py-2 rounded-full bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 hover:text-emerald-400 hover:border-emerald-500/50 transition-colors cursor-default"
              >
                {role}
              </span>
            ))}
          </div>

          <div className="space-y-2">
            <p className="text-[10px] text-slate-700 font-bold uppercase tracking-[0.4em]">
              Malang • Jawa Timur • Indonesia
            </p>
            <p className="text-[10px] text-slate-800 italic">
              *Built for the long haul. No shortcuts, just code.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
