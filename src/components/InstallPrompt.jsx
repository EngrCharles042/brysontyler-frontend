import { useEffect, useState } from "react";
import { Download, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const STORAGE_KEY = "brysontyler_install_dismissed_at";
const COOLDOWN_MS = 7 * 24 * 60 * 60 * 1000; // 1 week

export default function InstallPrompt() {
  const [promptEvent, setPromptEvent] = useState(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onBeforeInstall = (e) => {
      e.preventDefault();

      try {
        const dismissedAt = Number(
          localStorage.getItem(STORAGE_KEY) || 0
        );
        if (Date.now() - dismissedAt < COOLDOWN_MS) return;
      } catch {
        /* ignore */
      }

      const isStandalone =
        window.matchMedia("(display-mode: standalone)").matches ||
        window.navigator.standalone === true;
      if (isStandalone) return;

      setPromptEvent(e);
      setVisible(true);
    };

    const onInstalled = () => {
      setVisible(false);
      setPromptEvent(null);
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const install = async () => {
    if (!promptEvent) return;
    promptEvent.prompt();
    try {
      await promptEvent.userChoice;
    } catch {
      /* ignore */
    }
    setVisible(false);
    setPromptEvent(null);
  };

  const dismiss = () => {
    try {
      localStorage.setItem(STORAGE_KEY, String(Date.now()));
    } catch {
      /* ignore */
    }
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: "spring", stiffness: 240, damping: 24 }}
          className="fixed bottom-4 inset-x-4 sm:inset-x-auto sm:right-4 sm:left-auto z-[900] max-w-sm mx-auto sm:mx-0"
        >
          <div className="relative rounded-2xl border border-yellow-500/20 bg-zinc-900/95 backdrop-blur-xl p-4 shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
            <button
              onClick={dismiss}
              aria-label="Dismiss"
              className="absolute top-2 right-2 text-zinc-500 hover:text-white transition"
            >
              <X size={16} />
            </button>
            <div className="flex items-start gap-3 pr-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-yellow-500/15 text-yellow-400 border border-yellow-500/20">
                <Download size={18} />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-black">Install Bryson Tyler</p>
                <p className="mt-1 text-xs text-zinc-400 leading-5">
                  Add to your home screen for a native-app feel and quicker
                  access.
                </p>
                <div className="mt-3 flex gap-2">
                  <button
                    onClick={install}
                    className="rounded-xl bg-yellow-400 px-4 py-2 text-xs font-black text-black hover:scale-[1.03] transition-all"
                  >
                    Install
                  </button>
                  <button
                    onClick={dismiss}
                    className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold text-zinc-300 hover:border-white/20 hover:text-white transition-all"
                  >
                    Not now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
