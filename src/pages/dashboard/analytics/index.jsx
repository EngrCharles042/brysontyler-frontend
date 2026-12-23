import {
  DollarSign,
  Users,
  Video,
  Eye,
  TrendingUp,
  Coins,
  Calendar,
  ArrowUpRight,
} from "lucide-react";
import { motion } from "framer-motion";
import { useCreatorAnalytics } from "@/hooks/useCreator";

export default function CreatorAnalyticsPage() {
  const { data, isLoading } = useCreatorAnalytics();

  const analytics = data?.analytics || {};

  const money = (v) => `$${Number(v || 0).toFixed(2)}`;

  if (isLoading) {
    return (
      <div className="h-[70vh] flex items-center justify-center text-zinc-500">
        Loading analytics...
      </div>
    );
  }

 const cards = [
  {
    title: "Total Earnings",
    value: money(analytics.totalEarnings),
    icon: DollarSign,
    color: "text-green-400",
    bg: "bg-green-500/10",
  },
  {
    title: "Subscribers",
    value: analytics.totalSubscribers || 0,
    icon: Users,
    color: "text-yellow-400",
    bg: "bg-yellow-500/10",
  },
  {
    title: "Content",
    value: analytics.totalContent || 0,
    icon: Video,
    color: "text-sky-400",
    bg: "bg-sky-500/10",
  },
  {
    title: "Wallet Balance",
    value: analytics.coinBalance || 0,
    icon: Coins,
    color: "text-orange-400",
    bg: "bg-orange-500/10",
  },
  {
    title: "Live Sessions",
    value: analytics.liveSessions || 0,
    icon: Calendar,
    color: "text-red-400",
    bg: "bg-red-500/10",
  },
  {
    title: "Profile Views",
    value: analytics.profileViews || 0,
    icon: Eye,
    color: "text-purple-400",
    bg: "bg-purple-500/10",
  },
];

  return (
    <div className="space-y-10">

      {/* Header */}

      <div className="flex justify-between items-end">

        <div>

          <p className="uppercase tracking-[.3em] text-xs text-yellow-400 font-black">
            Analytics
          </p>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black mt-3">
            Creator Analytics
          </h1>

          <p className="text-zinc-500 mt-3">
            Track your audience, earnings and performance.
          </p>

        </div>

      </div>

      {/* Cards */}

<div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <motion.div
              key={card.title}
              whileHover={{
                borderColor: "rgb(234,179,8)",
                boxShadow: "0 24px 60px -20px rgba(234,179,8,0.35)",
              }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="group rounded-3xl bg-zinc-900 border border-white/5 p-7"
            >
              <div className="flex justify-between items-start gap-3">

                <div className="min-w-0">

                  <p className="uppercase tracking-widest text-xs text-zinc-500 font-bold transition-colors group-hover:text-yellow-400">
                    {card.title}
                  </p>

                  <h2 className="text-4xl font-black mt-4 text-white">
                    {card.value}
                  </h2>

                </div>

                <div className={`shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center ${card.bg}`}>

                  <Icon
                    className={card.color}
                    size={22}
                  />

                </div>

              </div>

            </motion.div>
          );
        })}

      </div>

      {/* Performance */}

      <div className="grid lg:grid-cols-2 gap-8">

       <div className="rounded-3xl bg-zinc-900 border border-white/5 p-8">

  <div className="flex items-center gap-3 mb-8">

    <DollarSign className="text-green-400"/>

    <h2 className="text-2xl font-black">
      Revenue Overview
    </h2>

  </div>

  <div className="space-y-6">

    <Row
      title="Today"
      value={money(analytics.todayEarnings)}
    />

    <Row
      title="This Week"
      value={money(analytics.weeklyEarnings)}
    />

    <Row
      title="This Month"
      value={money(analytics.monthlyEarnings)}
    />

    <Row
      title="Lifetime"
      value={money(analytics.totalEarnings)}
    />

  </div>

</div>
        <div className="rounded-3xl bg-zinc-900 border border-white/5 p-8">

  <div className="flex items-center gap-3 mb-8">

    <TrendingUp className="text-yellow-400"/>

    <h2 className="text-2xl font-black">
      Audience
    </h2>

  </div>

  <div className="space-y-6">

    <Row
      title="Subscribers"
      value={analytics.totalSubscribers || 0}
      icon={<Users size={18}/>}
    />

    <Row
      title="Profile Views"
      value={analytics.profileViews || 0}
      icon={<Eye size={18}/>}
    />

    <Row
      title="Content Uploaded"
      value={analytics.totalContent || 0}
      icon={<Video size={18}/>}
    />

    <Row
      title="Coin Balance"
      value={analytics.coinBalance || 0}
      icon={<Coins size={18}/>}
    />

  </div>

</div>

      </div>

      {/* Highlights */}

     <div className="grid lg:grid-cols-3 gap-6">

  <Highlight
    title="Best Performing Content"
    value={analytics.bestVideo || "No uploads yet"}
  />

  <Highlight
    title="Top Supporter"
    value={analytics.topFan || "No data"}
  />

  <Highlight
    title="Average Watch Time"
    value={analytics.watchTime || "0 mins"}
  />

  <Highlight
    title="Most Popular Live"
    value={analytics.bestLive || "No live sessions"}
  />

  <Highlight
    title="Subscription Revenue"
    value={money(analytics.subscriptionRevenue)}
  />

  <Highlight
    title="Coin Revenue"
    value={money(analytics.coinRevenue)}
  />

</div>

    </div>
  );
}

function Row({
  title,
  value,
  icon,
}) {
  return (
    <div className="flex justify-between items-center border-b border-white/5 pb-4">

      <div className="flex items-center gap-3">

        {icon}

        <span className="text-zinc-500">
          {title}
        </span>

      </div>

      <span className="font-black">
        {value}
      </span>

    </div>
  );
}

function Highlight({ title, value }) {
  return (
    <motion.div
      whileHover={{
        borderColor: "rgb(234,179,8)",
        boxShadow: "0 24px 60px -20px rgba(234,179,8,0.35)",
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group rounded-3xl bg-zinc-900 border border-white/5 p-7"
    >

      <p className="text-xs uppercase tracking-widest text-zinc-500 font-bold transition-colors group-hover:text-yellow-400">
        {title}
      </p>

      <h3 className="mt-6 text-3xl font-black text-white">
        {value}
      </h3>

    </motion.div>
  );
}