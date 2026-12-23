import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Receipt,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";
import { useMyStatements } from "@/hooks/usePayout";

const money = (n, currency = "USD") =>
  `${currency === "USD" ? "$" : ""}${Number(n || 0).toFixed(2)}`;

const SOURCE_LABELS = {
  subscription: "Subscription",
  tip: "Tip",
};

const formatTz = () => {
  try {
    const offsetMin = -new Date().getTimezoneOffset();
    const sign = offsetMin >= 0 ? "+" : "-";
    const abs = Math.abs(offsetMin);
    const h = String(Math.floor(abs / 60)).padStart(2, "0");
    const m = String(abs % 60).padStart(2, "0");
    return `UTC ${sign}${h}:${m}`;
  } catch {
    return "local time";
  }
};

export default function StatementsPage() {
  const [page, setPage] = useState(1);
  const { data, isLoading, isFetching } = useMyStatements({ page });

  const statements = data?.statements || [];
  const totalPages = data?.pages || 1;
  const total = data?.total || 0;

  const tzLabel = useMemo(formatTz, []);

  if (isLoading) {
    return (
      <div className="flex h-[70vh] items-center justify-center text-zinc-500">
        Loading statements…
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-black uppercase tracking-[.3em] text-yellow-400">
          Earnings
        </p>
        <h1 className="mt-3 text-3xl font-black sm:text-4xl lg:text-5xl">
          Statements
        </h1>
        <p className="mt-3 text-zinc-500">
          Line-by-line log of your completed earnings — amount received,
          platform fee, and your net.
        </p>
      </div>

      <div className="overflow-hidden rounded-3xl border border-white/5 bg-zinc-900">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/5 px-5 py-4 sm:px-8 sm:py-5">
          <div className="flex items-center gap-3">
            <Receipt className="text-yellow-400" />
            <h2 className="text-lg font-black sm:text-xl">Earnings</h2>
          </div>
          <p className="text-xs text-zinc-500">
            Date/Time shown in local time ({tzLabel})
          </p>
        </div>

        <div className="hidden grid-cols-12 border-b border-white/5 bg-white/[0.02] px-8 py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 md:grid">
          <div className="col-span-3">Date</div>
          <div className="col-span-3 text-right">Amount</div>
          <div className="col-span-2 text-right">Fee</div>
          <div className="col-span-3 text-right">Net</div>
          <div className="col-span-1" />
        </div>

        {statements.length === 0 ? (
          <div className="p-20 text-center text-zinc-500">
            No earnings yet. Your first subscription or tip will show up here.
          </div>
        ) : (
          statements.map((row) => <StatementRow key={row._id} row={row} />)
        )}

        {statements.length > 0 && (
          <div className="flex items-center justify-between gap-4 border-t border-white/5 px-5 py-4 sm:px-8">
            <p className="text-xs text-zinc-500">
              Page {page} of {totalPages} · {total} total
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1 || isFetching}
                className="flex items-center gap-1 rounded-xl border border-white/10 px-3 py-2 text-xs font-bold disabled:opacity-40"
              >
                <ChevronLeft size={14} />
                Prev
              </button>
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page >= totalPages || isFetching}
                className="flex items-center gap-1 rounded-xl border border-white/10 px-3 py-2 text-xs font-bold disabled:opacity-40"
              >
                Next
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function StatementRow({ row }) {
  const dt = new Date(row.createdAt);
  const dateStr = dt
    .toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
    .toUpperCase();
  const timeStr = dt.toLocaleTimeString(undefined, {
    hour: "numeric",
    minute: "2-digit",
  });

  const sourceLabel = SOURCE_LABELS[row.paymentType] || "Payment";
  const fan = row.fan || {};
  const fanName = (
    <FanName fan={fan} />
  );

  return (
    <div className="border-b border-white/5 px-5 py-5 last:border-none hover:bg-white/[0.02] sm:px-8">
      <div className="grid grid-cols-12 items-center gap-3">
        <div className="col-span-7 md:col-span-3">
          <p className="text-xs text-zinc-500">{dateStr}</p>
          <p className="text-sm font-bold text-white">{timeStr}</p>
        </div>

        <div className="col-span-5 text-right md:col-span-3">
          <p className="text-[10px] uppercase tracking-widest text-zinc-500 md:hidden">
            Amount
          </p>
          <p className="text-sm text-zinc-300">{money(row.amount, row.currency)}</p>
        </div>

        <div className="col-span-6 text-right md:col-span-2">
          <p className="text-[10px] uppercase tracking-widest text-zinc-500 md:hidden">
            Fee
          </p>
          <p className="text-sm text-zinc-500">{money(row.fee, row.currency)}</p>
        </div>

        <div className="col-span-5 text-right md:col-span-3">
          <p className="text-[10px] uppercase tracking-widest text-zinc-500 md:hidden">
            Net
          </p>
          <p className="text-base font-black text-white">
            {money(row.net, row.currency)}
          </p>
        </div>

        <div className="col-span-1 text-right">
          <CheckCircle2 className="ml-auto text-sky-400" size={18} />
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between text-sm">
        <p className="text-zinc-400">
          {sourceLabel} from {fanName}
        </p>
      </div>
    </div>
  );
}

function FanName({ fan }) {
  if (!fan?.label) return <span className="text-zinc-500">anonymous</span>;
  if (fan.username) {
    return (
      <Link
        to={`/profile/${encodeURIComponent(fan.username)}`}
        className="font-bold text-sky-400 hover:text-sky-300"
      >
        {fan.label}
      </Link>
    );
  }
  return <span className="font-bold text-sky-400">{fan.label}</span>;
}
