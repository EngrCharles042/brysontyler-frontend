import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Wrench, RefreshCw } from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";

export default function MaintenancePage() {
  const navigate = useNavigate();
  const role = useAuthStore((s) => s.user?.role);

  useEffect(() => {
    if (role === "admin") {
      navigate("/admin", { replace: true });
    }
  }, [role, navigate]);

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="max-w-xl w-full text-center">
        <div className="mx-auto h-24 w-24 rounded-3xl bg-amber-500/10 flex items-center justify-center">
          <Wrench size={48} className="text-amber-400" />
        </div>

        <p className="mt-10 uppercase tracking-[.35em] text-xs font-black text-amber-500">
          Scheduled Maintenance
        </p>

        <h1 className="mt-4 text-4xl font-black">We'll be right back</h1>

        <p className="mt-6 text-zinc-400 leading-relaxed">
          Bryson Tyler is temporarily offline while we make some improvements.
          Your account and all your content are safe. Please check back
          shortly.
        </p>

        <div className="mt-10 flex items-center justify-center gap-4">
          <button
            onClick={() => {
              window.location.href = "/";
            }}
            className="rounded-2xl bg-amber-500 hover:bg-amber-400 text-black font-black px-6 py-3 flex items-center gap-2"
          >
            <RefreshCw size={16} />
            Try Again
          </button>
        </div>
      </div>
    </div>
  );
}
