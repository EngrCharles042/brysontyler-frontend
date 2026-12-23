import { useLocation, useNavigate } from "react-router-dom";
import { Home, Users, Search, Radio, User } from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";

// Routes where the public bottom nav should not render.
const HIDDEN_PREFIXES = [
  "/dashboard",
  "/admin",
  "/login",
  "/signup",
  "/onboarding",
  "/CreatorProfilePage",
  "/CreatorPending",
  "/CreatorVerification",
  "/CoverImage",
  "/ProfileImage",
  "/Kyc",
  "/KycComplete",
  "/forgot-password",
  "/reset-password",
  "/verify-email",
  "/maintenance",
  "/live/",
];

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);

  const path = location.pathname;
  if (HIDDEN_PREFIXES.some((p) => path === p || path.startsWith(p))) {
    return null;
  }

  const accountTarget = user ? "/dashboard" : "/login";

  const items = [
    { label: "Home", icon: Home, to: "/", match: (p) => p === "/" },
    {
      label: "Creators",
      icon: Users,
      to: "/creators",
      match: (p) => p.startsWith("/creators") || p.startsWith("/profile"),
    },
    { label: "Search", icon: Search, to: "/search", match: (p) => p.startsWith("/search") },
    {
      label: "Live",
      icon: Radio,
      to: "/all-streams",
      match: (p) => p.startsWith("/all-streams"),
    },
    {
      label: user ? "Account" : "Sign in",
      icon: User,
      to: accountTarget,
      match: () => false,
    },
  ];

  return (
    <nav
      aria-label="Primary"
      className="fixed bottom-0 inset-x-0 z-40 lg:hidden border-t border-white/10 bg-black/90 backdrop-blur-xl pb-[env(safe-area-inset-bottom)]"
    >
      <ul className="grid grid-cols-5">
        {items.map(({ label, icon: Icon, to, match }) => {
          const active = match(path);
          return (
            <li key={label} className="flex">
              <button
                onClick={() => navigate(to)}
                className={`w-full flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] font-bold uppercase tracking-wider transition-colors ${
                  active
                    ? "text-yellow-400"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                <Icon size={20} strokeWidth={active ? 2.5 : 2} />
                <span>{label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
