import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldAlert, Check } from "lucide-react";

const STORAGE_KEY = "brysontyler_age_confirmed";
const EXIT_URL = "https://www.google.com/";

export default function AgeGate() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const confirmed = localStorage.getItem(STORAGE_KEY);
      if (!confirmed) setOpen(true);
    } catch {
      setOpen(true);
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const accept = () => {
    try {
      localStorage.setItem(STORAGE_KEY, String(Date.now()));
    } catch {
      /* ignore */
    }
    setOpen(false);
  };

  const decline = () => {
    window.location.href = EXIT_URL;
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 sm:p-6"
          aria-modal="true"
          role="dialog"
          aria-labelledby="age-gate-title"
        >
          <motion.div
            initial={{ scale: 0.92, y: 24, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.92, y: 24, opacity: 0 }}
            transition={{ type: "spring", stiffness: 240, damping: 24 }}
            className="relative w-full max-w-lg overflow-hidden rounded-[32px] border border-yellow-500/20 bg-gradient-to-b from-zinc-900 to-black p-6 sm:p-10 text-white shadow-[0_0_80px_rgba(250,204,21,0.15)]"
          >
            <div className="absolute -top-20 -right-20 h-48 w-48 rounded-full bg-yellow-500/20 blur-[120px]" />
            <div className="absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-amber-500/15 blur-[120px]" />

            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-yellow-500/30 bg-yellow-500/10 text-yellow-400">
                <ShieldAlert size={30} />
              </div>

              <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.25em] text-red-300">
                Adults Only — 18+
              </span>

              <h2
                id="age-gate-title"
                className="mt-6 text-2xl sm:text-3xl font-black leading-tight"
              >
                You must be 18 or older
              </h2>

              <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-7">
                This website contains adult content and is intended for mature
                audiences only. By entering, you confirm that you are at least
                18 years of age (or the legal age of majority in your
                jurisdiction) and consent to view adult material.
              </p>

              <div className="mt-8 flex flex-col-reverse sm:flex-row gap-3 w-full">
                <button
                  onClick={decline}
                  className="flex-1 rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-sm font-bold text-zinc-300 hover:border-white/20 hover:bg-white/10 transition-all"
                >
                  I am under 18 — Exit
                </button>

                <button
                  onClick={accept}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-yellow-400 px-6 py-4 text-sm font-black text-black hover:scale-[1.03] hover:shadow-[0_0_35px_rgba(250,204,21,0.45)] transition-all"
                >
                  <Check size={18} />
                  I am 18 or older — Enter
                </button>
              </div>

              <p className="mt-6 text-[11px] leading-5 text-zinc-600">
                By continuing you also agree to our{" "}
                <a
                  href="/terms"
                  className="text-zinc-500 hover:text-yellow-400 underline"
                >
                  Terms
                </a>{" "}
                and{" "}
                <a
                  href="/privacy"
                  className="text-zinc-500 hover:text-yellow-400 underline"
                >
                  Privacy Policy
                </a>
                . This confirmation is stored locally on this device.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
