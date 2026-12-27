import { useEffect, useState } from "react";
import { Loader2, Wallet, Banknote, Bitcoin, Mail, FileText } from "lucide-react";
import { toast } from "react-toastify";
import { useRequestFanWithdrawal } from "@/hooks/useFanWithdrawal";

const METHODS = [
  {
    key: "bank_transfer",
    title: "Bank Transfer",
    description: "Direct deposit to your bank account",
    icon: Banknote,
  },
  {
    key: "paypal",
    title: "PayPal",
    description: "Receive funds to a PayPal email",
    icon: Mail,
  },
  {
    key: "crypto",
    title: "Crypto",
    description: "BTC, ETH, USDT and more",
    icon: Bitcoin,
  },
  {
    key: "other",
    title: "Other",
    description: "Describe your preferred method",
    icon: FileText,
  },
];

const BANK_FIELDS = [
  { name: "bankName", label: "Bank name", placeholder: "e.g. Chase Bank" },
  { name: "accountName", label: "Account holder name", placeholder: "Jane Doe" },
  { name: "accountNumber", label: "Account number", placeholder: "••••••" },
  { name: "routingNumber", label: "Routing / sort code", placeholder: "Optional" },
  { name: "swiftCode", label: "SWIFT / BIC", placeholder: "Optional" },
  { name: "country", label: "Country", placeholder: "e.g. United States" },
];

const PAYPAL_FIELDS = [
  { name: "email", label: "PayPal email", placeholder: "you@example.com", type: "email" },
];

const CRYPTO_FIELDS = [
  { name: "currency", label: "Coin / token", placeholder: "USDT, BTC, ETH…" },
  { name: "network", label: "Network", placeholder: "TRC20, ERC20, BTC…" },
  { name: "address", label: "Wallet address", placeholder: "Public address" },
];

const OTHER_FIELDS = [
  { name: "notes", label: "Details", placeholder: "How should we send your payout?", textarea: true },
];

const fieldsForMethod = (method) => {
  switch (method) {
    case "bank_transfer":
      return BANK_FIELDS;
    case "paypal":
      return PAYPAL_FIELDS;
    case "crypto":
      return CRYPTO_FIELDS;
    default:
      return OTHER_FIELDS;
  }
};

export default function FanWithdrawalModal({
  open,
  onClose,
  walletBalance = 0,
  minWithdrawal = 10,
}) {
  const [method, setMethod] = useState("bank_transfer");
  const [amount, setAmount] = useState("");
  const [details, setDetails] = useState({});
  const mutation = useRequestFanWithdrawal();

  useEffect(() => {
    if (open) {
      setMethod("bank_transfer");
      setAmount("");
      setDetails({});
    }
  }, [open]);

  if (!open) return null;

  const numericAmount = Number(amount || 0);
  const canSubmit =
    numericAmount >= minWithdrawal &&
    numericAmount <= walletBalance &&
    !mutation.isPending;

  const submit = async (e) => {
    e.preventDefault();
    if (!canSubmit) return;
    try {
      await mutation.mutateAsync({
        amount: numericAmount,
        method,
        accountDetails: details,
      });
      toast.success("Withdrawal request submitted.");
      onClose();
    } catch (err) {
      const msg =
        err?.response?.data?.error ||
        err?.message ||
        "Couldn't submit withdrawal.";
      toast.error(msg);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/70 p-4 py-10 backdrop-blur-sm">
      <form
        onSubmit={submit}
        className="w-full max-w-xl space-y-6 rounded-3xl border border-white/10 bg-zinc-900 p-7"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-yellow-400/10 text-yellow-400">
            <Wallet size={22} />
          </div>
          <div>
            <h2 className="text-2xl font-black">Withdraw from wallet</h2>
            <p className="text-xs text-zinc-400">
              Wallet balance:{" "}
              <span className="font-bold text-white">
                ${walletBalance.toFixed(2)}
              </span>
            </p>
          </div>
        </div>

        <div>
          <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">
            Amount (USD)
          </label>
          <div className="mt-2 flex items-center gap-2 rounded-2xl border border-white/10 bg-black/40 px-4 py-3 focus-within:border-yellow-400/50">
            <span className="text-lg font-black text-zinc-500">$</span>
            <input
              type="number"
              min={minWithdrawal}
              max={walletBalance}
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder={`${minWithdrawal}`}
              className="w-full bg-transparent text-lg font-bold text-white outline-none placeholder:text-zinc-600"
              required
            />
            <button
              type="button"
              onClick={() => setAmount(String(walletBalance))}
              className="text-xs font-bold text-yellow-400 hover:text-yellow-300"
            >
              Max
            </button>
          </div>
          <p className="mt-1 text-xs text-zinc-500">
            Minimum ${minWithdrawal}. Max ${walletBalance.toFixed(2)}.
          </p>
        </div>

        <div>
          <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">
            Method
          </label>
          <div className="mt-2 grid grid-cols-2 gap-3">
            {METHODS.map((m) => {
              const Icon = m.icon;
              const active = method === m.key;
              return (
                <button
                  key={m.key}
                  type="button"
                  onClick={() => {
                    setMethod(m.key);
                    setDetails({});
                  }}
                  className={`flex flex-col items-start gap-2 rounded-2xl border p-4 text-left transition ${
                    active
                      ? "border-yellow-400 bg-yellow-400/10"
                      : "border-white/10 hover:border-white/20"
                  }`}
                >
                  <Icon size={18} className={active ? "text-yellow-400" : "text-zinc-400"} />
                  <div>
                    <p className="text-sm font-bold">{m.title}</p>
                    <p className="text-xs text-zinc-500">{m.description}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">
            Payout details
          </label>
          {fieldsForMethod(method).map((field) => (
            <div key={field.name}>
              <label className="text-xs text-zinc-400">{field.label}</label>
              {field.textarea ? (
                <textarea
                  value={details[field.name] || ""}
                  onChange={(e) =>
                    setDetails((d) => ({ ...d, [field.name]: e.target.value }))
                  }
                  placeholder={field.placeholder}
                  rows={3}
                  className="mt-1 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-yellow-400/50"
                />
              ) : (
                <input
                  type={field.type || "text"}
                  value={details[field.name] || ""}
                  onChange={(e) =>
                    setDetails((d) => ({ ...d, [field.name]: e.target.value }))
                  }
                  placeholder={field.placeholder}
                  className="mt-1 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-yellow-400/50"
                />
              )}
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/30 p-4 text-xs text-zinc-400">
          Withdrawals are reviewed manually. Most requests are processed within
          1–3 business days. You can cancel a pending request and the funds
          return to your wallet.
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={mutation.isPending}
            className="flex-1 rounded-2xl border border-white/10 py-3 text-sm font-bold disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!canSubmit}
            className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-yellow-500 py-3 text-sm font-black text-black transition hover:bg-yellow-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {mutation.isPending ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Submitting…
              </>
            ) : (
              "Submit request"
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
