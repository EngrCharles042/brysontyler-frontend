import {
  Wallet,
  Coins,
  CreditCard,
  ArrowUpRight,
  Plus,
  Download,
  Receipt,
  ArrowDownLeft,
} from "lucide-react";

import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { motion } from "framer-motion";
import { useAuthStore } from "@/store/useAuthStore";
import {  useBuyCoins,useDepositWallet } from "@/hooks/usePayment";
import { useWallet  } from "@/hooks/useWallet";

import AddFundsModal from "./components/AddFundsModal";
import PaymentMethodModal from "@/components/modals/PaymentMethodModal";
import FanWithdrawalModal from "@/components/modals/FanWithdrawalModal";
import {
  useFanWithdrawalSummary,
  useMyFanWithdrawals,
  useCancelFanWithdrawal,
} from "@/hooks/useFanWithdrawal";

const STATUS_BADGES = {
  waiting: { label: "Waiting", className: "bg-amber-500/10 text-amber-400" },
  pending: { label: "Pending", className: "bg-amber-500/10 text-amber-400" },
  pending_verification: { label: "Verifying", className: "bg-amber-500/10 text-amber-400" },
  receipt_uploaded: { label: "Receipt Uploaded", className: "bg-blue-500/10 text-blue-400" },
  failed: { label: "Failed", className: "bg-red-500/10 text-red-400" },
  cancelled: { label: "Cancelled", className: "bg-zinc-500/10 text-zinc-400" },
  rejected: { label: "Rejected", className: "bg-red-500/10 text-red-400" },
};


export default function FanWalletPage() {
 const navigate = useNavigate();
const [showModal, setShowModal] =
  useState(false);
const [showWithdrawModal, setShowWithdrawModal] = useState(false);
const { data: withdrawalSummaryData } = useFanWithdrawalSummary();
const { data: fanWithdrawalsData } = useMyFanWithdrawals();
const cancelWithdrawal = useCancelFanWithdrawal();
const withdrawalSummary = withdrawalSummaryData?.summary || {};
const fanWithdrawals = fanWithdrawalsData?.payouts || [];
const user = useAuthStore((state) => state.user);
const [showPaymentModal, setShowPaymentModal] = useState(false);
const [isCreatingPayment, setIsCreatingPayment] = useState(false);

const [paymentAction, setPaymentAction] = useState(null);
// "wallet" | "coins"

const [pendingAmount, setPendingAmount] = useState(0);

const [pendingCoin, setPendingCoin] = useState({
    coinType: "",
    quantity: 1,
});
const {
  data,
  isLoading,
} = useWallet();
const {
    mutateAsync: createCoinPayment,
} = useBuyCoins();

const {
    mutateAsync: createWalletPayment,
} = useDepositWallet();
const wallet = data?.wallet;

const transactions =
  wallet?.payments || [];

const totalSpent = useMemo(() => {
  return transactions
    .filter((tx) =>
      ["finished", "confirmed"].includes(tx.paymentStatus)
    )
    .reduce((sum, tx) => sum + Number(tx.amount), 0);
}, [transactions]);

const coinTypes = [
  {
    type: "gold",
    name: "Gold Coin",
    price: 5,
    description: "Highest Value",
  },
  {
    type: "silver",
    name: "Silver Coin",
    price: 2,
    description: "Medium Value",
  },
  {
    type: "ruby",
    name: "Ruby Coin",
    price: 1,
    description: "Entry Value",
  },
];

const totalCoinValue = coinTypes.reduce(
  (sum, c) => sum + (user?.coinBalances?.[c.type] || 0) * c.price,
  0
);

const [quantities, setQuantities] = useState({
  gold: 1,
  silver: 1,
  ruby: 1,
});
if (isLoading) {
  return (
    <div className="h-[70vh] flex items-center justify-center text-zinc-500">
      Loading wallet...
    </div>
  );
}

const handleBuyCoins = (coinType, quantity) => {
    setPendingCoin({
        coinType,
        quantity,
    });

    setPaymentAction("coins");
    setShowPaymentModal(true);
};

const handleAddFunds = (amount) => {
    setPendingAmount(amount);
    setPaymentAction("wallet");
    setShowModal(false);
    setShowPaymentModal(true);
};



const handleContinuePayment = async (provider) => {
    try {
        setIsCreatingPayment(true);

        let res;

        if (paymentAction === "wallet") {
            res = await createWalletPayment({
                amount: pendingAmount,
                provider,
            });
        }

        if (paymentAction === "coins") {
            res = await createCoinPayment({
                coinType: pendingCoin.coinType,
                quantity: pendingCoin.quantity,
                provider,
            });
        }

        setShowPaymentModal(false);

        if (provider === "chain2pay" && res.payment.invoiceUrl) {
            window.location.href = res.payment.invoiceUrl;
            return;
        }

        if (provider === "paxum") {
            navigate(`/dashboard/payment/card/${res.payment._id}`);
        } else if (provider === "bank_transfer") {
            navigate(`/dashboard/payment/bank/${res.payment._id}`);
        } else {
            navigate(`/dashboard/payment/${res.payment._id}`);
        }
    } catch (err) {
        console.error("Deposit Error:", err);
        toast.error(err.message || "Payment failed. Please try again.");
    } finally {
        setIsCreatingPayment(false);
    }
};
  return (
    <div className="space-y-10">

      {/* Header */}

      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">

        <div>

          <p className="text-yellow-400 uppercase tracking-[0.25em] text-xs font-black">
            Wallet
          </p>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black mt-3">
            My Wallet
          </h1>

          <p className="text-zinc-500 mt-3">
            Manage your balance, coins and payment methods.
          </p>

        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => setShowWithdrawModal(true)}
            disabled={(withdrawalSummary.walletBalance || 0) < (withdrawalSummary.minWithdrawal || 10)}
            className="px-6 py-3 rounded-2xl border border-white/10 hover:border-white/30 text-white font-black transition flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ArrowUpRight size={18} />
            Withdraw
          </button>

          <button
            onClick={() => setShowModal(true)}
            className="px-6 py-3 rounded-2xl bg-yellow-500 hover:bg-yellow-400 text-black font-black transition flex items-center gap-2"
          >
            <Plus size={18} />
            Add Funds
          </button>
        </div>

      </div>

      {/* Balance Cards */}

   {/* Wallet Overview */}

<div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">

  <div className="rounded-3xl bg-gradient-to-br from-yellow-500 to-yellow-600 text-black p-7">

    <Coins size={30} />

    <p className="uppercase text-xs font-black mt-5">
      Coin Balance
    </p>

    <div className="space-y-3 mt-5">

<div className="flex justify-between">

<span>🥇 Gold</span>

<strong>
{user?.coinBalances?.gold || 0}
</strong>

</div>

<div className="flex justify-between">

<span>🥈 Silver</span>

<strong>
{user?.coinBalances?.silver || 0}
</strong>

</div>

<div className="flex justify-between">

<span>♦ Ruby</span>

<strong>
{user?.coinBalances?.ruby || 0}
</strong>

</div>

</div>

    <p className="mt-3 font-semibold">
      ≈ ${totalCoinValue.toFixed(2)}
    </p>

  </div>

  <motion.div
    whileHover={{
      borderColor: "rgb(234,179,8)",
      boxShadow: "0 24px 60px -20px rgba(234,179,8,0.35)",
    }}
    transition={{ type: "spring", stiffness: 300, damping: 20 }}
    className="group rounded-3xl bg-zinc-900 border border-white/5 p-7"
  >

    <Wallet className="text-green-400" size={28} />

    <p className="uppercase text-xs mt-5 text-zinc-500 font-bold transition-colors group-hover:text-yellow-400">
      Wallet Balance
    </p>

    <h2 className="text-4xl font-black mt-2">
${wallet?.balance?.toFixed(2) || "0.00"}
 </h2>

    <p className="text-green-400 mt-3">
      Available Credit
    </p>

  </motion.div>

  <motion.div
    whileHover={{
      borderColor: "rgb(234,179,8)",
      boxShadow: "0 24px 60px -20px rgba(234,179,8,0.35)",
    }}
    transition={{ type: "spring", stiffness: 300, damping: 20 }}
    className="group rounded-3xl bg-zinc-900 border border-white/5 p-7"
  >

    <ArrowUpRight
      className="text-red-400"
      size={28}
    />

    <p className="uppercase text-xs mt-5 text-zinc-500 font-bold transition-colors group-hover:text-yellow-400">
      Total Spent
    </p>

    <h2 className="text-4xl font-black mt-2">
      ${totalSpent.toFixed(2)}
    </h2>

    <p className="text-red-400 mt-3">
      Lifetime Spending
    </p>

  </motion.div>

  <motion.div
    whileHover={{
      borderColor: "rgb(234,179,8)",
      boxShadow: "0 24px 60px -20px rgba(234,179,8,0.35)",
    }}
    transition={{ type: "spring", stiffness: 300, damping: 20 }}
    className="group rounded-3xl bg-zinc-900 border border-white/5 p-7"
  >

    <CreditCard
      className="text-yellow-400"
      size={28}
    />

    <p className="uppercase text-xs mt-5 text-zinc-500 font-bold transition-colors group-hover:text-yellow-400">
      Membership
    </p>

    <h2 className="text-4xl font-black mt-2">
{wallet?.membership?.plan || "FREE"}
    </h2>

    <p className="text-green-400 mt-3">
      Active
    </p>

  </motion.div>

</div>

{/* Coin Conversion */}

<div className="rounded-3xl border border-yellow-500/20 bg-gradient-to-r from-yellow-500/10 to-black p-8">

  <div className="flex items-center justify-between flex-wrap gap-8">

    <div className="max-w-lg">

      <h2 className="text-2xl font-black">
        Coin Store
      </h2>

      <p className="text-zinc-500 mt-3">
        Purchase individual coin types in any quantity.
        Each coin has a different value and can be used
        across premium videos, livestreams, tipping,
        exclusive content and creator interactions.
      </p>

    </div>

    <div className="grid md:grid-cols-3 gap-4">

      {coinTypes.map((coin) => (

        <div
          key={coin.type}
          className="rounded-2xl bg-black/40 border border-white/5 px-6 py-5 text-center"
        >

          <Coins
            size={30}
            className="mx-auto text-yellow-400 mb-3"
          />

          <h3 className="font-black text-lg">
            {coin.name}
          </h3>

          <p className="text-yellow-400 font-bold mt-2">
            ${coin.price} / Coin
          </p>

          <p className="text-xs text-zinc-500 mt-2">
            {coin.description}
          </p>

        </div>

      ))}

    </div>

  </div>

</div>





{/* Purchase Coins */}

<div className="grid lg:grid-cols-3 gap-6">

  {coinTypes.map((coin) => (

    <motion.div
      key={coin.type}
      whileHover={{
        y: -8,
        borderColor: "rgb(234,179,8)",
        boxShadow: "0 24px 60px -20px rgba(234,179,8,0.35)",
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="rounded-3xl bg-zinc-900 border border-white/5 p-7"
    >

      <Coins
        size={36}
        className="text-yellow-400"
      />

      <h2 className="text-3xl font-black mt-5">
        {coin.name}
      </h2>

      <p className="text-zinc-500 mt-2">
        ${coin.price} per coin
      </p>

      <div className="mt-6">

        <label className="text-sm text-zinc-400">
          Quantity
        </label>

        <input
          type="number"
          min={1}
          value={quantities[coin.type]}
          onChange={(e) =>
            setQuantities((prev) => ({
              ...prev,
              [coin.type]:
                Number(e.target.value) || 1,
            }))
          }
          className="mt-2 w-full rounded-xl bg-black border border-white/10 px-4 py-3 outline-none focus:border-yellow-500"
        />

      </div>

      <div className="mt-6">

        <p className="text-sm text-zinc-500">
          Total
        </p>

        <h3 className="text-3xl font-black text-yellow-400">
          $
          {(
            coin.price *
            quantities[coin.type]
          ).toFixed(2)}
        </h3>

      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        disabled={isCreatingPayment}
        onClick={() =>
          handleBuyCoins(
            coin.type,
            quantities[coin.type]
          )
        }
        className="mt-8 w-full rounded-2xl bg-white text-black py-3 font-black hover:bg-yellow-500 transition-colors disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:bg-white flex justify-center items-center gap-2"
      >
        Buy Coins
      </motion.button>

    </motion.div>

  ))}

</div>


      {/* Withdrawal history */}

      {fanWithdrawals.length > 0 && (
        <div className="bg-zinc-900 rounded-3xl border border-white/5 overflow-hidden">

          <div className="flex items-center gap-3 px-8 py-6 border-b border-white/5">

            <ArrowUpRight className="text-yellow-400" />

            <h2 className="text-xl font-black">
              Withdrawals
            </h2>

          </div>

          <div className="divide-y divide-white/5">
            {fanWithdrawals.map((w) => {
              const badge = STATUS_BADGES[w.status] || { label: w.status, className: "bg-white/5 text-zinc-300" };
              return (
                <div
                  key={w._id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-8 py-5"
                >
                  <div>
                    <p className="font-bold">
                      ${Number(w.amount).toFixed(2)}{" "}
                      <span className="text-xs font-normal text-zinc-500">
                        via {w.method?.replace("_", " ")}
                      </span>
                    </p>
                    <p className="text-xs text-zinc-500 mt-1">
                      {new Date(w.createdAt).toLocaleString()}
                    </p>
                    {w.rejectionReason && (
                      <p className="text-xs text-red-400 mt-1">
                        Declined: {w.rejectionReason}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${badge.className}`}
                    >
                      {badge.label || w.status}
                    </span>
                    {w.status === "pending" && (
                      <button
                        type="button"
                        onClick={async () => {
                          try {
                            await cancelWithdrawal.mutateAsync(w._id);
                            toast.success("Withdrawal cancelled. Funds returned.");
                          } catch (err) {
                            toast.error(
                              err?.response?.data?.error ||
                                "Couldn't cancel request."
                            );
                          }
                        }}
                        disabled={cancelWithdrawal.isPending}
                        className="text-xs font-bold text-red-400 hover:text-red-300 disabled:opacity-50"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Transactions */}

      <div className="bg-zinc-900 rounded-3xl border border-white/5 overflow-hidden">

        <div className="flex items-center gap-3 px-8 py-6 border-b border-white/5">

          <Receipt className="text-yellow-400" />

          <h2 className="text-xl font-black">
            Transaction History
          </h2>

        </div>

        <div>

          {transactions.length === 0 && (
            <div className="px-8 py-10 text-center text-zinc-500">
              No transactions yet.
            </div>
          )}

          {transactions.map((tx) => {
            const isWalletDeposit = tx.paymentType === "wallet";
            const isCoinPurchase = tx.paymentType === "coins";
            const isCredit = isWalletDeposit || isCoinPurchase;
            const badge = STATUS_BADGES[tx.paymentStatus];

            return (
            <div
              key={tx._id}
              className="flex justify-between items-center gap-3 px-5 sm:px-8 py-5 sm:py-6 border-b border-white/5 last:border-none hover:bg-white/[0.02] transition"
            >

              <div className="flex items-center gap-4 min-w-0">

                <div className="w-12 h-12 rounded-2xl bg-black flex items-center justify-center shrink-0">

                  {isCredit ? (
                    <Download className="text-green-400" size={20} />
                  ) : (
                    <CreditCard className="text-yellow-400" size={20} />
                  )}

                </div>

                <div>

                  <h3 className="font-bold">
{
tx.paymentType==="coins" &&

`${tx.coinPurchase.quantity}
${tx.coinPurchase.coinType}
coins`
}

{
tx.paymentType==="wallet" &&
"Wallet Deposit"
}

{
tx.paymentType==="membership" &&
`${tx.membershipPlan} Membership`
}

{
tx.paymentType==="subscription" &&
`Subscription to ${tx.creatorId?.name}`
}
                      </h3>

                  <p className="text-zinc-500 text-sm">
{new Date(tx.createdAt).toLocaleString()}
                  </p>

                </div>

              </div>

              <div className="flex items-center gap-3">
                {badge && (
                  <span
                    className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full ${badge.className}`}
                  >
                    {badge.label}
                  </span>
                )}

                <div
                  className={`font-black text-lg ${
                    isCredit ? "text-green-400" : "text-red-400"
                  }`}
                >
                  {isCoinPurchase
                    ? `+${tx.coinPurchase.quantity} ${tx.coinPurchase.coinType}`
                    : `${isCredit ? "+" : "-"}$${Number(tx.amount).toFixed(2)}`}
                </div>
              </div>

            </div>
            );
          })}

        </div>

      </div>
<AddFundsModal
    open={showModal}
    onClose={() => setShowModal(false)}
    onSubmit={handleAddFunds}
    isPending={isCreatingPayment}
/>
<PaymentMethodModal
  open={showPaymentModal}
  onClose={() => setShowPaymentModal(false)}
  onConfirm={handleContinuePayment}
  isLoading={isCreatingPayment}
/>
<FanWithdrawalModal
  open={showWithdrawModal}
  onClose={() => setShowWithdrawModal(false)}
  walletBalance={withdrawalSummary.walletBalance || 0}
  minWithdrawal={withdrawalSummary.minWithdrawal || 10}
/>
    </div>
  );
}