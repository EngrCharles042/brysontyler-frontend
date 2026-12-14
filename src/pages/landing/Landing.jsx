/* eslint-disable react-hooks/exhaustive-deps */

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldAlert, Lock, Eye, AlertTriangle } from "lucide-react";

const features = [
  { icon: Lock, label: "18+ VERIFIED" },
  { icon: Eye, label: "EXPLICIT MEDIA" },
  { icon: AlertTriangle, label: "PRIVATE ACCESS" },
];

export default function Landing() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const verified = localStorage.getItem("isVerified");

    if (verified === "true") {
      navigate("/");
    } else {
      setIsOpen(true);
    }
  }, []);

  const handleVerify = () => {
    localStorage.setItem("isVerified", "true");
    setIsOpen(false);
    navigate("/");
  };

  const handleBounce = () => {
    window.location.href = "https://www.google.com";
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-[#020202] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />

      <div className="absolute top-4 left-4 sm:top-8 sm:left-8 flex items-center gap-3">
        <div className="w-10 h-10 sm:w-11 sm:h-11 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-2xl flex items-center justify-center text-black font-black text-base sm:text-xl shrink-0">
          BT
        </div>

        <div>
          <h1 className="text-base sm:text-xl font-bold text-white leading-tight">
            Bryson Tyler
          </h1>

          <p className="text-yellow-400 text-[10px] sm:text-xs font-bold tracking-[0.2em]">
            PRODUCTIONS
          </p>
        </div>
      </div>

      <div className="relative max-w-xl w-full bg-[#0a0a0a] border border-white/10 rounded-3xl p-6 sm:p-10 text-center mt-20 sm:mt-0">
        <ShieldAlert
          size={56}
          className="text-yellow-400 mb-4 mx-auto"
        />

        <h2 className="text-white text-2xl sm:text-3xl font-black mb-4">
          AGE RESTRICTED
        </h2>

        <p className="text-zinc-400 text-sm sm:text-base mb-8">
          The content on this platform is intended for mature audiences only.
          Please confirm you are 18+ and accept our terms of service.
        </p>

        <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-8">
          {features.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="bg-zinc-900 rounded-2xl p-3 sm:p-4"
            >
              <Icon
                size={18}
                className="text-zinc-400 mb-2 mx-auto"
              />

              <p className="text-zinc-400 text-[9px] sm:text-xs font-bold leading-tight">
                {label}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            className="flex-1 rounded-2xl bg-yellow-400 hover:bg-yellow-300 text-black font-black py-3 px-6 transition"
            onClick={handleVerify}
          >
            I AM 18+
          </button>

          <button
            className="rounded-2xl bg-zinc-900 hover:bg-zinc-800 text-white font-bold py-3 px-6 transition"
            onClick={handleBounce}
          >
            EXIT
          </button>
        </div>
      </div>
    </div>
  );
}
