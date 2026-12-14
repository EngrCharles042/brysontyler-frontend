import {
  ArrowUpRight,
  ArrowDownRight,
  Users,
  Wallet,
  FileText,
  UserCheck,
  UserPlus,
  ShieldCheck,
  Crown,
  Film,
  DollarSign,
  Bell,
  Upload,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { motion } from "framer-motion";
import {
  useAdminStats,
  useApproveCreator,
  useMarkAdminNotificationRead,
  useRejectCreator,
} from "@/hooks/useAdmin";
import { useNavigate } from "react-router-dom";


export default function AdminOverview() {
const navigate = useNavigate();
const {
    data,
    isLoading,
} = useAdminStats();
const { mutate: approveCreator, isPending: approving } =
    useApproveCreator();
const { mutate: rejectCreator, isPending: rejecting } =
    useRejectCreator();
const { mutate: markNotificationRead } =
    useMarkAdminNotificationRead();
console.log("ADMIN DATA:", data);
console.log("STATS:", data?.stats);
const statsData = data?.stats;
  const stats = [
    {
        label: "Total Fans",
        value: statsData?.totalFans ?? 0,
        change: "",
        trend: "up",
        icon: Users,
    },
    {
        label: "Creators",
        value: statsData?.totalCreators ?? 0,
        change: "",
        trend: "up",
        icon: UserCheck,
    },
    {
        label: "Pending Applications",
        value: statsData?.pendingApplications ?? 0,
        change: "",
        trend: "neutral",
        icon: FileText,
    },
    {
        label: "Brand Videos",
        value: statsData?.totalBrandVideos ?? 0,
        change: "",
        trend: "up",
        icon: Film,
    },
    {
        label: "VIP Members",
        value: statsData?.vipMembers ?? 0,
        change: "",
        trend: "up",
        icon: Crown,
    },
    {
        label: "Elite Members",
        value: statsData?.eliteMembers ?? 0,
        change: "",
        trend: "up",
        icon: Crown,
    },
    {
        label: "Pending Review",
        value: statsData?.pendingContent ?? 0,
        change: "",
        trend: "neutral",
        icon: Film,
    },
    {
        label: "Revenue",
        value: `$${statsData?.totalRevenue ?? 0}`,
        change: "",
        trend: "up",
        icon: DollarSign,
    },
];
  // const notifications =
  //   data?.latestUsers?.map((user) => ({
  //       text: `${user.name} joined as ${user.role}`,
  //   })) || [];
  const notifications = data?.notifications || [];

  const pendingCreators =
    data?.pendingCreators || [];

  const notificationRouteFor = (type) => {
    switch (type) {
      case "creator":
        return "/admin/pending-creators";
      case "content":
      case "gallery":
        return "/admin/content-approval";
      case "payment":
        return "/admin/payments";
      case "membership":
        return "/admin/memberships";
      case "subscription":
        return "/admin/creators";
      case "signup":
        return "/admin/fans";
      default:
        return "/admin/notifications";
    }
  };

  const timeAgo = (iso) => {
    if (!iso) return "";
    const diff = Date.now() - new Date(iso).getTime();
    const sec = Math.max(1, Math.floor(diff / 1000));
    if (sec < 60) return `${sec}s ago`;
    const min = Math.floor(sec / 60);
    if (min < 60) return `${min}m ago`;
    const hr = Math.floor(min / 60);
    if (hr < 24) return `${hr}h ago`;
    const day = Math.floor(hr / 24);
    if (day < 7) return `${day}d ago`;
    const wk = Math.floor(day / 7);
    if (wk < 4) return `${wk}w ago`;
    return new Date(iso).toLocaleDateString();
  };
if (isLoading) {
    return (
        <div className="py-40 text-center">
            Loading dashboard...
        </div>
    );
}
  return (
    <div className="space-y-10">
      {/* Header */}

      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4">
        <div>
          <p className="uppercase tracking-[.3em] text-xs font-black text-amber-500">
            Admin Dashboard
          </p>

          <h1 className="text-3xl sm:text-4xl font-black mt-3">
            System Overview
          </h1>

          <p className="text-zinc-500 mt-3">
            Everything happening across Bryson Tyler.
          </p>
        </div>

        <button
          onClick={() => navigate("/admin/reports")}
          className="rounded-2xl bg-amber-500 px-6 py-3 text-black font-black hover:bg-amber-400 transition shrink-0 w-full sm:w-auto"
        >
          Generate Report
        </button>
      </div>

      {/* Stats */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((s) => (
          <motion.div
            key={s.label}
            whileHover={{
              borderColor: "rgb(234,179,8)",
              boxShadow: "0 24px 60px -20px rgba(234,179,8,0.35)",
            }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="group rounded-3xl border border-white/5 bg-[#080808] p-6"
          >
            <div className="flex justify-between items-start">
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-amber-500">
                <s.icon size={22} />
              </div>

              {s.change ? (
                <div
                  className={`flex items-center gap-1 rounded-full px-3 py-1 text-[10px] font-black ${
                    s.trend === "up"
                      ? "bg-emerald-500/10 text-emerald-400"
                      : s.trend === "down"
                      ? "bg-red-500/10 text-red-400"
                      : "bg-zinc-800 text-zinc-400"
                  }`}
                >
                  {s.trend === "up" && <ArrowUpRight size={12} />}
                  {s.trend === "down" && <ArrowDownRight size={12} />}
                  {s.change}
                </div>
              ) : null}
            </div>

            <p className="mt-6 text-xs uppercase tracking-[.25em] text-zinc-500 font-bold transition-colors group-hover:text-amber-400">
              {s.label}
            </p>

            <h2 className="mt-2 text-3xl font-black">
              {s.value}
            </h2>
          </motion.div>
        ))}
      </div>

      {/* Notifications + Quick Actions */}

     <div className="grid lg:grid-cols-2 gap-6">

  {/* RECENT NOTIFICATIONS */}

<div className="rounded-3xl border border-white/5 bg-[#080808] p-5 sm:p-8">

  <div className="flex items-center justify-between mb-8 gap-3">

    <div className="flex items-center gap-3 min-w-0">

      <Bell className="text-amber-500 shrink-0" />

      <div>
        <h2 className="text-xl font-black">
          Recent Notifications
        </h2>

        <p className="text-sm text-zinc-500 mt-1">
          Latest activity across the platform
        </p>
      </div>

    </div>

    <button
      onClick={() => navigate("/admin/notifications")}
      className="text-sm font-bold text-amber-500 hover:text-amber-400 transition"
    >
      View All
    </button>

  </div>


  <div className="space-y-4">

    {notifications.length > 0 ? (

      notifications.slice(0, 4).map((item, i) => {

        // Select icon based on notification type
        let Icon = Bell;
        let iconStyle = "text-zinc-400 bg-zinc-500/10";

        if (item.type === "signup") {
          Icon = UserPlus;
          iconStyle = "text-blue-400 bg-blue-500/10";
        }

        if (item.type === "creator") {
          Icon = ShieldCheck;
          iconStyle = "text-green-400 bg-green-500/10";
        }

        if (item.type === "membership") {
          Icon = Crown;
          iconStyle = "text-yellow-400 bg-yellow-500/10";
        }

        if (item.type === "subscription") {
          Icon = Users;
          iconStyle = "text-purple-400 bg-purple-500/10";
        }

        if (item.type === "payment") {
          Icon = DollarSign;
          iconStyle = "text-emerald-400 bg-emerald-500/10";
        }

        if (item.type === "content") {
          Icon = Upload;
          iconStyle = "text-pink-400 bg-pink-500/10";
        }

        return (

          <button
            key={item.id || i}
            onClick={() => {
              if (item.id && item.unread) {
                markNotificationRead(item.id);
              }
              navigate(notificationRouteFor(item.type));
            }}
            className="
              w-full
              text-left
              flex
              items-center
              gap-4
              rounded-2xl
              border
              border-white/5
              bg-black/30
              px-5
              py-4
              hover:border-amber-500/40
              transition
            "
          >

            {/* ICON */}

            <div
              className={`
                flex
                h-11
                w-11
                shrink-0
                items-center
                justify-center
                rounded-xl
                ${iconStyle}
              `}
            >
              <Icon size={18} />
            </div>


            {/* NOTIFICATION CONTENT */}

            <div className="min-w-0 flex-1">

              <p className="text-sm font-bold truncate">
                {item.title}
              </p>

              <p className="text-xs text-zinc-500 mt-1 line-clamp-1">
                {item.message}
              </p>

            </div>


            {/* TIMESTAMP + UNREAD */}

            <div className="flex items-center gap-3 shrink-0">
              {item.createdAt && (
                <span className="text-xs text-zinc-500 whitespace-nowrap">
                  {timeAgo(item.createdAt)}
                </span>
              )}

              {item.unread && (
                <span className="h-2 w-2 rounded-full bg-amber-500" />
              )}
            </div>

          </button>

        );

      })

    ) : (

      <div className="py-10 text-center">

        <Bell
          size={30}
          className="mx-auto text-zinc-700 mb-3"
        />

        <p className="text-zinc-500 text-sm">
          No recent notifications.
        </p>

      </div>

    )}

  </div>


  {/* VIEW ALL */}

  {notifications.length > 4 && (

    <button
      onClick={() => navigate("/admin/notifications")}
      className="
        mt-6
        w-full
        rounded-2xl
        border
        border-white/5
        bg-zinc-900
        py-3
        text-sm
        font-bold
        text-zinc-400
        hover:bg-amber-500
        hover:text-black
        transition
      "
    >
      View All Notifications
    </button>

  )}

</div>


  {/* QUICK ACTIONS */}
  <div className="rounded-3xl border border-white/5 bg-[#080808] p-5 sm:p-8">

    <h2 className="text-xl font-black mb-8">
      Quick Actions
    </h2>

    <div className="grid grid-cols-2 gap-4">

      <button
        onClick={() => navigate("/admin/gallery")}
        className="rounded-2xl bg-zinc-900 py-5 font-bold transition flex flex-col items-center gap-2 hover:bg-amber-500 hover:text-black"
      >
        <Upload size={20} />
        Upload Brand Video
      </button>

      <button
        onClick={() => navigate("/admin/pending-creators")}
        className="rounded-2xl bg-zinc-900 py-5 font-bold transition flex flex-col items-center gap-2 hover:bg-amber-500 hover:text-black"
      >
        <UserCheck size={20} />
        Review Creators
      </button>

      <button
        onClick={() => navigate("/admin/memberships")}
        className="rounded-2xl bg-zinc-900 py-5 font-bold transition flex flex-col items-center gap-2 hover:bg-amber-500 hover:text-black"
      >
        <Wallet size={20} />
        Memberships
      </button>

      <button
        onClick={() => navigate("/admin/reports")}
        className="rounded-2xl bg-zinc-900 py-5 font-bold transition flex flex-col items-center gap-2 hover:bg-amber-500 hover:text-black"
      >
        <FileText size={20} />
        Reports
      </button>

    </div>

  </div>

</div>

      {/* Pending Creators */}

      <div className="rounded-3xl border border-white/5 bg-[#080808] p-5 sm:p-8">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-xl font-black">
            Pending Creator Applications
          </h2>

          <button
            onClick={() => navigate("/admin/pending-creators")}
            className="text-amber-500 font-bold text-sm hover:text-amber-400 transition"
          >
            View All
          </button>
        </div>

        <div className="space-y-5">
          {pendingCreators.length > 0 ? (
            pendingCreators.map((creator) => {
              const stageName =
                creator.creatorApplication?.stageName;
              const busy = approving || rejecting;

              return (
                <div
                  key={creator._id}
                  className="rounded-2xl bg-black/30 p-5"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
                    <div className="flex items-center gap-4 min-w-0">
                      <img
                        src={
                          creator.profileImage ||
                          `https://ui-avatars.com/api/?name=${encodeURIComponent(
                            creator.name || "C"
                          )}`
                        }
                        alt={creator.name}
                        className="h-12 w-12 rounded-full object-cover shrink-0"
                      />

                      <div className="min-w-0">
                        <h3 className="font-black text-lg truncate">
                          {creator.name}
                        </h3>

                        <p className="mt-1 text-sm text-zinc-500 truncate">
                          {stageName ? `${stageName} · ` : ""}
                          Applied{" "}
                          {new Date(
                            creator.createdAt
                          ).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3 shrink-0">
                      <button
                        disabled={busy}
                        onClick={() => approveCreator(creator._id)}
                        className="flex items-center gap-2 rounded-xl bg-emerald-500/10 text-emerald-400 px-4 py-2 font-bold hover:bg-emerald-500/20 transition disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <CheckCircle2 size={16} />
                        Approve
                      </button>

                      <button
                        disabled={busy}
                        onClick={() => {
                          const reason = window.prompt(
                            "Reason for rejection (optional):"
                          );
                          if (reason === null) return;
                          rejectCreator({
                            id: creator._id,
                            reason,
                          });
                        }}
                        className="flex items-center gap-2 rounded-xl bg-red-500/10 text-red-400 px-4 py-2 font-bold hover:bg-red-500/20 transition disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <XCircle size={16} />
                        Reject
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="py-12 text-center">
              <UserCheck
                size={30}
                className="mx-auto text-zinc-700 mb-3"
              />
              <p className="text-zinc-500 text-sm">
                No pending applications.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Summary */}

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="rounded-3xl border border-white/5 bg-[#080808] p-5 sm:p-8">
          <h2 className="text-xl font-black mb-6">
            Brand Gallery
          </h2>

          <div className="space-y-4">
<Summary
title="Published Videos"
value={statsData?.publishedVideos ?? 0}
/>
<Summary
title="Featured Videos"
value={statsData?.featuredVideos ?? 0}
/>
<Summary
title="Draft Videos"
value={statsData?.draftVideos ?? 0}
/>
          </div>
        </div>

        <div className="rounded-3xl border border-white/5 bg-[#080808] p-5 sm:p-8">
          <h2 className="text-xl font-black mb-6">
            Membership Breakdown
          </h2>

          <div className="space-y-4">
<Summary
title="FREE Members"
value={statsData?.freeMembers ?? 0}
/>
<Summary
title="VIP Members"
value={statsData?.vipMembers ?? 0}
/>
<Summary
title="ELITE Members"
value={statsData?.eliteMembers ?? 0}
/>
          </div>
        </div>
      </div>
    </div>
  );
}

function Summary({ title, value }) {
  return (
    <div className="flex items-center justify-between rounded-2xl bg-black/30 px-5 py-4">
      <span className="text-zinc-400">{title}</span>

      <span className="font-black text-xl">
        {value}
      </span>
    </div>
  );
}