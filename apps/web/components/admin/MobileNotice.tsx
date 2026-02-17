"use client";

import { useSyncExternalStore, useState } from "react";
import { Smartphone, X } from "lucide-react";

// --- Helper Functions for Window Width ---
function subscribe(callback: () => void) {
  window.addEventListener("resize", callback);
  return () => window.removeEventListener("resize", callback);
}
const getSnapshot = () => window.innerWidth;
const getServerSnapshot = () => 1024;

const subscribeClient = () => () => {};
const getClientSnapshot = () => true;
const getClientServerSnapshot = () => false;

export default function MobileNotice({
  children,
}: {
  children: React.ReactNode;
}) {
  const width = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const isMounted = useSyncExternalStore(
    subscribeClient,
    getClientSnapshot,
    getClientServerSnapshot,
  );

  const [isDismissed, setIsDismissed] = useState(false);

  const isMobile = width < 1024;

  return (
    <>
      <main className="min-h-screen w-full">{children}</main>

      {isMounted && isMobile && !isDismissed && (
        <div className="fixed inset-0 z-9999 bg-slate-900/60 backdrop-blur-sm flex items-end md:items-center justify-center p-4 sm:p-6 animate-in fade-in duration-300">
          <div className="w-full max-w-sm bg-white rounded-[2rem] p-8 shadow-2xl relative overflow-hidden animate-in slide-in-from-bottom-10 md:zoom-in duration-500">
            {/* Close Button */}
            <button
              onClick={() => setIsDismissed(true)}
              className="absolute top-4 right-4 p-2 hover:bg-slate-100 rounded-full transition-colors group"
            >
              <X className="h-5 w-5 text-slate-400 group-hover:text-slate-900" />
            </button>

            {/* Visual Decor */}
            <div className="absolute -top-10 -right-10 opacity-5 pointer-events-none">
              <Smartphone className="h-40 w-40 text-slate-900" />
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="h-14 w-14 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6">
                <Smartphone className="h-7 w-7 text-emerald-600" />
              </div>

              <h2 className="text-xl font-black text-slate-900 tracking-tighter uppercase leading-tight">
                Responsive <span className="text-emerald-600">Mode</span>
              </h2>

              <p className="text-xs text-slate-500 mt-3 leading-relaxed font-medium">
                Dashboard Admin <strong>GUIDEin</strong> dioptimalkan untuk
                desktop. Gunakan layar lebih lebar untuk monitoring yang lebih
                akurat.
              </p>

              <button
                onClick={() => setIsDismissed(true)}
                className="w-full mt-8 py-4 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-emerald-600 transition-all active:scale-95 shadow-lg shadow-slate-200"
              >
                Saya Mengerti
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
