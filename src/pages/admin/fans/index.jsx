import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Users,
  Search,
  Ban,
  Mail,
  Crown,
  DollarSign,
  Activity,
  XCircle,
  Trash2,
  Filter,
  Send,
  ShieldOff,
} from "lucide-react";

import {
  useAllFans,
  useDeleteUser,
  useManualUpgradeMembership,
  useSuspendUser,
  useUnsuspendUser,
  useSendUserEmail,
} from "@/hooks/useAdmin";

const HOVER = {
  scale: 1.02,
  boxShadow: "0 0 24px rgba(245, 158, 11, 0.15)",
  borderColor: "rgba(245, 158, 11, 0.4)",
};

const SPRING = { type: "spring", stiffness: 260, damping: 22 };

const PLAN_FILTERS = [
  { value: "all", label: "All" },
  { value: "FREE", label: "Free" },
  { value: "VIP", label: "VIP" },
  { value: "ELITE", label: "Elite" },
  { value: "active", label: "Active Only" },
  { value: "suspended", label: "Suspended" },
];

const formatMoney = (n) => `$${Number(n || 0).toFixed(2)}`;

export default function FansPage() {
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [selectedFan, setSelectedFan] = useState(null);
  const [planFilter, setPlanFilter] = useState("all");
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const [membershipPlan, setMembershipPlan] = useState("VIP");
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [emailSubject, setEmailSubject] = useState("");
  const [emailBody, setEmailBody] = useState("");
  const [showSuspendModal, setShowSuspendModal] = useState(false);
  const [suspendReason, setSuspendReason] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState("");

  const { data, isLoading } = useAllFans();
  const upgradeMembership = useManualUpgradeMembership();
  const deleteMutation = useDeleteUser();
  const suspendMutation = useSuspendUser();
  const unsuspendMutation = useUnsuspendUser();
  const emailMutation = useSendUserEmail();

  const fans = data?.fans || [];

  useEffect(() => {
    if (!selectedFan) return;
    const updated = fans.find((f) => f._id === selectedFan._id);
    if (updated && updated !== selectedFan) setSelectedFan(updated);
  }, [fans, selectedFan]);

  useEffect(() => {
    if (!showFilterMenu) return;
    const close = () => setShowFilterMenu(false);
    window.addEventListener("click", close);
    return () => window.removeEventListener("click", close);
  }, [showFilterMenu]);

  const filteredFans = useMemo(() => {
    const term = search.toLowerCase();
    return fans.filter((fan) => {
      if (term) {
        const matches =
          fan.name?.toLowerCase().includes(term) ||
          fan.email?.toLowerCase().includes(term);
        if (!matches) return false;
      }

      if (planFilter === "all") return true;
      if (planFilter === "active")
        return (
          !fan.isSuspended &&
          fan.membership?.status === "active" &&
          (fan.membership?.plan || "FREE") !== "FREE"
        );
      if (planFilter === "suspended") return !!fan.isSuspended;
      return (fan.membership?.plan || "FREE") === planFilter;
    });
  }, [fans, search, planFilter]);

  const premiumFans = fans.filter(
    (f) => (f.membership?.plan || "FREE") !== "FREE"
  );
  const activeFans = fans.filter(
    (f) =>
      !f.isSuspended &&
      f.membership?.status === "active" &&
      (f.membership?.plan || "FREE") !== "FREE"
  );
  const totalRevenue = fans.reduce(
    (sum, f) => sum + Number(f.totalSpent || 0),
    0
  );

  const handleMembershipUpgrade = () => {
    if (!selectedFan) return;
    upgradeMembership.mutate({
      id: selectedFan._id,
      plan: membershipPlan,
    });
  };

  const handleSendEmail = () => {
    if (!selectedFan) return;
    emailMutation.mutate(
      {
        id: selectedFan._id,
        subject: emailSubject,
        body: emailBody,
      },
      {
        onSuccess: () => {
          setShowEmailModal(false);
          setEmailSubject("");
          setEmailBody("");
        },
      }
    );
  };

  const handleSuspend = () => {
    if (!selectedFan) return;
    suspendMutation.mutate(
      { id: selectedFan._id, reason: suspendReason },
      {
        onSuccess: () => {
          setShowSuspendModal(false);
          setSuspendReason("");
        },
      }
    );
  };

  const handleUnsuspend = () => {
    if (!selectedFan) return;
    unsuspendMutation.mutate(selectedFan._id);
  };

  const handleDelete = () => {
    if (!selectedFan) return;
    deleteMutation.mutate(selectedFan._id, {
      onSuccess: () => {
        setShowDeleteModal(false);
        setDeleteConfirm("");
        setSelectedFan(null);
      },
    });
  };

  if (isLoading) {
    return (
      <div className="py-40 text-center text-zinc-500">
        Loading fans...
      </div>
    );
  }

  return (
    <>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex justify-between items-end">
          <div>
            <p className="uppercase tracking-[.35em] text-xs text-amber-500 font-black">
              Community
            </p>
            <h1 className="mt-3 text-3xl sm:text-4xl font-black">Fans</h1>
            <p className="mt-3 text-zinc-500">
              View and manage every fan registered on the platform.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid lg:grid-cols-4 gap-6">
          <StatCard
            icon={Users}
            title="Total Fans"
            value={fans.length}
            color="blue"
          />
          <StatCard
            icon={Crown}
            title="Premium Fans"
            value={premiumFans.length}
            color="amber"
          />
          <StatCard
            icon={DollarSign}
            title="Fan Spend"
            value={formatMoney(totalRevenue)}
            color="green"
          />
          <StatCard
            icon={Activity}
            title="Active Members"
            value={activeFans.length}
            color="purple"
          />
        </div>

        {/* Search + Filters */}
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-5 top-4 text-zinc-500"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search fan..."
              className="w-full rounded-2xl border border-white/10 bg-[#090909] py-4 pl-14 pr-5 outline-none focus:border-amber-500"
            />
          </div>

          <div className="relative">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowFilterMenu((v) => !v);
              }}
              className="w-full lg:w-auto h-full rounded-2xl border border-white/10 bg-[#090909] px-6 py-4 hover:border-amber-500 flex items-center justify-center gap-2 transition-colors"
            >
              <Filter size={18} />
              Filters
              {planFilter !== "all" && (
                <span className="rounded-full bg-amber-500 text-black text-[10px] font-black px-2 py-0.5">
                  {PLAN_FILTERS.find((f) => f.value === planFilter)?.label}
                </span>
              )}
            </button>

            {showFilterMenu && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="absolute right-0 z-40 mt-2 w-56 rounded-2xl border border-white/10 bg-[#0b0b0b] p-2 shadow-xl"
              >
                {PLAN_FILTERS.map((f) => (
                  <button
                    key={f.value}
                    onClick={() => {
                      setPlanFilter(f.value);
                      setShowFilterMenu(false);
                    }}
                    className={`w-full text-left rounded-xl px-3 py-2 text-sm transition-colors ${
                      planFilter === f.value
                        ? "bg-amber-500/10 text-amber-400"
                        : "hover:bg-white/5 text-zinc-300"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-hidden rounded-[30px] border border-white/5 bg-[#090909]">
          <table className="w-full">
            <thead className="bg-black/20">
              <tr className="text-left text-sm text-zinc-500">
                <th className="px-8 py-5">Fan</th>
                <th>Membership</th>
                <th>Total Spent</th>
                <th>Joined</th>
                <th>Renewal</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredFans.map((fan) => (
                <tr
                  key={fan._id}
                  onClick={() => setSelectedFan(fan)}
                  className="border-t border-white/5 hover:bg-white/5 cursor-pointer transition-colors"
                >
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <img
                        src={
                          fan.profileImage ||
                          `https://ui-avatars.com/api/?name=${encodeURIComponent(
                            fan.name
                          )}`
                        }
                        alt={fan.name}
                        className="h-12 w-12 rounded-full object-cover"
                      />
                      <div>
                        <h3 className="font-bold">{fan.name}</h3>
                        <p className="text-sm text-zinc-500">{fan.email}</p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <PlanBadge plan={fan.membership?.plan} />
                  </td>
                  <td className="font-bold text-green-400">
                    {formatMoney(fan.totalSpent)}
                  </td>
                  <td>
                    {new Date(fan.createdAt).toLocaleDateString()}
                  </td>
                  <td>
                    {fan.membership?.endDate
                      ? new Date(fan.membership.endDate).toLocaleDateString()
                      : "-"}
                  </td>
                  <td>
                    <StatusBadge fan={fan} />
                  </td>
                </tr>
              ))}

              {!filteredFans.length && (
                <tr>
                  <td
                    colSpan={6}
                    className="py-12 text-center text-zinc-500"
                  >
                    No fans found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Fan Details Modal */}
        {selectedFan && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-6">
            <div className="max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-[32px] border border-white/10 bg-[#0b0b0b]">
              <img
                src={
                  selectedFan.coverImage ||
                  "https://placehold.co/1400x350/111111/444444?text=Fan+Profile"
                }
                alt=""
                className="h-72 w-full object-cover"
              />

              <div className="p-10">
                <div className="-mt-24 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                  <div className="flex flex-col gap-6 sm:flex-row">
                    <img
                      src={
                        selectedFan.profileImage ||
                        `https://ui-avatars.com/api/?name=${encodeURIComponent(
                          selectedFan.name
                        )}`
                      }
                      alt={selectedFan.name}
                      className="h-40 w-40 rounded-3xl border-4 border-[#0b0b0b] object-cover"
                    />
                    <div className="pt-4 sm:pt-20">
                      <div className="flex items-center gap-3 flex-wrap">
                        <h2 className="text-4xl font-black">
                          {selectedFan.name}
                        </h2>
                        {selectedFan.isSuspended && (
                          <span className="rounded-full bg-red-500/20 text-red-400 px-3 py-1 text-xs font-black uppercase tracking-widest">
                            Suspended
                          </span>
                        )}
                      </div>
                      <p className="mt-2 text-zinc-500 break-all">
                        {selectedFan.email}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedFan(null)}
                    className="self-start rounded-2xl border border-white/10 p-3 hover:border-red-500 transition-colors"
                  >
                    <XCircle size={28} />
                  </button>
                </div>

                <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                  <Info title="Email" value={selectedFan.email} />
                  <Info
                    title="Country"
                    value={selectedFan.country || "-"}
                  />
                  <Info
                    title="Joined"
                    value={
                      selectedFan.createdAt
                        ? new Date(selectedFan.createdAt).toLocaleDateString()
                        : "-"
                    }
                  />
                  <Info
                    title="Membership"
                    value={selectedFan.membership?.plan || "FREE"}
                  />
                  <Info
                    title="Membership Status"
                    value={selectedFan.membership?.status || "-"}
                  />
                  <Info
                    title="Renewal"
                    value={
                      selectedFan.membership?.endDate
                        ? new Date(
                            selectedFan.membership.endDate
                          ).toLocaleDateString()
                        : "-"
                    }
                  />
                  <Info
                    title="Total Spent"
                    value={formatMoney(selectedFan.totalSpent)}
                  />
                  <Info
                    title="KYC"
                    value={selectedFan.isKYCVerified ? "Verified" : "Pending"}
                  />
                </div>

                {selectedFan.isSuspended && selectedFan.suspensionReason && (
                  <div className="mt-6 rounded-3xl border border-red-500/30 bg-red-500/5 p-5">
                    <p className="text-xs uppercase tracking-[.25em] text-red-400 font-black">
                      Suspension Reason
                    </p>
                    <p className="mt-2 text-zinc-300 leading-7">
                      {selectedFan.suspensionReason}
                    </p>
                  </div>
                )}

                <div className="mt-10 rounded-3xl bg-black/30 p-6">
                  <h3 className="mb-4 font-black">Bio</h3>
                  <p className="leading-7 text-zinc-400">
                    {selectedFan.bio || "No bio available."}
                  </p>
                </div>

                {/* Membership Management */}
                <div className="mt-10 rounded-3xl border border-amber-500/20 bg-amber-500/5 p-6">
                  <h3 className="mb-6 flex items-center gap-2 text-xl font-black">
                    <Crown className="text-amber-400" />
                    Membership Management
                  </h3>

                  <div className="grid gap-5 md:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-bold text-zinc-400">
                        Current Plan
                      </label>
                      <div
                        className={`rounded-2xl px-4 py-4 font-black ${planChipClass(
                          selectedFan.membership?.plan
                        )}`}
                      >
                        {selectedFan.membership?.plan || "FREE"}
                      </div>
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-bold text-zinc-400">
                        Upgrade To
                      </label>
                      <select
                        value={membershipPlan}
                        onChange={(e) => setMembershipPlan(e.target.value)}
                        className="w-full rounded-2xl border border-white/10 bg-[#111] px-4 py-4 outline-none focus:border-amber-500"
                      >
                        <option value="VIP">VIP</option>
                        <option value="ELITE">ELITE</option>
                      </select>
                    </div>
                  </div>

                  <button
                    onClick={handleMembershipUpgrade}
                    disabled={upgradeMembership.isPending}
                    className="mt-6 w-full rounded-2xl bg-amber-500 py-4 font-black text-black transition hover:bg-amber-400 disabled:opacity-60"
                  >
                    {upgradeMembership.isPending
                      ? "Updating Membership..."
                      : `Upgrade to ${membershipPlan}`}
                  </button>
                </div>

                {/* Actions */}
                <div className="mt-10 flex flex-wrap gap-4">
                  <button
                    onClick={() => {
                      setEmailSubject("");
                      setEmailBody("");
                      setShowEmailModal(true);
                    }}
                    className="rounded-2xl bg-blue-500 px-6 py-4 font-black text-white flex items-center gap-2 hover:bg-blue-400 transition-colors"
                  >
                    <Mail size={18} />
                    Send Email
                  </button>

                  {selectedFan.isSuspended ? (
                    <button
                      onClick={handleUnsuspend}
                      disabled={unsuspendMutation.isPending}
                      className="rounded-2xl bg-green-500 px-6 py-4 font-black text-black flex items-center gap-2 hover:bg-green-400 transition-colors disabled:opacity-60"
                    >
                      <ShieldOff size={18} />
                      {unsuspendMutation.isPending
                        ? "Unsuspending..."
                        : "Unsuspend User"}
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        setSuspendReason("");
                        setShowSuspendModal(true);
                      }}
                      className="rounded-2xl bg-red-500 px-6 py-4 font-black text-white flex items-center gap-2 hover:bg-red-400 transition-colors"
                    >
                      <Ban size={18} />
                      Suspend User
                    </button>
                  )}

                  <button
                    onClick={() => {
                      setDeleteConfirm("");
                      setShowDeleteModal(true);
                    }}
                    className="rounded-2xl bg-red-700 px-6 py-4 font-black text-white flex items-center gap-2 hover:bg-red-600 transition-colors"
                  >
                    <Trash2 size={18} />
                    Delete User
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Email Modal */}
        {showEmailModal && selectedFan && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-6">
            <div className="w-full max-w-xl rounded-3xl border border-white/10 bg-[#0b0b0b] p-8">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-blue-500/10 text-blue-400 p-3">
                  <Mail size={22} />
                </div>
                <h2 className="text-2xl font-black">Send Email</h2>
              </div>

              <p className="mt-4 text-zinc-500 text-sm break-all">
                To: <span className="text-white">{selectedFan.email}</span>
              </p>

              <input
                value={emailSubject}
                onChange={(e) => setEmailSubject(e.target.value)}
                placeholder="Subject"
                className="mt-5 w-full rounded-2xl border border-white/10 bg-black/30 p-4 outline-none focus:border-amber-500"
              />

              <textarea
                value={emailBody}
                onChange={(e) => setEmailBody(e.target.value)}
                rows={8}
                placeholder="Write your message..."
                className="mt-4 w-full rounded-2xl border border-white/10 bg-black/30 p-4 outline-none resize-none focus:border-amber-500"
              />

              <div className="flex justify-end gap-4 mt-6">
                <button
                  onClick={() => {
                    setShowEmailModal(false);
                    setEmailSubject("");
                    setEmailBody("");
                  }}
                  className="rounded-2xl border border-white/10 px-6 py-3 hover:border-white/30 transition-colors"
                >
                  Cancel
                </button>

                <button
                  onClick={handleSendEmail}
                  disabled={
                    emailMutation.isPending ||
                    !emailSubject.trim() ||
                    !emailBody.trim()
                  }
                  className="rounded-2xl bg-blue-500 px-6 py-3 font-black text-white flex items-center gap-2 disabled:opacity-40 hover:bg-blue-400 transition-colors"
                >
                  <Send size={16} />
                  {emailMutation.isPending ? "Sending..." : "Send Email"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Suspend Modal */}
        {showSuspendModal && selectedFan && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-6">
            <div className="w-full max-w-lg rounded-3xl border border-red-500/30 bg-[#0b0b0b] p-8">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-red-500/10 text-red-400 p-3">
                  <Ban size={22} />
                </div>
                <h2 className="text-2xl font-black">Suspend User</h2>
              </div>

              <p className="mt-5 text-zinc-400">
                Suspending{" "}
                <span className="text-white font-bold">
                  {selectedFan.name}
                </span>{" "}
                will block them from accessing their account. You can
                unsuspend them later.
              </p>

              <p className="mt-6 text-sm text-zinc-500">
                Reason (optional, shown to you internally):
              </p>

              <textarea
                value={suspendReason}
                onChange={(e) => setSuspendReason(e.target.value)}
                rows={4}
                placeholder="e.g. repeated ToS violations..."
                className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 p-4 outline-none resize-none focus:border-red-500"
              />

              <div className="flex justify-end gap-4 mt-6">
                <button
                  onClick={() => {
                    setShowSuspendModal(false);
                    setSuspendReason("");
                  }}
                  className="rounded-2xl border border-white/10 px-6 py-3 hover:border-white/30 transition-colors"
                >
                  Cancel
                </button>

                <button
                  onClick={handleSuspend}
                  disabled={suspendMutation.isPending}
                  className="rounded-2xl bg-red-500 px-6 py-3 font-black text-white disabled:opacity-40 hover:bg-red-400 transition-colors"
                >
                  {suspendMutation.isPending
                    ? "Suspending..."
                    : "Suspend User"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Delete Confirm Modal */}
        {showDeleteModal && selectedFan && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 backdrop-blur-sm p-6">
            <div className="w-full max-w-lg rounded-3xl border border-red-500/30 bg-[#0b0b0b] p-8 shadow-[0_0_40px_rgba(239,68,68,0.15)]">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-red-500/10 text-red-400 p-3">
                  <Trash2 size={22} />
                </div>
                <h2 className="text-2xl font-black">Delete User</h2>
              </div>

              <p className="mt-5 text-zinc-400">
                You're about to permanently delete{" "}
                <span className="text-white font-bold">
                  {selectedFan.name}
                </span>
                . This action cannot be undone and all their data will be
                removed from the platform.
              </p>

              <p className="mt-6 text-sm text-zinc-500">
                Type{" "}
                <span className="text-red-400 font-black">DELETE</span> to
                confirm.
              </p>

              <input
                value={deleteConfirm}
                onChange={(e) => setDeleteConfirm(e.target.value)}
                placeholder="Type DELETE"
                autoFocus
                className="mt-3 w-full rounded-2xl border border-white/10 bg-black/30 p-4 outline-none focus:border-red-500 uppercase tracking-widest"
              />

              <div className="flex justify-end gap-4 mt-8">
                <button
                  onClick={() => {
                    setShowDeleteModal(false);
                    setDeleteConfirm("");
                  }}
                  className="rounded-2xl border border-white/10 px-6 py-3 hover:border-white/30 transition-colors"
                >
                  Cancel
                </button>

                <button
                  onClick={handleDelete}
                  disabled={
                    deleteConfirm !== "DELETE" || deleteMutation.isPending
                  }
                  className="rounded-2xl bg-red-500 px-6 py-3 font-black text-white disabled:opacity-40 disabled:cursor-not-allowed hover:bg-red-400 transition-colors"
                >
                  {deleteMutation.isPending ? "Deleting..." : "Delete User"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

const COLOR_MAP = {
  blue: "bg-blue-500/10 text-blue-400",
  green: "bg-green-500/10 text-green-400",
  amber: "bg-amber-500/10 text-amber-400",
  red: "bg-red-500/10 text-red-400",
  purple: "bg-purple-500/10 text-purple-400",
};

function StatCard({ icon: Icon, title, value, color }) {
  return (
    <motion.div
      whileHover={HOVER}
      transition={SPRING}
      className="group rounded-[28px] border border-white/5 bg-[#090909] p-6 cursor-default"
    >
      <div className="flex items-center justify-between">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-2xl ${COLOR_MAP[color]}`}
        >
          <Icon size={22} />
        </div>
        <span className="text-4xl font-black">{value}</span>
      </div>
      <p className="mt-6 uppercase tracking-[.25em] text-xs font-black text-zinc-500 group-hover:text-amber-400 transition-colors">
        {title}
      </p>
    </motion.div>
  );
}

function Info({ title, value }) {
  return (
    <div className="rounded-2xl bg-black/30 p-5">
      <p className="text-xs uppercase tracking-[.25em] text-zinc-500">
        {title}
      </p>
      <h3 className="mt-3 break-words font-bold text-white">
        {value || "-"}
      </h3>
    </div>
  );
}

function planChipClass(plan) {
  if (plan === "ELITE") return "bg-red-500/10 text-red-400";
  if (plan === "VIP") return "bg-yellow-500/10 text-yellow-400";
  return "bg-zinc-500/10 text-zinc-300";
}

function PlanBadge({ plan }) {
  const label = plan || "FREE";
  return (
    <span
      className={`rounded-full px-3 py-2 text-xs font-black ${planChipClass(
        plan
      )}`}
    >
      {label}
    </span>
  );
}

function StatusBadge({ fan }) {
  if (fan.isSuspended) {
    return (
      <span className="rounded-full bg-red-500/10 text-red-400 px-3 py-2 text-xs font-black">
        suspended
      </span>
    );
  }
  const active = fan.membership?.status === "active";
  return (
    <span
      className={`rounded-full px-3 py-2 text-xs font-black ${
        active
          ? "bg-green-500/10 text-green-400"
          : "bg-zinc-500/10 text-zinc-400"
      }`}
    >
      {fan.membership?.status || "-"}
    </span>
  );
}
