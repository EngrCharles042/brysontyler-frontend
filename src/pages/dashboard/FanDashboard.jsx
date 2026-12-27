import {
  Wallet,
  CreditCard,
  Heart,
  Clock3,
  Bell,
  PlayCircle,
  Users,
  Coins,
  ChevronRight,
} from "lucide-react";
import { useFanDashboard, useFanHistory, usePayments, useSubscriptions } from "../../hooks/useFan";
import { useAuthStore } from "../../store/useAuthStore";
import {
  useCreateMembership,
} from "@/hooks/useMembership";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Share2, Copy, Check } from "lucide-react";
import { useNotifications } from "@/hooks/useNotifications";
import { motion } from "framer-motion";

export default function FanDashboardPage() {
const { data: dashboard } = useFanDashboard();
const { data: subscriptionsData } = useSubscriptions();
const { data: history } = useFanHistory();
const { data: payments } = usePayments();
const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);

const subscriptionsQuery = useSubscriptions();
const {
  data: notificationData,
} = useNotifications();

const recentNotifications =
  notificationData?.notifications
    ?.slice(0, 3) || [];
console.log(subscriptionsQuery);
const {
  mutate: buyMembership,
  isPending,
} = useCreateMembership();
const membership =
  user?.membership || {};

const currentPlan =
  membership.plan || "FREE";

const status =
  membership.status || "active";

const expiry =
  membership.endDate;
console.log("Dashboard response:", dashboard);
const [copied, setCopied] = useState(false);

const username =
  user?.name?.replace(/\s+/g, "").toLowerCase();

const profileLink = username
  ? `${window.location.origin}/profile/${encodeURIComponent(username)}`
  : "";

const copyProfileLink = async () => {
  await navigator.clipboard.writeText(profileLink);

  setCopied(true);

  setTimeout(() => setCopied(false), 2000);
};
const cards = [
  {
    title: "Membership",
    value:currentPlan || "FREE",
    icon: Users,
    color: "text-yellow-400",
  },
  {
    title: "Wallet",
    value: `$${dashboard?.fan?.coinBalance || 0}`,
    icon: Wallet,
    color: "text-green-400",
  },
  {
    title: "Payments",
    value: payments?.count || 0,
    icon: CreditCard,
    color: "text-blue-400",
  },
  {
    title: "Coins",
    value: dashboard?.fan?.coinBalance || 0,
    icon: Coins,
    color: "text-orange-400",
  },
];

const subscribedCreators =
  subscriptionsData?.subscriptions
    ?.filter((sub) => sub.creatorId)
    .slice(0, 4)
    .map((sub) => ({
      id: sub.creatorId._id,
      name: sub.creatorId.name,
      username: sub.creatorId.username || sub.creatorId.name,
      profileImage: sub.creatorId.profileImage,
      live: sub.creatorId.isLive || false,
    })) || [];

const activeSubscriptions =
  subscriptionsData?.subscriptions?.filter(
    (sub) => sub.creatorId && sub.status === "active",
  ) || [];
    
const notifications = [];
if (user?.membership?.plan && user.membership.plan !== "FREE") {
  notifications.push({
    icon: "👑",
    text: `Your ${user.membership.plan} membership is active.`,
  });
}
subscriptionsData?.subscriptions?.forEach((sub) => {
  if (!sub.creatorId) return;

  notifications.push({
    icon: "⭐",
    text: `You're subscribed to ${sub.creatorId.name}.`,
  });
});
payments?.payments?.slice(0, 2).forEach((payment) => {
  notifications.push({
    icon: "💳",
    text: `Payment of $${payment.amount} was initiated.`,
  });
});

if (notifications.length === 0) {
  notifications.push({
    icon: "🎉",
    text: "You're all caught up.",
  });
}

  if (!user) return null;

  return (
<div className="space-y-6 lg:space-y-10">
      {/* Header */}

<div
className="
flex
flex-col
lg:flex-row
justify-between
lg:items-end
gap-6
">        <div>
          <p className="text-yellow-400 font-black uppercase tracking-[0.3em] text-xs">
            Fan Dashboard
          </p>

<h1 className="text-3xl sm:text-4xl xl:text-5xl font-black">  Welcome back,
  <br />
  {user.name}
</h1>

          <p className="text-zinc-500 mt-3">
            Manage subscriptions, wallet and discover creators.
          </p>
        </div>

     
<div className="flex flex-wrap gap-3">

<button
  onClick={() => navigate("/dashboard/subscriptions")}
  className="px-6 py-3 rounded-2xl bg-yellow-500 text-black font-black hover:bg-yellow-400 transition"
>
  Discover Creators
</button>

{/* <button
  onClick={copyProfileLink}
  className="px-6 py-3 rounded-2xl border border-yellow-500/30 bg-yellow-500/10 text-yellow-400 hover:bg-yellow-500 hover:text-black transition flex items-center gap-2"
>
  {copied ? <Check size={18}/> : <Copy size={18}/>}

  {copied ? "Copied!" : "Share Profile"}
</button> */}

</div>
      </div>

      {/* Stats */}

      <div className="grid
grid-cols-1
sm:grid-cols-2
xl:grid-cols-4
gap-5">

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
              className="group bg-zinc-900 rounded-3xl border border-white/5 p-5 lg:p-7"
            >
              <div className="flex justify-between">

                <div>

                  <p className="text-xs uppercase tracking-widest text-zinc-500 font-bold transition-colors group-hover:text-yellow-400">
                    {card.title}
                  </p>

                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black mt-4">
                    {card.value}
                  </h2>

                </div>

                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center">

                  <Icon
                    className={card.color}
                    size={24}
                  />

                </div>

              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Grid */}

      <div className="grid
grid-cols-1
xl:grid-cols-2
gap-6">

        {/* Your Creators */}

        <div className="bg-zinc-900 rounded-3xl border border-white/5 p-5 lg:p-8">

          <div className="flex justify-between mb-8">

            <h2 className="font-black text-xl">
              Your Creators
            </h2>

            <PlayCircle className="text-yellow-400" />

          </div>

          <div className="space-y-4">

            {subscribedCreators.length === 0 && (
              <div className="text-sm text-zinc-500">
                You're not subscribed to any creators yet.{" "}
                <button
                  onClick={() => navigate("/dashboard/subscriptions")}
                  className="text-yellow-400 hover:text-yellow-300 font-bold"
                >
                  Discover creators
                </button>
                .
              </div>
            )}

            {subscribedCreators.map((item) => (
              <button
                key={item.id}
                onClick={() =>
                  navigate(`/profile/${encodeURIComponent(item.username)}`)
                }
                className="w-full flex items-center gap-4 rounded-2xl border border-white/5 hover:border-yellow-400/40 p-3 transition text-left"
              >
                <img
                  src={
                    item.profileImage ||
                    `https://ui-avatars.com/api/?name=${encodeURIComponent(item.name)}`
                  }
                  alt=""
                  className="h-12 w-12 rounded-full object-cover"
                />

                <div className="flex-1">
                  <h3 className="font-bold">{item.name}</h3>
                  <p className="text-xs text-zinc-500">
                    {item.live ? "🔴 Live now" : "View latest content"}
                  </p>
                </div>

                <ChevronRight className="text-zinc-500" />
              </button>
            ))}

          </div>

        </div>

        {/* Active Subscriptions */}

        <div className="bg-zinc-900 rounded-3xl border border-white/5 p-5 lg:p-8">

          <div className="flex justify-between mb-8">

            <h2 className="font-black text-xl">
              Active Subscriptions
            </h2>

            <CreditCard className="text-yellow-400" />

          </div>

          <div className="space-y-5">

            {activeSubscriptions.length === 0 && (
              <div className="text-sm text-zinc-500">
                No active subscriptions yet.
              </div>
            )}

            {activeSubscriptions.map((sub) => (
              <div
                key={sub._id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/5 last:border-0 last:pb-0"
              >
                <div>
                  <h3 className="font-bold">
                    {sub.creatorId?.name ?? "Unknown Creator"}
                  </h3>
                  <p className="text-zinc-500 text-sm">
                    {sub.endDate
                      ? `Renews ${new Date(sub.endDate).toLocaleDateString()}`
                      : "Active"}
                  </p>
                </div>

                <button
                  onClick={() =>
                    navigate(
                      `/profile/${encodeURIComponent(
                        sub.creatorId?.username || sub.creatorId?.name || ""
                      )}`
                    )
                  }
                  className="px-4 py-2 rounded-xl bg-yellow-500 text-black font-bold hover:bg-yellow-400 transition"
                >
                  Visit
                </button>
              </div>
            ))}
          </div>

        </div>

      </div>

      {/* Bottom */}

      <div className="grid
grid-cols-1
xl:grid-cols-2
gap-6">

        {/* Notifications */}

        <div className="bg-zinc-900 rounded-3xl border border-white/5 p-5 lg:p-8">

          <div className="flex items-center gap-3 mb-8">

            <Bell className="text-yellow-400" />

            <h2 className="font-black">
              Notifications
            </h2>

          </div>

          <div className="space-y-5">

{notifications.length ? (

notifications.map((note,index)=>(
<div
    key={index}
    className="flex items-start gap-3 pb-4 border-b border-white/5"
>

<span className="text-xl">
    {note.icon}
</span>

<p className="text-zinc-300">
    {note.text}
</p>

</div>
))

) : (

<p className="text-zinc-500">
You're all caught up.
</p>

)}

</div>

        </div>

        {/* Recent Activity */}

        <div className="bg-zinc-900 rounded-3xl border border-white/5 p-p-5 lg:p-8">

          <div className="flex items-center gap-3 mb-8">

            <Clock3 className="text-yellow-400" />

            <h2 className="font-black">
              Recent Activity
            </h2>

          </div>

          <div className="space-y-5">

            {payments?.payments?.slice(0,5).map((payment)=>(
<div key={payment._id} className="
flex
flex-col
sm:flex-row
justify-between
gap-2
">
    <span>
  {payment.paymentType === "subscription"
    ? `Subscription to ${payment.creatorId?.name ?? "Unknown Creator"}`
    : payment.paymentType === "membership"
    ? `${payment.membershipPlan} Membership`
    : payment.paymentType === "wallet"
    ? "Wallet Deposit"
    : payment.paymentType === "coins"
    ? `${payment.coinPurchase?.quantity} ${payment.coinPurchase?.coinType} Coins`
    : "Payment"}
</span>

    <span className="text-zinc-500">
        ${payment.amount}
    </span>
</div>
))}

          </div>

        </div>

      </div>

    </div>
  );
}