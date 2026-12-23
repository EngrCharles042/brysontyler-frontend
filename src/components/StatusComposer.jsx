import { useState } from "react";
import { Loader2, Send, Lock, Globe } from "lucide-react";
import { useCreateStatusPost } from "@/hooks/useCommunity";

const MAX_LEN = 2000;

export default function StatusComposer({ onPosted }) {
  const [text, setText] = useState("");
  const [visibility, setVisibility] = useState("free");
  const { mutate, isPending } = useCreateStatusPost();

  const submit = (e) => {
    e.preventDefault();
    const clean = text.trim();
    if (!clean) return;
    mutate(
      { text: clean, visibility },
      {
        onSuccess: () => {
          setText("");
          onPosted && onPosted();
        },
      }
    );
  };

  return (
    <form
      onSubmit={submit}
      className="rounded-3xl border border-white/10 bg-zinc-900 p-5"
    >
      <p className="text-xs font-black uppercase tracking-widest text-yellow-400 mb-3">
        Post an update
      </p>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={3}
        maxLength={MAX_LEN}
        placeholder="Share what's going on with your fans..."
        className="w-full resize-none rounded-2xl bg-black border border-white/10 px-4 py-3 text-sm outline-none focus:border-yellow-500/60"
      />
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setVisibility("free")}
            className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold transition ${
              visibility === "free"
                ? "bg-yellow-500 text-black"
                : "bg-white/5 text-zinc-400 hover:text-white"
            }`}
          >
            <Globe size={12} />
            Public
          </button>
          <button
            type="button"
            onClick={() => setVisibility("subscribers")}
            className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold transition ${
              visibility === "subscribers"
                ? "bg-yellow-500 text-black"
                : "bg-white/5 text-zinc-400 hover:text-white"
            }`}
          >
            <Lock size={12} />
            Subscribers
          </button>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-zinc-500">
            {text.length}/{MAX_LEN}
          </span>
          <button
            type="submit"
            disabled={!text.trim() || isPending}
            className="inline-flex items-center gap-2 rounded-2xl bg-yellow-500 hover:bg-yellow-400 px-5 py-2 text-sm font-black text-black disabled:opacity-60 transition"
          >
            {isPending ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <Send size={14} />
            )}
            Post
          </button>
        </div>
      </div>
    </form>
  );
}
