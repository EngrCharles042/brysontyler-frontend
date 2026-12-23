import { useState } from "react";
import { toast } from "react-toastify";
import {
  Gift,
  Copy,
  Share2,
  TrendingUp,
  Users,
  CircleDollarSign,
  CheckCheck,
  Loader2,
} from "lucide-react";
import { useMyReferral, useReferralHistory } from "@/hooks/useReferral";

const formatMoney = (n) =>
  `$${(Number(n) || 0).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const formatDate = (iso) =>
  iso ? new Date(iso).toLocaleDateString() : "—";

export default function DashBoardReferralPage() {
  const { data, isLoading } = useMyReferral();
  const [page, setPage] = useState(1);
  const { data: historyData, isLoading: historyLoading } =
    useReferralHistory(page);
  const [copied, setCopied] = useState(false);

  const code = data?.code || "";
  const link = data?.link || "";
  const rate = data?.rate || 0.1;
  const stats = data?.stats || {};

  const copyLink = async () => {
    if (!link) return;
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      toast.success("Link copied!");
      setTimeout(() => setCopied(false), 2000);
    } catch (_) {
      toast.error("Could not copy. Copy it manually.");
    }
  };

  const share = async () => {
    if (!link) return;
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Join me on Bryson Tyler",
          text: "Sign up with my link and we both win.",
          url: link,
        });
      } catch (_) {}
    } else {
      copyLink();
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="animate-spin text-yellow-400" />
      </div>
    );
  }

  const referrals = historyData?.referrals || [];
  const totalPages = Math.max(
    1,
    Math.ceil((historyData?.total || 0) / 25)
  );

  return (
    <div className="p-5 sm:p-8 lg:p-10 text-white">
      <div className="flex items-center gap-3 mb-2">
        <Gift className="text-yellow-400" />
        <h1 className="text-2xl sm:text-3xl font-black">Referral Program</h1>
      </div>
      <p className="text-zinc-400 max-w-2xl">
        Share your link, earn {Math.round(rate * 100)}% of every membership
        upgrade your referrals buy.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          icon={<Users />}
          label="Referrals"
          value={(stats.count || 0).toLocaleString()}
          hint="People who signed up with your link"
        />
        <StatCard
          icon={<CircleDollarSign />}
          label="Available"
          value={formatMoney(stats.earnings)}
          hint="Ready to withdraw"
          accent="text-green-400"
        />
        <StatCard
          icon={<TrendingUp />}
          label="Lifetime"
          value={formatMoney(stats.lifetimeEarnings)}
          hint="All-time earned"
        />
        <StatCard
          icon={<CircleDollarSign />}
          label="Withdrawn"
          value={formatMoney(stats.withdrawn)}
          hint="Already paid out"
        />
      </div>

      <div className="mt-8 rounded-3xl border border-yellow-400/20 bg-gradient-to-br from-yellow-500/5 to-transparent p-5 sm:p-8">
        <p className="text-xs font-black uppercase tracking-[0.3em] text-yellow-400">
          Your referral link
        </p>
        <div className="mt-3 flex flex-col sm:flex-row gap-3">
          <div className="flex-1 rounded-2xl bg-black border border-white/10 px-4 py-3 text-sm font-mono text-zinc-200 break-all">
            {link || "—"}
          </div>
          <div className="flex gap-2">
            <button
              onClick={copyLink}
              disabled={!link}
              className="inline-flex items-center gap-2 rounded-2xl bg-yellow-500 hover:bg-yellow-400 px-5 py-3 text-sm font-black text-black disabled:opacity-60 transition"
            >
              {copied ? <CheckCheck size={16} /> : <Copy size={16} />}
              {copied ? "Copied" : "Copy"}
            </button>
            <button
              onClick={share}
              disabled={!link}
              className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-zinc-900 px-5 py-3 text-sm font-bold text-white disabled:opacity-60 hover:border-white/20 transition"
            >
              <Share2 size={16} />
              Share
            </button>
          </div>
        </div>
        <p className="mt-4 text-xs text-zinc-500">
          Code: <span className="font-mono text-zinc-300">{code || "—"}</span>
        </p>
      </div>

      <div className="mt-10">
        <h2 className="text-xl font-black mb-4">Recent earnings</h2>
        {historyLoading ? (
          <div className="flex items-center justify-center py-10">
            <Loader2 className="animate-spin text-zinc-500" />
          </div>
        ) : referrals.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-black p-8 text-center text-sm text-zinc-500">
            No earnings yet. Share your link to start earning.
          </div>
        ) : (
          <div className="rounded-3xl border border-white/10 bg-black overflow-hidden">
            <div className="hidden sm:grid grid-cols-5 gap-4 px-5 py-3 text-xs uppercase tracking-widest text-zinc-500 border-b border-white/5">
              <div className="col-span-2">Referred user</div>
              <div>Source</div>
              <div>Date</div>
              <div className="text-right">Amount</div>
            </div>
            {referrals.map((r) => (
              <div
                key={r._id}
                className="grid grid-cols-2 sm:grid-cols-5 gap-4 px-5 py-4 border-b border-white/5 last:border-b-0 text-sm"
              >
                <div className="col-span-2 min-w-0">
                  <p className="font-bold truncate">
                    {r.referred?.name || "User"}
                  </p>
                  <p className="text-xs text-zinc-500 truncate">
                    {r.referred?.email}
                  </p>
                </div>
                <div className="capitalize text-zinc-300">{r.source}</div>
                <div className="text-zinc-400">{formatDate(r.createdAt)}</div>
                <div className="text-right font-black text-green-400">
                  +{formatMoney(r.amount)}
                </div>
              </div>
            ))}
            {totalPages > 1 && (
              <div className="flex items-center justify-between px-5 py-3 text-xs text-zinc-500 border-t border-white/5">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="disabled:opacity-40 hover:text-white transition"
                >
                  ← Prev
                </button>
                <span>
                  Page {page} of {totalPages}
                </span>
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="disabled:opacity-40 hover:text-white transition"
                >
                  Next →
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, hint, accent }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-zinc-900 p-5">
      <div className="flex items-center gap-2 text-yellow-400 text-xs uppercase tracking-widest font-black">
        {icon}
        {label}
      </div>
      <h3 className={`mt-3 text-2xl font-black ${accent || ""}`}>{value}</h3>
      {hint && <p className="mt-1 text-xs text-zinc-500">{hint}</p>}
    </div>
  );
}
