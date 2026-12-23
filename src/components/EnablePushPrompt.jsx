import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, X } from "lucide-react";
import { toast } from "react-toastify";
import { usePush } from "@/hooks/usePush";
import { useAuthStore } from "@/store/useAuthStore";

const STORAGE_KEY = "brysontyler_push_dismissed_at";
const COOLDOWN_MS = 7 * 24 * 60 * 60 * 1000;

export default function EnablePushPrompt() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const { supported, permission, subscribed, busy, subscribe } = usePush();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!isAuthenticated || !supported) return;
    if (subscribed) return;
    if (permission === "denied") return;

    try {
      const dismissedAt = Number(localStorage.getItem(STORAGE_KEY) || 0);
      if (Date.now() - dismissedAt < COOLDOWN_MS) return;
    } catch {
      /* ignore */
    }

    const timer = setTimeout(() => setVisible(true), 4000);
    return () => clearTimeout(timer);
  }, [isAuthenticated, supported, subscribed, permission]);

  const dismiss = () => {
    try {
      localStorage.setItem(STORAGE_KEY, String(Date.now()));
    } catch {
      /* ignore */
    }
    setVisible(false);
  };

  const handleEnable = async () => {
    try {
      await subscribe();
      toast.success("Push notifications enabled.");
      setVisible(false);
    } catch (err) {
      toast.error(err.message || "Could not enable notifications.");
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -80, opacity: 0 }}
          transition={{ type: "spring", stiffness: 240, damping: 24 }}
          className="fixed top-4 inset-x-4 sm:inset-x-auto sm:right-4 sm:left-auto z-[900] max-w-sm mx-auto sm:mx-0"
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
                <Bell size={18} />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-black">Stay in the loop</p>
                <p className="mt-1 text-xs text-zinc-400 leading-5">
                  Get notified when creators go live, drop new content, or
                  reply to your messages.
                </p>
                <div className="mt-3 flex gap-2">
                  <button
                    onClick={handleEnable}
                    disabled={busy}
                    className="rounded-xl bg-yellow-400 px-4 py-2 text-xs font-black text-black hover:scale-[1.03] disabled:opacity-60 transition-all"
                  >
                    {busy ? "Enabling..." : "Enable"}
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
