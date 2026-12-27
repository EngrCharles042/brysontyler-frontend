import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

const ALL_PROVIDERS = [
  {
    key: "wallet",
    title: "Wallet Balance",
    description: "Pay instantly from your in-app wallet",
  },
  {
    key: "chain2pay",
    title: "Crypto",
    description: "BTC • ETH • USDT and more",
  },
  // Temporarily disabled — uncomment to re-enable card and bank payments.
  // {
  //   key: "paxum",
  //   title: "Credit / Debit Card",
  //   description: "Secure card payment via Paxum",
  // },
  // {
  //   key: "bank_transfer",
  //   title: "Bank Transfer",
  //   description: "Manual transfer & upload receipt",
  // },
];

export default function PaymentMethodModal({
  open,
  onClose,
  onConfirm,
  providers,
  isLoading = false,
  defaultProvider = "chain2pay",
}) {
  // Wallet only makes sense for outgoing payments (e.g. subscribe),
  // not for incoming top-ups. Callsites that want it must opt in by
  // passing `providers` explicitly.
  const available = providers
    ? ALL_PROVIDERS.filter((p) => providers.includes(p.key))
    : ALL_PROVIDERS.filter((p) => p.key !== "wallet");

  const [selected, setSelected] = useState(defaultProvider);

  useEffect(() => {
    if (open) setSelected(defaultProvider);
  }, [open, defaultProvider]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-5">
      <div className="bg-zinc-900 rounded-3xl w-full max-w-lg p-8 border border-white/10">
        <h2 className="text-3xl font-black">Choose Payment Method</h2>
        <p className="text-zinc-400 mt-2">Select how you'd like to pay.</p>

        <div className="space-y-4 mt-8">
          {available.map((provider) => (
            <button
              key={provider.key}
              type="button"
              disabled={isLoading}
              onClick={() => setSelected(provider.key)}
              className={`w-full rounded-2xl p-5 border transition disabled:opacity-60 disabled:cursor-not-allowed ${
                selected === provider.key
                  ? "border-pink-500 bg-pink-500/10"
                  : "border-white/10 hover:border-white/20"
              }`}
            >
              <div className="text-left">
                <h3 className="font-bold">{provider.title}</h3>
                <p className="text-sm text-zinc-400">{provider.description}</p>
              </div>
            </button>
          ))}
        </div>

        <div className="flex gap-4 mt-8">
          <button
            type="button"
            disabled={isLoading}
            onClick={onClose}
            className="flex-1 h-12 rounded-xl border border-white/10 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={() => onConfirm(selected)}
            disabled={isLoading}
            className={`flex-1 h-12 rounded-xl flex items-center justify-center gap-2 transition ${
              isLoading
                ? "bg-pink-500/60 cursor-not-allowed"
                : "bg-pink-600 hover:bg-pink-700"
            }`}
          >
            {isLoading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Creating Payment...
              </>
            ) : (
              "Continue"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
