import AnimatedOutlet from "@/components/AnimatedOutlet";
import Link from "@/compat/Link";
import { usePathname } from "@/compat/navigation";
import { useAuthStore } from "@/store/useAuthStore";

export default function SettingsLayout() {
  const pathname = usePathname();
  const user = useAuthStore((state) => state.user);

  const creatorTabs = [
    {
      name: "Profile",
      href: "/dashboard/settings/profile",
    },
    {
      name: "Notifications",
      href: "/dashboard/settings/notifications",
    },
    {
      name: "Security",
      href: "/dashboard/settings/security",
    },
    {
      name: "Subscription",
      href: "/dashboard/settings/subscription",
    },
    {
      name: "Identity Docs",
      href: "/dashboard/settings/identity-docs",
    },
  ];

  const fanTabs = [
    {
      name: "Profile",
      href: "/dashboard/settings/profile",
    },
    {
      name: "Notifications",
      href: "/dashboard/settings/notifications",
    },
    {
      name: "Security",
      href: "/dashboard/settings/security",
    },
    {
      name: "Payment Methods",
      href: "/dashboard/settings/payment-methods",
    },
    {
      name: "Preferences",
      href: "/dashboard/settings/preferences",
    },
  ];

  const tabs =
    user?.role === "creator"
      ? creatorTabs
      : fanTabs;

  return (
    <div className="flex flex-col lg:flex-row gap-6 lg:gap-12">

      <aside className="w-full lg:w-64 shrink-0 flex lg:block overflow-x-auto scrollbar-hide gap-1 lg:gap-0 lg:space-y-2 border-b lg:border-b-0 border-white/5 pb-2 lg:pb-0">

        {tabs.map((tab) => {

          const isActive = pathname === tab.href;

          return (
            <Link
              key={tab.name}
              href={tab.href}
              className={`block whitespace-nowrap rounded-xl px-4 py-3 font-bold transition lg:w-full ${
                isActive
                  ? "text-yellow-400"
                  : "text-zinc-500 hover:bg-yellow-500 hover:text-black"
              }`}
            >
              {tab.name}
            </Link>
          );
        })}

      </aside>

      <main className="flex-1 min-w-0 rounded-3xl border border-white/5 bg-zinc-900 p-5 sm:p-8 lg:p-10 min-h-[500px]">
        <AnimatedOutlet />
      </main>

    </div>
  );
}