import { useState } from "react";
import { Target, Edit2, Check, X, Loader2 } from "lucide-react";
import { useUpdateLiveGoal } from "@/hooks/useLive";

export default function TipGoalBar({
  sessionId,
  tips = 0,
  goal,
  canEdit = false,
  compact = false,
}) {
  const [editing, setEditing] = useState(false);
  const [amount, setAmount] = useState(goal?.amount || "");
  const [description, setDescription] = useState(goal?.description || "");

  const { mutate: save, isPending } = useUpdateLiveGoal();

  const goalAmount = Number(goal?.amount) || 0;
  const progress =
    goalAmount > 0 ? Math.min(100, Math.round((tips / goalAmount) * 100)) : 0;
  const reached = goalAmount > 0 && tips >= goalAmount;

  const handleSave = () => {
    save(
      {
        id: sessionId,
        amount: Number(amount) || 0,
        description,
      },
      {
        onSuccess: () => setEditing(false),
      }
    );
  };

  const handleCancel = () => {
    setAmount(goal?.amount || "");
    setDescription(goal?.description || "");
    setEditing(false);
  };

  if (editing) {
    return (
      <div className="rounded-2xl border border-yellow-400/40 bg-zinc-900 p-4 space-y-3">
        <div className="flex items-center gap-2 text-yellow-400 text-xs font-black uppercase tracking-widest">
          <Target size={14} />
          Set Tip Goal
        </div>
        <input
          type="number"
          min="0"
          placeholder="Goal amount (tip coins)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full rounded-xl bg-black border border-white/10 px-4 py-3 text-sm outline-none focus:border-yellow-500/60"
        />
        <input
          type="text"
          placeholder="What's the goal? (optional)"
          maxLength={120}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full rounded-xl bg-black border border-white/10 px-4 py-3 text-sm outline-none focus:border-yellow-500/60"
        />
        <div className="flex gap-2">
          <button
            onClick={handleSave}
            disabled={isPending}
            className="inline-flex items-center gap-2 rounded-xl bg-yellow-400 px-4 py-2 text-xs font-black text-black hover:scale-[1.03] disabled:opacity-60 transition-all"
          >
            {isPending ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <Check size={14} />
            )}
            Save
          </button>
          <button
            onClick={handleCancel}
            disabled={isPending}
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold text-zinc-300 hover:border-white/20 transition-all"
          >
            <X size={14} />
            Cancel
          </button>
        </div>
      </div>
    );
  }

  if (goalAmount <= 0) {
    if (!canEdit) return null;
    return (
      <button
        onClick={() => setEditing(true)}
        className="w-full inline-flex items-center justify-center gap-2 rounded-2xl border border-dashed border-white/15 bg-white/5 px-4 py-3 text-xs font-bold text-zinc-400 hover:border-yellow-400/40 hover:text-yellow-400 transition-all"
      >
        <Target size={14} />
        Set a tip goal
      </button>
    );
  }

  return (
    <div
      className={`rounded-2xl border bg-zinc-900 ${
        reached
          ? "border-green-400/40 shadow-[0_0_30px_rgba(34,197,94,0.15)]"
          : "border-yellow-400/30"
      } ${compact ? "p-3" : "p-4"}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.25em] text-yellow-400">
            <Target size={12} />
            {reached ? "Goal reached!" : "Tip Goal"}
          </div>
          {goal?.description && (
            <p className={`mt-2 ${compact ? "text-xs" : "text-sm"} text-zinc-200 line-clamp-2`}>
              {goal.description}
            </p>
          )}
        </div>
        {canEdit && (
          <button
            onClick={() => setEditing(true)}
            className="shrink-0 text-zinc-400 hover:text-yellow-400 transition"
            aria-label="Edit goal"
          >
            <Edit2 size={14} />
          </button>
        )}
      </div>

      <div className="mt-3">
        <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-black/60">
          <div
            className={`absolute inset-y-0 left-0 rounded-full transition-all duration-700 ${
              reached
                ? "bg-gradient-to-r from-green-400 to-emerald-500"
                : "bg-gradient-to-r from-yellow-300 via-yellow-500 to-amber-500"
            }`}
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="mt-2 flex justify-between text-[11px] font-bold text-zinc-400">
          <span>
            {tips.toLocaleString()} / {goalAmount.toLocaleString()}
          </span>
          <span>{progress}%</span>
        </div>
      </div>
    </div>
  );
}
