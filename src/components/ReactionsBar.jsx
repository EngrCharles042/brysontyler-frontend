import { useNavigate } from "react-router-dom";
import { useReactions, useSetReaction } from "@/hooks/useReactions";
import { useAuthStore } from "@/store/useAuthStore";

const REACTIONS = [
  { type: "like", emoji: "👍", label: "Like" },
  { type: "love", emoji: "❤️", label: "Love" },
  { type: "fire", emoji: "🔥", label: "Fire" },
  { type: "laugh", emoji: "😂", label: "Laugh" },
  { type: "wow", emoji: "😮", label: "Wow" },
  { type: "sad", emoji: "😢", label: "Sad" },
];

export default function ReactionsBar({ contentId }) {
  const navigate = useNavigate();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  const { data } = useReactions(contentId);
  const { mutate: react, isPending } = useSetReaction(contentId);

  const counts = data?.counts || {};
  const mine = data?.mine || null;
  const total = data?.total || 0;

  const handleReact = (type) => {
    if (!isAuthenticated) {
      navigate("/signup?role=fan");
      return;
    }
    react(type);
  };

  return (
    <div className="rounded-3xl border border-white/10 bg-black p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-black uppercase tracking-widest text-zinc-400">
          Reactions
        </h3>
        <span className="text-xs text-zinc-500">
          {total.toLocaleString()} total
        </span>
      </div>
      <div className="flex flex-wrap gap-2">
        {REACTIONS.map((r) => {
          const active = mine === r.type;
          const count = counts[r.type] || 0;
          return (
            <button
              key={r.type}
              onClick={() => handleReact(r.type)}
              disabled={isPending}
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-sm transition disabled:opacity-60 ${
                active
                  ? "border-yellow-400/60 bg-yellow-500/10 text-yellow-400 shadow-[0_0_20px_rgba(234,179,8,0.15)]"
                  : "border-white/10 bg-zinc-900 text-zinc-300 hover:border-white/20"
              }`}
              aria-pressed={active}
              title={r.label}
            >
              <span className="text-base leading-none">{r.emoji}</span>
              <span className="font-bold">{count}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
