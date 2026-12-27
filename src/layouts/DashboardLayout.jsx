import AnimatedOutlet from "@/components/AnimatedOutlet";
import { usePathname, useRouter } from "../compat/navigation";
import {
  BarChart3,
  Settings,
  Users,
  Video,
  Home,
  Heart,
  Wallet,
  History,
  Bell,
  CreditCard,
  MessageSquare,
  LogOut,
  Radio,
  Images,
  Gift,
  Rss,
  Receipt,
  Menu,
  X,
} from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";
import { useEffect, useState } from "react";
import { useLogout, useMe } from "@/hooks/useAuth";

const fanNavItems = [
  { name: "Overview", path: "/dashboard", icon: Home },
  { name: "Gallery", path: "/dashboard/gallery", icon: Images },
  { name: "Live", path: "/dashboard/live", icon: Radio },
  { name: "Subscriptions", path: "/dashboard/subscriptions", icon: Heart },
  { name: "Membership", path: "/dashboard/membership", icon: CreditCard },
  { name: "Feed", path: "/dashboard/feed", icon: Rss },
  { name: "Referral", path: "/dashboard/referral", icon: Gift },
  { name: "Notifications", path: "/dashboard/notifications", icon: Bell },
  { name: "Messages", path: "/dashboard/messages", icon: MessageSquare },
  { name: "Wallet", path: "/dashboard/wallet", icon: Wallet },
  { name: "History", path: "/dashboard/history", icon: History },
  { name: "Settings", path: "/dashboard/settings", icon: Settings },
];

const fanSections = [
  { title: "DISCOVER", items: fanNavItems.slice(0, 3) },
  { title: "COMMUNITY", items: fanNavItems.slice(3, 6) },
  { title: "ACCOUNT", items: fanNavItems.slice(6) },
];

const creatorNavItems = [
  { name: "Overview", path: "/dashboard", icon: BarChart3 },
  { name: "Content", path: "/dashboard/content", icon: Video },
  { name: "Go Live", path: "/dashboard/live", icon: Radio },
  { name: "Subscribers", path: "/dashboard/subscribers", icon: Users },
  { name: "Notifications", path: "/dashboard/notifications", icon: Bell },
  { name: "Messages", path: "/dashboard/messages", icon: MessageSquare },
  { name: "Wallet", path: "/dashboard/wallet", icon: Wallet },
  { name: "Analytics", path: "/dashboard/analytics", icon: BarChart3 },
  { name: "Collaborations", path: "/dashboard/collaborations", icon: Heart },
  { name: "Payouts", path: "/dashboard/payouts", icon: CreditCard },
  { name: "Statements", path: "/dashboard/statements", icon: Receipt },
  { name: "Settings", path: "/dashboard/settings", icon: Settings },
];

export default function DashboardLayout() {
  const router = useRouter();
  const pathname = usePathname();

  const auth = useAuthStore();
  const { mutate: logout } = useLogout();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Keeps the Zustand user fresh so admin-side changes (membership
  // upgrade, suspension, role changes) reflect without a re-login.
  useMe();

  const isCreator = auth.user?.role === "creator";
  const brand = isCreator ? "CREATOR STUDIO" : "FAN DASHBOARD";

  // Close drawer whenever the route changes.
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Prevent body scroll while the drawer is open.
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
  }, [mobileOpen]);

  const go = (path) => {
    router.push(path);
    setMobileOpen(false);
  };

  const renderNav = () => (
    <nav className="space-y-8">
      {isCreator
        ? creatorNavItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.path;
            return (
              <button
                key={item.name}
                onClick={() => go(item.path)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                  active
                    ? "text-yellow-400 font-bold"
                    : "text-zinc-500 hover:bg-yellow-500 hover:text-black hover:font-bold"
                }`}
              >
                <Icon size={18} />
                <span>{item.name}</span>
              </button>
            );
          })
        : fanSections.map((section) => (
            <div key={section.title}>
              <p className="text-[10px] uppercase tracking-[0.35em] text-zinc-600 font-black mb-3">
                {section.title}
              </p>

              <div className="space-y-2">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const active = pathname === item.path;
                  return (
                    <button
                      key={item.name}
                      onClick={() => go(item.path)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                        active
                          ? "text-yellow-400 font-bold"
                          : "text-zinc-500 hover:bg-yellow-500 hover:text-black hover:font-bold"
                      }`}
                    >
                      <Icon size={18} />
                      <span>{item.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
    </nav>
  );

  const renderSignOut = () => (
    <button
      onClick={() => {
        setMobileOpen(false);
        logout();
      }}
      className="flex items-center gap-2 text-zinc-500 hover:text-red-500 text-sm font-bold transition-colors px-4"
    >
      <LogOut size={18} />
      <span>SIGN OUT</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-[#050505] text-white flex overflow-hidden">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-64 h-screen sticky top-0 shrink-0 overflow-y-auto scrollbar-hide border-r border-white/10 px-8 py-6 flex-col justify-between">
        <div>
          <div className="text-xl font-black mb-8 tracking-widest text-yellow-500">
            {brand}
          </div>
          {renderNav()}
        </div>
        {renderSignOut()}
      </aside>

      {/* Mobile drawer + backdrop */}
      <div
        className={`lg:hidden fixed inset-0 z-40 transition-opacity duration-300 ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileOpen(false)}
      >
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      </div>

      <aside
        className={`lg:hidden fixed top-0 left-0 z-50 h-screen w-72 max-w-[85vw] bg-[#050505] border-r border-white/10 px-6 py-6 flex flex-col justify-between overflow-y-auto scrollbar-hide transform transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div>
          <div className="flex items-center justify-between mb-8">
            <div className="text-xl font-black tracking-widest text-yellow-500">
              {brand}
            </div>
            <button
              onClick={() => setMobileOpen(false)}
              className="text-zinc-400 hover:text-white"
              aria-label="Close menu"
            >
              <X size={22} />
            </button>
          </div>
          {renderNav()}
        </div>
        {renderSignOut()}
      </aside>

      <div className="flex-1 min-w-0 flex flex-col">
        {/* Mobile top bar — fixed so it never scrolls away.
            Using fixed instead of sticky because iOS Safari's viewport
            quirks can let sticky elements scroll off with the body. */}
        <header className="lg:hidden fixed top-0 inset-x-0 z-30 flex items-center justify-between bg-[#050505]/90 backdrop-blur border-b border-white/5 px-4 py-3">
          <button
            onClick={() => setMobileOpen(true)}
            className="p-2 -ml-2 text-zinc-300 hover:text-white"
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>
          <div className="text-sm font-black tracking-widest text-yellow-500">
            {brand}
          </div>
          <div className="w-8" />
        </header>

        <main className="flex-1 min-w-0 overflow-y-auto p-4 pt-20 sm:p-6 sm:pt-20 lg:p-12">
          <AnimatedOutlet />
        </main>
      </div>
    </div>
  );
}
