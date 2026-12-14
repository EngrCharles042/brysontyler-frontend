import AnimatedOutlet from "@/components/AnimatedOutlet";
import Link from "@/compat/Link";
import { usePathname } from "@/compat/navigation";
import { ArrowLeft } from "lucide-react";

export default function SettingsLayout() {
  const pathname = usePathname();
  const isIndex = pathname === "/dashboard/settings";

  return (
    <div className="space-y-6">
      {!isIndex && (
        <Link
          href="/dashboard/settings"
          className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-zinc-900 px-4 py-2 text-sm font-bold text-zinc-300 hover:border-yellow-400/40 hover:text-yellow-400 transition"
        >
          <ArrowLeft size={16} />
          Back to Settings
        </Link>
      )}

      <AnimatedOutlet />
    </div>
  );
}
