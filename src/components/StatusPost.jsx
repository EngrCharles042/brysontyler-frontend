import { useState } from "react";
import { Globe, Lock, MessageCircle, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import ReactionsBar from "@/components/ReactionsBar";
import CommentsSection from "@/components/CommentsSection";

const formatTime = (iso) => {
  if (!iso) return "";
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h`;
  const d = Math.floor(h / 24);
  if (d < 7) return `${d}d`;
  return new Date(iso).toLocaleDateString();
};

export default function StatusPost({ post }) {
  const [showComments, setShowComments] = useState(false);

  const creator = post.creatorId || {};
  const name =
    creator?.creatorApplication?.stageName || creator?.name || "Creator";
  const slug =
    creator?.creatorApplication?.stageName || creator?.name || "";
  const visibility = post.visibility || "free";

  return (
    <article className="rounded-3xl border border-white/10 bg-zinc-900 p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <Link to={`/profile/${encodeURIComponent(slug)}`}>
          <img
            src={
              creator?.profileImage ||
              `https://ui-avatars.com/api/?name=${encodeURIComponent(
                name
              )}&background=eab308&color=000`
            }
            alt=""
            className="h-11 w-11 rounded-full object-cover border border-white/10"
          />
        </Link>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <Link
              to={`/profile/${encodeURIComponent(slug)}`}
              className="font-black truncate hover:text-yellow-400 transition"
            >
              {name}
            </Link>
            <span className="text-xs text-zinc-500">
              · {formatTime(post.createdAt)}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-2 py-0.5 text-[10px] uppercase tracking-widest text-zinc-400">
              {visibility === "subscribers" ? (
                <>
                  <Lock size={10} /> Subscribers
                </>
              ) : (
                <>
                  <Globe size={10} /> Public
                </>
              )}
            </span>
          </div>
          <p className="mt-3 text-sm sm:text-base text-zinc-100 whitespace-pre-wrap break-words">
            {post.description}
          </p>
          {post.thumbnail && (
            <img
              src={post.thumbnail}
              alt=""
              className="mt-3 rounded-2xl w-full object-cover max-h-[400px] border border-white/10"
            />
          )}
        </div>
      </div>

      <div className="mt-5 grid gap-3">
        <ReactionsBar contentId={post._id} />
        <button
          type="button"
          onClick={() => setShowComments((s) => !s)}
          className="inline-flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-black px-4 py-3 text-sm font-bold text-zinc-300 hover:border-white/20 transition"
        >
          <span className="inline-flex items-center gap-2">
            <MessageCircle size={14} />
            Comments
          </span>
          <ChevronDown
            size={14}
            className={`transition ${showComments ? "rotate-180" : ""}`}
          />
        </button>
        {showComments && (
          <CommentsSection
            contentId={post._id}
            allowComments={post.allowComments !== false}
            postCreatorId={creator?._id}
          />
        )}
      </div>
    </article>
  );
}
