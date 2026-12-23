import {
  Wallet,
  DollarSign,
  Clock3,
  ArrowUpRight,
  ArrowDownRight,
  CreditCard,
  Landmark,
  Receipt,
  Download,
  TrendingUp,
} from "lucide-react";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useCreatorPayments } from "@/hooks/useCreator";
import { useEarningsSummary } from "@/hooks/usePayout";
import WithdrawalModal from "@/components/modals/WithdrawalModal";

export default function CreatorWalletPage() {
  const navigate = useNavigate();
  const { data, isLoading } = useCreatorPayments();
  const { data: summaryData } = useEarningsSummary();
  const [withdrawOpen, setWithdrawOpen] = useState(false);

  const transactions = data?.payments || [];
  const summary = summaryData?.summary || {};
  const minWithdrawal = summary.minWithdrawal || 20;

  const handleWithdraw = () => {
    const bal = summary.availableBalance || 0;
    if (bal < minWithdrawal) {
      toast.info(`You need at least $${minWithdrawal} to withdraw.`);
      return;
    }
    setWithdrawOpen(true);
  };

  const handleBankAccount = () => {
    navigate("/dashboard/payouts");
  };

  const handleExportReport = () => {
    if (!transactions.length) {
      toast.info("No transactions to export yet.");
      return;
    }

    const header = ["Date", "Amount", "Status", "Reference"];
    const rows = transactions.map((t) => [
      new Date(t.createdAt).toISOString(),
      t.amount,
      t.paymentStatus,
      t._id,
    ]);

    const csv = [header, ...rows]
      .map((row) =>
        row
          .map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `earnings-${new Date().toISOString().split("T")[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const availableBalance =
    summary.availableBalance != null
      ? summary.availableBalance
      : transactions
          .filter((t) => t.paymentStatus === "finished")
          .reduce((sum, t) => sum + Number(t.amount), 0);

  const pendingBalance = useMemo(() => {
    return transactions
      .filter((t) => t.paymentStatus === "pending")
      .reduce((sum, t) => sum + Number(t.amount), 0);
  }, [transactions]);

  const totalEarnings = useMemo(() => {
    return transactions.reduce(
      (sum, t) => sum + Number(t.amount),
      0
    );
  }, [transactions]);

  if (isLoading) {
    return (
      <div className="h-[70vh] flex items-center justify-center text-zinc-500">
        Loading wallet...
      </div>
    );
  }

  return (
    <div className="space-y-10">

      {/* HEADER */}

      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-6">

        <div>

          <p className="uppercase tracking-[.3em] text-xs text-yellow-400 font-black">
            Creator Wallet
          </p>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black mt-3">
            Earnings Wallet
          </h1>

          <p className="text-zinc-500 mt-3">
            Track your earnings, withdrawals and payouts.
          </p>

        </div>

        <button
          onClick={handleWithdraw}
          className="px-7 py-4 rounded-2xl bg-yellow-500 hover:bg-yellow-400 text-black font-black flex items-center gap-2 transition"
        >

          <ArrowUpRight size={18} />

          Withdraw Funds

        </button>

      </div>

      {/* STATS */}

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">

        <Card
          title="Available"
          value={`$${availableBalance.toFixed(2)}`}
          icon={<Wallet size={22} />}
          color="text-green-400"
          bg="bg-green-500/10"
        />

        <Card
          title="Pending"
          value={`$${pendingBalance.toFixed(2)}`}
          icon={<Clock3 size={22} />}
          color="text-yellow-400"
          bg="bg-yellow-500/10"
        />

        <Card
          title="Lifetime Earnings"
          value={`$${totalEarnings.toFixed(2)}`}
          icon={<DollarSign size={22} />}
          color="text-sky-400"
          bg="bg-sky-500/10"
        />

        <Card
          title="Transactions"
          value={transactions.length}
          icon={<Receipt size={22} />}
          color="text-purple-400"
          bg="bg-purple-500/10"
        />

      </div>

      {/* BALANCE */}

      <div className="rounded-[36px] overflow-hidden bg-gradient-to-br from-yellow-500/10 via-black to-black border border-yellow-500/20 p-5 sm:p-8 lg:p-10">

        <div className="flex flex-col lg:flex-row justify-between gap-10">

          <div>

            <p className="uppercase tracking-[.3em] text-xs text-yellow-400 font-black">

              Available Balance

            </p>

            <h2 className="text-6xl font-black mt-5">

              ${availableBalance.toFixed(2)}

            </h2>

            <p className="text-zinc-500 mt-5 max-w-lg">

              Your available earnings can be withdrawn to your preferred
              payout account at any time.

            </p>

          </div>

          <div className="flex flex-col justify-end gap-4">

            <button
              onClick={handleWithdraw}
              className="px-8 py-4 rounded-2xl bg-yellow-500 hover:bg-yellow-400 text-black font-black"
            >

              Withdraw Now

            </button>

            <button
              onClick={() => navigate("/dashboard/payouts")}
              className="px-8 py-4 rounded-2xl border border-white/10 hover:border-yellow-500 transition font-bold"
            >

              View Payout History

            </button>

          </div>

        </div>

      </div>

      {/* QUICK ACTIONS */}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">

        <QuickButton
          icon={<ArrowUpRight />}
          title="Withdraw"
          onClick={handleWithdraw}
        />

        <QuickButton
          icon={<CreditCard />}
          title="Payout Method"
          onClick={() => navigate("/dashboard/payouts")}
        />

        <QuickButton
          icon={<Download />}
          title="Export Report"
          onClick={handleExportReport}
        />

        <QuickButton
          icon={<Landmark />}
          title="Bank Account"
          onClick={handleBankAccount}
        />

      </div>

      {/* RECENT TRANSACTIONS */}

      <div className="rounded-3xl bg-zinc-900 border border-white/5 overflow-hidden">

        <div className="flex justify-between items-center gap-3 px-5 sm:px-8 py-5 sm:py-6 border-b border-white/5">

          <div className="flex items-center gap-3 min-w-0">

            <TrendingUp className="text-yellow-400 shrink-0" />

            <h2 className="text-xl sm:text-2xl font-black truncate">

              Recent Earnings

            </h2>

          </div>

          <button className="text-zinc-500 hover:text-white">

            View All

          </button>

        </div>

        {transactions.length === 0 ? (

          <div className="py-24 text-center text-zinc-500">

            No earnings yet.

          </div>

        ) : (

          transactions.map((payment) => (

            <div
              key={payment._id}
              className="flex justify-between items-center gap-3 px-5 sm:px-8 py-5 sm:py-6 border-b border-white/5 last:border-none hover:bg-white/[0.02] transition"
            >

              <div className="flex items-center gap-4 sm:gap-5 min-w-0">

                <div className="w-12 h-12 rounded-2xl bg-black flex items-center justify-center shrink-0">

                  {payment.paymentStatus === "finished" ? (

                    <ArrowDownRight
                      className="text-green-400"
                    />

                  ) : (

                    <Clock3
                      className="text-yellow-400"
                    />

                  )}

                </div>

                <div>

                  <h3 className="font-bold">

                    Subscription Revenue

                  </h3>

                  <p className="text-zinc-500 text-sm">

                    {new Date(
                      payment.createdAt
                    ).toLocaleString()}

                  </p>

                </div>

              </div>

              <div className="text-right">

                <h3 className="font-black text-lg">

                  +${payment.amount}

                </h3>

                <p
                  className={`capitalize text-sm ${
                    payment.paymentStatus === "finished"
                      ? "text-green-400"
                      : "text-yellow-400"
                  }`}
                >
                  {payment.paymentStatus}
                </p>

              </div>

            </div>

          ))

        )}

      </div>

      <WithdrawalModal
        open={withdrawOpen}
        onClose={() => setWithdrawOpen(false)}
        availableBalance={availableBalance}
        minWithdrawal={minWithdrawal}
      />

    </div>
  );
}

function Card({
  title,
  value,
  icon,
  color,
  bg,
}) {
  return (
    <motion.div
      whileHover={{
        borderColor: "rgb(234,179,8)",
        boxShadow: "0 24px 60px -20px rgba(234,179,8,0.35)",
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group rounded-3xl bg-zinc-900 border border-white/5 p-7"
    >

      <div className="flex justify-between items-start gap-3">

        <div className="min-w-0">

          <p className="text-xs uppercase tracking-widest text-zinc-500 font-bold transition-colors group-hover:text-yellow-400">
            {title}
          </p>

          <h2 className="text-4xl font-black mt-4 text-white">
            {value}
          </h2>

        </div>

        <div className={`shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center ${bg} ${color}`}>
          {icon}
        </div>

      </div>

    </motion.div>
  );
}

function QuickButton({
  icon,
  title,
  onClick,
}) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{
        y: -4,
        borderColor: "rgb(234,179,8)",
        boxShadow: "0 24px 60px -20px rgba(234,179,8,0.35)",
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="rounded-2xl bg-zinc-900 border border-white/5 py-7 flex flex-col items-center gap-4"
    >

      <div className="text-yellow-400">
        {icon}
      </div>

      <span className="font-bold">
        {title}
      </span>

    </motion.button>
  );
}