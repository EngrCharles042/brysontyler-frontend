import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BarChart3,
  Plus,
  Trash2,
  Edit2,
  Check,
  X,
  Loader2,
} from "lucide-react";

import {
  usePoll,
  useUpsertPoll,
  useDeletePoll,
  useVotePoll,
} from "@/hooks/usePoll";
import { useAuthStore } from "@/store/useAuthStore";

export default function PollCard({ contentId, isOwner = false }) {
  const navigate = useNavigate();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  const { data, isLoading } = usePoll(contentId);
  const upsert = useUpsertPoll(contentId);
  const del = useDeletePoll(contentId);
  const vote = useVotePoll(contentId);

  const poll = data?.poll || null;
  const myVote = data?.myVote;

  const [editing, setEditing] = useState(false);
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", ""]);

  const openEditor = () => {
    if (poll) {
      setQuestion(poll.question || "");
      setOptions(
        (poll.options || []).map((o) => o.text).concat(["", ""]).slice(0, 4)
      );
    } else {
      setQuestion("");
      setOptions(["", ""]);
    }
    setEditing(true);
  };

  const save = () => {
    const cleanOptions = options.map((o) => o.trim()).filter(Boolean);
    if (!question.trim()) return;
    if (cleanOptions.length < 2) return;
    upsert.mutate(
      { question: question.trim(), options: cleanOptions, endsAt: null },
      { onSuccess: () => setEditing(false) }
    );
  };

  const addOption = () => {
    if (options.length >= 6) return;
    setOptions((prev) => [...prev, ""]);
  };

  const removeOption = (idx) => {
    if (options.length <= 2) return;
    setOptions((prev) => prev.filter((_, i) => i !== idx));
  };

  if (isLoading) {
    return (
      <div className="rounded-3xl border border-white/10 bg-black p-5 flex items-center justify-center">
        <Loader2 size={18} className="animate-spin text-zinc-500" />
      </div>
    );
  }

  if (editing) {
    return (
      <div className="rounded-3xl border border-yellow-400/40 bg-black p-5 space-y-3">
        <div className="flex items-center gap-2 text-yellow-400 text-xs font-black uppercase tracking-widest">
          <BarChart3 size={14} />
          {poll ? "Edit Poll" : "New Poll"}
        </div>
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask your fans..."
          maxLength={200}
          className="w-full rounded-xl bg-zinc-900 border border-white/10 px-4 py-3 text-sm outline-none focus:border-yellow-500/60"
        />
        <div className="space-y-2">
          {options.map((opt, i) => (
            <div key={i} className="flex gap-2">
              <input
                type="text"
                value={opt}
                onChange={(e) =>
                  setOptions((prev) =>
                    prev.map((o, j) => (j === i ? e.target.value : o))
                  )
                }
                placeholder={`Option ${i + 1}`}
                maxLength={100}
                className="flex-1 rounded-xl bg-zinc-900 border border-white/10 px-3 py-2 text-sm outline-none focus:border-yellow-500/60"
              />
              {options.length > 2 && (
                <button
                  onClick={() => removeOption(i)}
                  className="shrink-0 w-10 rounded-xl border border-white/10 bg-zinc-900 text-zinc-400 hover:text-red-400 hover:border-red-500/30 transition"
                  aria-label="Remove option"
                >
                  <X size={14} className="mx-auto" />
                </button>
              )}
            </div>
          ))}
          {options.length < 6 && (
            <button
              onClick={addOption}
              className="inline-flex items-center gap-1 text-xs font-bold text-zinc-400 hover:text-yellow-400 transition"
            >
              <Plus size={12} />
              Add option
            </button>
          )}
        </div>
        <div className="flex gap-2 pt-1">
          <button
            onClick={save}
            disabled={
              upsert.isPending ||
              !question.trim() ||
              options.filter((o) => o.trim()).length < 2
            }
            className="inline-flex items-center gap-2 rounded-xl bg-yellow-500 px-4 py-2 text-xs font-black text-black hover:scale-[1.03] disabled:opacity-60 transition"
          >
            {upsert.isPending ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <Check size={14} />
            )}
            Save
          </button>
          <button
            onClick={() => setEditing(false)}
            disabled={upsert.isPending}
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-zinc-900 px-4 py-2 text-xs font-bold text-zinc-300 hover:border-white/20 transition"
          >
            <X size={14} />
            Cancel
          </button>
        </div>
      </div>
    );
  }

  if (!poll) {
    if (!isOwner) return null;
    return (
      <button
        onClick={openEditor}
        className="w-full inline-flex items-center justify-center gap-2 rounded-3xl border border-dashed border-white/15 bg-black px-4 py-5 text-sm font-bold text-zinc-400 hover:border-yellow-400/40 hover:text-yellow-400 transition"
      >
        <BarChart3 size={16} />
        Add a poll to this post
      </button>
    );
  }

  const ended = poll.endsAt && new Date() > new Date(poll.endsAt);
  const hasVoted = myVote !== null && myVote !== undefined;
  const showResults = hasVoted || ended || isOwner;
  const total = poll.totalVotes || 0;

  return (
    <div className="rounded-3xl border border-white/10 bg-black p-5">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-yellow-400 text-[10px] font-black uppercase tracking-[0.25em]">
            <BarChart3 size={12} />
            Poll
          </div>
          <h4 className="mt-2 text-base sm:text-lg font-black break-words">
            {poll.question}
          </h4>
        </div>
        {isOwner && (
          <div className="flex gap-1 shrink-0">
            <button
              onClick={openEditor}
              className="rounded-lg border border-white/10 p-2 text-zinc-400 hover:text-yellow-400 hover:border-yellow-500/30 transition"
              aria-label="Edit poll"
            >
              <Edit2 size={14} />
            </button>
            <button
              onClick={() => {
                if (window.confirm("Remove this poll?")) del.mutate();
              }}
              disabled={del.isPending}
              className="rounded-lg border border-white/10 p-2 text-zinc-400 hover:text-red-400 hover:border-red-500/30 transition disabled:opacity-60"
              aria-label="Delete poll"
            >
              <Trash2 size={14} />
            </button>
          </div>
        )}
      </div>

      <div className="space-y-2">
        {poll.options.map((opt, i) => {
          const pct =
            total > 0 ? Math.round(((opt.votes || 0) / total) * 100) : 0;
          const selected = myVote === i;
          return (
            <button
              key={i}
              onClick={() => {
                if (!isAuthenticated) {
                  navigate("/signup?role=fan");
                  return;
                }
                if (ended) return;
                vote.mutate(i);
              }}
              disabled={vote.isPending || ended}
              className={`relative w-full overflow-hidden rounded-xl border px-4 py-3 text-left text-sm transition disabled:cursor-default ${
                selected
                  ? "border-yellow-400/60 bg-yellow-500/10"
                  : "border-white/10 bg-zinc-900 hover:border-white/20"
              }`}
            >
              {showResults && (
                <div
                  className={`absolute inset-y-0 left-0 ${
                    selected ? "bg-yellow-500/20" : "bg-white/5"
                  } transition-all`}
                  style={{ width: `${pct}%` }}
                />
              )}
              <div className="relative flex items-center justify-between gap-3">
                <span
                  className={`font-bold ${
                    selected ? "text-yellow-400" : "text-zinc-100"
                  }`}
                >
                  {opt.text}
                </span>
                {showResults && (
                  <span className="shrink-0 text-xs font-black text-zinc-400">
                    {pct}%{" "}
                    <span className="text-zinc-600">
                      · {(opt.votes || 0).toLocaleString()}
                    </span>
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-3 flex items-center justify-between text-xs text-zinc-500">
        <span>{total.toLocaleString()} votes</span>
        {ended && <span>Poll ended</span>}
        {!hasVoted && !ended && isAuthenticated && (
          <span>Tap an option to vote</span>
        )}
      </div>
    </div>
  );
}
