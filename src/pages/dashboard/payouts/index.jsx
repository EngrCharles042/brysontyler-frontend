import {
  Wallet,
  DollarSign,
  ArrowUpRight,
  Clock3,
  CheckCircle2,
  XCircle,
  Receipt,
  Loader2,
  Ban,
} from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import {
  useEarningsSummary,
  useMyPayouts,
  useCancelPayout,
} from "@/hooks/usePayout";
import WithdrawalModal from "@/components/modals/WithdrawalModal";

const METHOD_LABELS = {
  bank_transfer: "Bank Transfer",
  paypal: "PayPal",
  crypto: "Crypto",
  other: "Other",
};

const STATUS_STYLES = {
  pending: { label: "Pending", color: "text-yellow-400", bg: "bg-yellow-500/10", Icon: Clock3 },
  approved: { label: "Approved", color: "text-sky-400", bg: "bg-sky-500/10", Icon: CheckCircle2 },
  processing: { label: "Processing", color: "text-indigo-400", bg: "bg-indigo-500/10", Icon: Loader2 },
  paid: { label: "Paid", color: "text-green-400", bg: "bg-green-500/10", Icon: CheckCircle2 },
  declined: { label: "Declined", color: "text-red-400", bg: "bg-red-500/10", Icon: XCircle },
  cancelled: { label: "Cancelled", color: "text-zinc-400", bg: "bg-zinc-500/10", Icon: Ban },
};

const money = (n) => `$${Number(n || 0).toFixed(2)}`;

export default function CreatorPayoutsPage() {
  const [modalOpen, setModalOpen] = useState(false);

  const { data: summaryData, isLoading: summaryLoading } = useEarningsSummary();
  const { data: payoutsData, isLoading: payoutsLoading } = useMyPayouts();
  const cancelMutation = useCancelPayout();

  const summary = summaryData?.summary || {};
  const payouts = payoutsData?.payouts || [];

  const availableBalance = summary.availableBalance || 0;
  const pendingPayout = summary.pendingPayout || 0;
  const lifetimeEarnings = summary.lifetimeEarnings || 0;
  const paidOut = summary.paidOut || 0;
  const minWithdrawal = summary.minWithdrawal || 20;

  const openWithdraw = () => {
    if (availableBalance < minWithdrawal) {
      toast.info(`You need at least $${minWithdrawal} to withdraw.`);
      return;
    }
    setModalOpen(true);
  };

  const handleCancel = async (id) => {
    if (!window.confirm("Cancel this withdrawal request?")) return;
    try {
      await cancelMutation.mutateAsync(id);
      toast.success("Request cancelled.");
    } catch (err) {
      toast.error(
        err?.response?.data?.error || "Couldn't cancel this request."
      );
    }
  };

  if (summaryLoading || payoutsLoading) {
    return (
      <div className="flex h-[70vh] items-center justify-center text-zinc-500">
        Loading payouts…
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[.3em] text-yellow-400">
            Earnings
          </p>
          <h1 className="mt-3 text-3xl font-black sm:text-4xl lg:text-5xl">
            Payouts
          </h1>
          <p className="mt-3 text-zinc-500">
            Withdraw your available balance and track payout requests.
          </p>
        </div>

        <button
          onClick={openWithdraw}
          className="w-full sm:w-auto sm:self-end justify-center flex items-center gap-2 rounded-2xl bg-yellow-500 px-6 py-4 font-black text-black transition hover:bg-yellow-400"
        >
          <Wallet size={18} />
          Withdraw Funds
        </button>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <Card
          title="Available"
          value={money(availableBalance)}
          icon={<Wallet size={22} />}
          color="text-green-400"
          bg="bg-green-500/10"
        />
        <Card
          title="Pending Payout"
          value={money(pendingPayout)}
          icon={<Clock3 size={22} />}
          color="text-yellow-400"
          bg="bg-yellow-500/10"
        />
        <Card
          title="Lifetime Earnings"
          value={money(lifetimeEarnings)}
          icon={<DollarSign size={22} />}
          color="text-sky-400"
          bg="bg-sky-500/10"
        />
        <Card
          title="Withdrawn"
          value={money(paidOut)}
          icon={<ArrowUpRight size={22} />}
          color="text-purple-400"
          bg="bg-purple-500/10"
        />
      </div>

      <div className="rounded-[34px] border border-yellow-500/20 bg-gradient-to-br from-yellow-500/10 to-black p-8">
        <div className="flex flex-col justify-between gap-10 lg:flex-row">
          <div>
            <p className="text-xs font-black uppercase tracking-[.3em] text-yellow-400">
              Available Balance
            </p>
            <h2 className="mt-5 text-5xl font-black sm:text-6xl">
              {money(availableBalance)}
            </h2>
            <p className="mt-4 text-sm text-zinc-500">
              Minimum withdrawal: ${minWithdrawal}. Requests are reviewed
              manually and usually processed in 1–3 business days.
            </p>
          </div>
          <div className="flex items-end">
            <button
              onClick={openWithdraw}
              className="rounded-2xl bg-yellow-500 px-8 py-5 font-black text-black transition hover:bg-yellow-400"
            >
              Request Withdrawal
            </button>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl border border-white/5 bg-zinc-900">
        <div className="flex items-center justify-between gap-3 border-b border-white/5 px-5 py-5 sm:px-8 sm:py-6">
          <div className="flex min-w-0 items-center gap-3">
            <Receipt className="shrink-0 text-yellow-400" />
            <h2 className="truncate text-xl font-black sm:text-2xl">
              Withdrawal history
            </h2>
          </div>
          <p className="text-xs text-zinc-500">
            {payouts.length} request{payouts.length === 1 ? "" : "s"}
          </p>
        </div>

        {payouts.length === 0 ? (
          <div className="p-20 text-center text-zinc-500">
            You haven't requested a withdrawal yet.
          </div>
        ) : (
          payouts.map((p) => {
            const style = STATUS_STYLES[p.status] || STATUS_STYLES.pending;
            const { Icon } = style;
            return (
              <div
                key={p._id}
                className="flex flex-wrap items-center justify-between gap-4 border-b border-white/5 px-5 py-5 last:border-none hover:bg-white/[0.02] sm:px-8 sm:py-6"
              >
                <div className="flex min-w-0 items-center gap-4 sm:gap-5">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${style.bg} ${style.color}`}
                  >
                    <Icon
                      size={22}
                      className={p.status === "processing" ? "animate-spin" : ""}
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate font-bold">
                      {METHOD_LABELS[p.method] || p.method}
                    </h3>
                    <p className="text-xs text-zinc-500">
                      {new Date(p.createdAt).toLocaleString()}
                    </p>
                    {p.rejectionReason && (
                      <p className="mt-1 text-xs text-red-400">
                        {p.rejectionReason}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <h3 className="text-lg font-black">{money(p.amount)}</h3>
                    <p className={`text-xs font-bold capitalize ${style.color}`}>
                      {style.label}
                    </p>
                  </div>
                  {p.status === "pending" && (
                    <button
                      onClick={() => handleCancel(p._id)}
                      disabled={cancelMutation.isPending}
                      className="rounded-xl border border-white/10 px-3 py-2 text-xs font-bold text-zinc-400 transition hover:border-red-500/40 hover:text-red-400 disabled:opacity-50"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      <WithdrawalModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        availableBalance={availableBalance}
        minWithdrawal={minWithdrawal}
      />
    </div>
  );
}

function Card({ title, value, icon, color, bg }) {
  return (
    <motion.div
      whileHover={{
        borderColor: "rgb(234,179,8)",
        boxShadow: "0 24px 60px -20px rgba(234,179,8,0.35)",
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group rounded-3xl border border-white/5 bg-zinc-900 p-7"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold uppercase tracking-widest text-zinc-500 transition-colors group-hover:text-yellow-400">
            {title}
          </p>
          <h2 className="mt-4 break-words text-2xl font-black text-white xl:text-3xl">
            {value}
          </h2>
        </div>
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${bg} ${color}`}
        >
          {icon}
        </div>
      </div>
    </motion.div>
  );
}
