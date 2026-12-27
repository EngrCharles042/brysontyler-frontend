import { useMemo, useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Wallet,
  CheckCircle2,
  XCircle,
  Clock3,
  Search,
  DollarSign,
  Filter,
  User,
} from "lucide-react";
import {
  useAdminPayouts,
  useAdminPayoutStats,
  useApproveAdminPayout,
  useDeclineAdminPayout,
  useCompleteAdminPayout,
} from "@/hooks/useAdmin";

const HOVER = {
  scale: 1.02,
  boxShadow: "0 0 24px rgba(245, 158, 11, 0.15)",
  borderColor: "rgba(245, 158, 11, 0.4)",
};

const SPRING = { type: "spring", stiffness: 260, damping: 22 };

const STATUS_FILTERS = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "processing", label: "Processing" },
  { value: "paid", label: "Paid" },
  { value: "declined", label: "Declined" },
  { value: "cancelled", label: "Cancelled" },
];

const METHOD_LABELS = {
  bank_transfer: "Bank Transfer",
  paypal: "PayPal",
  crypto: "Crypto",
  other: "Other",
};

const formatMethod = (m) => METHOD_LABELS[m] || m || "-";

const formatMoney = (n, currency = "USD") =>
  `${currency === "USD" ? "$" : ""}${Number(n || 0).toLocaleString()}`;

export default function AdminPayoutsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const [selectedPayout, setSelectedPayout] = useState(null);
  const [declineTarget, setDeclineTarget] = useState(null);
  const [declineReason, setDeclineReason] = useState("");
  const [payTarget, setPayTarget] = useState(null);
  const [payTxId, setPayTxId] = useState("");

  const { data, isLoading } = useAdminPayouts();
  const { data: statsData } = useAdminPayoutStats();

  const approveMutation = useApproveAdminPayout();
  const declineMutation = useDeclineAdminPayout();
  const completeMutation = useCompleteAdminPayout();

  const payouts = data?.payouts || [];
  const stats = statsData?.stats || {};

  useEffect(() => {
    if (!showFilterMenu) return;
    const close = () => setShowFilterMenu(false);
    window.addEventListener("click", close);
    return () => window.removeEventListener("click", close);
  }, [showFilterMenu]);

  const filtered = useMemo(() => {
    const term = search.toLowerCase();
    return payouts.filter((p) => {
      const name = p.creatorId?.name?.toLowerCase() || "";
      const email = p.creatorId?.email?.toLowerCase() || "";

      if (term && !name.includes(term) && !email.includes(term)) return false;

      if (statusFilter !== "all" && p.status !== statusFilter) return false;

      return true;
    });
  }, [payouts, search, statusFilter]);

  const pending = stats.pending ?? 0;
  const approved = stats.approved ?? 0;
  const totalRequests = stats.totalRequests ?? payouts.length;
  const totalAmount = stats.totalRequested ?? 0;

  const handleApprove = (payout) => {
    approveMutation.mutate(payout._id, {
      onSuccess: () => {
        if (selectedPayout?._id === payout._id) {
          setSelectedPayout(null);
        }
      },
    });
  };

  const handleOpenDecline = (payout) => {
    setDeclineReason("");
    setDeclineTarget(payout);
  };

  const handleConfirmDecline = () => {
    if (!declineTarget?._id) return;
    declineMutation.mutate(
      { id: declineTarget._id, reason: declineReason },
      {
        onSuccess: () => {
          setDeclineTarget(null);
          setDeclineReason("");
          if (selectedPayout?._id === declineTarget._id) {
            setSelectedPayout(null);
          }
        },
      }
    );
  };

  const handleOpenPay = (payout) => {
    setPayTxId("");
    setPayTarget(payout);
  };

  const handleConfirmPay = () => {
    if (!payTarget?._id) return;
    completeMutation.mutate(
      { id: payTarget._id, transactionId: payTxId.trim() },
      {
        onSuccess: () => {
          setPayTarget(null);
          setPayTxId("");
          if (selectedPayout?._id === payTarget._id) {
            setSelectedPayout(null);
          }
        },
      }
    );
  };

  if (isLoading) {
    return (
      <div className="py-40 text-center text-zinc-500">
        Loading payouts...
      </div>
    );
  }

  return (
    <>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-end justify-between">
          <div>
            <p className="uppercase tracking-[.35em] text-xs font-black text-amber-500">
              Finance
            </p>
            <h1 className="mt-3 text-3xl sm:text-4xl font-black">
              Payout Requests
            </h1>
            <p className="mt-3 text-zinc-500">
              Review, approve and process creator earnings payouts and fan
              wallet withdrawals.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6">
          <StatCard
            title="Pending"
            value={pending}
            icon={Clock3}
            color="text-yellow-400"
            bg="bg-yellow-500/10"
          />
          <StatCard
            title="Approved"
            value={approved}
            icon={CheckCircle2}
            color="text-green-400"
            bg="bg-green-500/10"
          />
          <StatCard
            title="Total Requests"
            value={totalRequests}
            icon={Wallet}
            color="text-blue-400"
            bg="bg-blue-500/10"
          />
          <StatCard
            title="Requested"
            value={`$${Number(totalAmount).toLocaleString()}`}
            icon={DollarSign}
            color="text-amber-400"
            bg="bg-amber-500/10"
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
              placeholder="Search creator by name or email..."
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
              {statusFilter !== "all" && (
                <span className="rounded-full bg-amber-500 text-black text-[10px] font-black px-2 py-0.5">
                  {STATUS_FILTERS.find((s) => s.value === statusFilter)?.label}
                </span>
              )}
            </button>

            {showFilterMenu && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="absolute right-0 z-40 mt-2 w-56 rounded-2xl border border-white/10 bg-[#0b0b0b] p-2 shadow-xl"
              >
                <p className="px-3 pt-2 pb-1 text-[10px] uppercase tracking-widest text-zinc-500 font-bold">
                  Status
                </p>
                {STATUS_FILTERS.map((f) => (
                  <button
                    key={f.value}
                    onClick={() => {
                      setStatusFilter(f.value);
                      setShowFilterMenu(false);
                    }}
                    className={`w-full text-left rounded-xl px-3 py-2 text-sm transition-colors ${
                      statusFilter === f.value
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
        <div className="overflow-x-auto rounded-[30px] border border-white/5 bg-[#090909]">
          <table className="w-full min-w-[800px]">
            <thead className="border-b border-white/5 bg-black/30">
              <tr className="text-left text-sm text-zinc-400">
                <th className="px-8 py-5">Creator</th>
                <th>Amount</th>
                <th>Method</th>
                <th>Status</th>
                <th>Date</th>
                <th>Time</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((payout) => (
                <tr
                  key={payout._id}
                  onClick={() => setSelectedPayout(payout)}
                  className="border-b border-white/5 hover:bg-white/5 cursor-pointer transition-colors"
                >
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <img
                        src={
                          payout.creatorId?.profileImage ||
                          `https://ui-avatars.com/api/?name=${encodeURIComponent(
                            payout.creatorId?.name || "?"
                          )}`
                        }
                        alt=""
                        className="h-10 w-10 rounded-full object-cover"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-bold">
                            {payout.creatorId?.name || "-"}
                          </p>
                          <KindBadge kind={payout.kind} />
                        </div>
                        <p className="text-xs text-zinc-500">
                          {payout.creatorId?.email || ""}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="font-bold text-green-400">
                    {formatMoney(payout.amount, payout.currency)}
                  </td>

                  <td>{formatMethod(payout.method)}</td>

                  <td>
                    <StatusBadge status={payout.status} />
                  </td>

                  <td className="text-zinc-500">
                    {payout.requestedAt
                      ? new Date(payout.requestedAt).toLocaleDateString()
                      : "-"}
                  </td>

                  <td className="text-zinc-500">
                    {payout.requestedAt
                      ? new Date(payout.requestedAt).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })
                      : "-"}
                  </td>
                </tr>
              ))}

              {!filtered.length && (
                <tr>
                  <td
                    colSpan={6}
                    className="py-16 text-center text-zinc-500"
                  >
                    No payout requests found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payout Details Modal */}
      {selectedPayout && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-6">
          <div className="w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-[32px] border border-white/10 bg-[#0b0b0b]">
            <div className="p-8 border-b border-white/5 flex items-start justify-between gap-4">
              <div>
                <p className="uppercase tracking-[.3em] text-xs font-black text-amber-500">
                  Payout Request
                </p>
                <h2 className="text-3xl font-black mt-3">
                  {formatMoney(
                    selectedPayout.amount,
                    selectedPayout.currency
                  )}
                </h2>
                <div className="mt-3">
                  <StatusBadge status={selectedPayout.status} />
                </div>
              </div>
              <button
                onClick={() => setSelectedPayout(null)}
                className="rounded-xl border border-white/10 p-3 hover:border-red-500 transition-colors"
              >
                <XCircle size={24} />
              </button>
            </div>

            <div className="p-8 space-y-6">
              {/* Creator */}
              <div className="rounded-3xl bg-black/30 p-6 flex items-center gap-4">
                <img
                  src={
                    selectedPayout.creatorId?.profileImage ||
                    `https://ui-avatars.com/api/?name=${encodeURIComponent(
                      selectedPayout.creatorId?.name || "?"
                    )}`
                  }
                  alt=""
                  className="h-14 w-14 rounded-full object-cover"
                />
                <div>
                  <p className="font-black text-lg flex items-center gap-2 flex-wrap">
                    <User size={16} className="text-zinc-500" />
                    {selectedPayout.creatorId?.name || "-"}
                    <KindBadge kind={selectedPayout.kind} />
                  </p>
                  <p className="text-sm text-zinc-500 mt-1">
                    {selectedPayout.creatorId?.email || "-"}
                  </p>
                </div>
              </div>

              {/* Info grid */}
              <div className="grid md:grid-cols-2 gap-5">
                <Info
                  title="Method"
                  value={formatMethod(selectedPayout.method)}
                />
                <Info title="Currency" value={selectedPayout.currency} />
                <Info
                  title="Requested"
                  value={
                    selectedPayout.requestedAt
                      ? new Date(
                          selectedPayout.requestedAt
                        ).toLocaleString()
                      : "-"
                  }
                />
                <Info
                  title="Processed"
                  value={
                    selectedPayout.processedAt
                      ? new Date(
                          selectedPayout.processedAt
                        ).toLocaleString()
                      : "-"
                  }
                />
                <Info
                  title="Transaction ID"
                  value={selectedPayout.transactionId || "-"}
                />
                <Info
                  title="Processed By"
                  value={selectedPayout.processedBy?.name || "-"}
                />
              </div>

              {/* Account details */}
              {selectedPayout.accountDetails &&
                Object.keys(selectedPayout.accountDetails).length > 0 && (
                  <div>
                    <h3 className="font-bold mb-4">Account Details</h3>
                    <div className="rounded-2xl bg-black/30 p-6 space-y-3">
                      {Object.entries(selectedPayout.accountDetails).map(
                        ([k, v]) => (
                          <div
                            key={k}
                            className="flex justify-between gap-4 text-sm"
                          >
                            <span className="text-zinc-500 capitalize">
                              {k.replace(/([A-Z])/g, " $1").trim()}
                            </span>
                            <span className="text-white font-bold text-right break-all">
                              {String(v)}
                            </span>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                )}

              {/* Admin note / rejection reason */}
              {selectedPayout.rejectionReason && (
                <div className="rounded-3xl border border-red-500/30 bg-red-500/5 p-5">
                  <p className="text-xs uppercase tracking-[.25em] text-red-400 font-black">
                    Decline Reason
                  </p>
                  <p className="mt-2 text-zinc-300 leading-7">
                    {selectedPayout.rejectionReason}
                  </p>
                </div>
              )}

              {selectedPayout.adminNote && (
                <div className="rounded-3xl bg-black/30 p-5">
                  <p className="text-xs uppercase tracking-[.25em] text-zinc-500 font-black">
                    Admin Note
                  </p>
                  <p className="mt-2 text-zinc-300 leading-7">
                    {selectedPayout.adminNote}
                  </p>
                </div>
              )}

              {/* Actions */}
              {selectedPayout.status === "pending" && (
                <div className="flex flex-wrap gap-4 pt-2">
                  <button
                    disabled={approveMutation.isPending}
                    onClick={() => handleApprove(selectedPayout)}
                    className="rounded-2xl bg-green-500 px-6 py-4 text-black font-black flex items-center gap-2 hover:bg-green-400 disabled:opacity-50 transition-colors"
                  >
                    <CheckCircle2 size={18} />
                    {approveMutation.isPending ? "Approving..." : "Approve"}
                  </button>

                  <button
                    onClick={() => handleOpenDecline(selectedPayout)}
                    className="rounded-2xl bg-red-500 px-6 py-4 text-white font-black flex items-center gap-2 hover:bg-red-400 transition-colors"
                  >
                    <XCircle size={18} />
                    Decline
                  </button>
                </div>
              )}

              {["approved", "processing"].includes(selectedPayout.status) && (
                <div className="flex flex-wrap gap-4 pt-2">
                  <button
                    onClick={() => handleOpenPay(selectedPayout)}
                    className="rounded-2xl bg-emerald-500 px-6 py-4 text-black font-black flex items-center gap-2 hover:bg-emerald-400 transition-colors"
                  >
                    <CheckCircle2 size={18} />
                    Mark as Paid
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Decline Modal */}
      {declineTarget && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-6">
          <div className="w-full max-w-lg rounded-3xl border border-red-500/30 bg-[#0b0b0b] p-8">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-red-500/10 text-red-400 p-3">
                <XCircle size={22} />
              </div>
              <h2 className="text-2xl font-black">Decline Payout</h2>
            </div>

            <p className="mt-5 text-zinc-400">
              Declining this payout of{" "}
              <span className="text-white font-bold">
                {formatMoney(declineTarget.amount, declineTarget.currency)}
              </span>{" "}
              from{" "}
              <span className="text-white font-bold">
                {declineTarget.creatorId?.name}
              </span>
              . The creator will be notified with the reason below.
            </p>

            <textarea
              value={declineReason}
              onChange={(e) => setDeclineReason(e.target.value)}
              rows={5}
              placeholder="Enter reason for decline..."
              className="mt-6 w-full rounded-2xl border border-white/10 bg-black/30 p-4 outline-none resize-none focus:border-red-500"
            />

            <div className="flex justify-end gap-4 mt-6">
              <button
                onClick={() => {
                  setDeclineTarget(null);
                  setDeclineReason("");
                }}
                className="rounded-2xl border border-white/10 px-6 py-3 hover:border-white/30 transition-colors"
              >
                Cancel
              </button>

              <button
                onClick={handleConfirmDecline}
                disabled={
                  declineMutation.isPending || !declineReason.trim()
                }
                className="rounded-2xl bg-red-500 px-6 py-3 font-black text-white disabled:opacity-40 hover:bg-red-400 transition-colors"
              >
                {declineMutation.isPending
                  ? "Declining..."
                  : "Decline Payout"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mark-as-Paid Modal */}
      {payTarget && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-6">
          <div className="w-full max-w-lg rounded-3xl border border-emerald-500/30 bg-[#0b0b0b] p-8">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-emerald-500/10 text-emerald-400 p-3">
                <CheckCircle2 size={22} />
              </div>
              <h2 className="text-2xl font-black">Mark as Paid</h2>
            </div>

            <p className="mt-5 text-zinc-400">
              Marking this payout of{" "}
              <span className="text-white font-bold">
                {formatMoney(payTarget.amount, payTarget.currency)}
              </span>{" "}
              to{" "}
              <span className="text-white font-bold">
                {payTarget.creatorId?.name}
              </span>{" "}
              as paid. Do this once the transfer has been sent from your bank
              or payment provider.
            </p>

            <p className="mt-6 text-sm text-zinc-500">
              Transaction ID (optional)
            </p>

            <input
              value={payTxId}
              onChange={(e) => setPayTxId(e.target.value)}
              placeholder="e.g. BT-39218821"
              className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 p-4 outline-none focus:border-emerald-500"
            />

            <div className="flex justify-end gap-4 mt-6">
              <button
                onClick={() => {
                  setPayTarget(null);
                  setPayTxId("");
                }}
                className="rounded-2xl border border-white/10 px-6 py-3 hover:border-white/30 transition-colors"
              >
                Cancel
              </button>

              <button
                onClick={handleConfirmPay}
                disabled={completeMutation.isPending}
                className="rounded-2xl bg-emerald-500 px-6 py-3 font-black text-black disabled:opacity-40 hover:bg-emerald-400 transition-colors"
              >
                {completeMutation.isPending
                  ? "Marking..."
                  : "Mark as Paid"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function StatCard({ title, value, icon: Icon, color, bg }) {
  return (
    <motion.div
      whileHover={HOVER}
      transition={SPRING}
      className="group rounded-[28px] border border-white/5 bg-[#090909] p-6 cursor-default"
    >
      <div className="flex items-center justify-between">
        <div
          className={`h-12 w-12 rounded-2xl flex items-center justify-center ${bg}`}
        >
          <Icon size={22} className={color} />
        </div>
        <h2 className="text-3xl font-black">{value}</h2>
      </div>
      <p className="mt-6 text-xs uppercase tracking-[.25em] text-zinc-500 font-black group-hover:text-amber-400 transition-colors">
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
      <h3 className="mt-3 font-bold break-words">{value || "-"}</h3>
    </div>
  );
}

function StatusBadge({ status }) {
  if (!status) return null;
  const styles = {
    pending: "bg-yellow-500/10 text-yellow-400",
    approved: "bg-green-500/10 text-green-400",
    processing: "bg-sky-500/10 text-sky-400",
    paid: "bg-emerald-500/10 text-emerald-400",
    declined: "bg-red-500/10 text-red-400",
    cancelled: "bg-zinc-500/10 text-zinc-400",
  };
  return (
    <span
      className={`rounded-full px-3 py-2 text-xs font-black uppercase ${
        styles[status] || "bg-zinc-500/10 text-zinc-400"
      }`}
    >
      {status}
    </span>
  );
}

function KindBadge({ kind }) {
  const resolved = kind === "fan_wallet" ? "fan_wallet" : "creator_earnings";
  const label = resolved === "fan_wallet" ? "Fan wallet" : "Creator";
  const style =
    resolved === "fan_wallet"
      ? "bg-purple-500/10 text-purple-300 border-purple-500/30"
      : "bg-amber-500/10 text-amber-300 border-amber-500/30";
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wider ${style}`}
    >
      {label}
    </span>
  );
}
