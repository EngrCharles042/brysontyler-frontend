import { useState } from "react";
import {
  MessageCircle,
  Send,
  Heart,
  Trash2,
  Loader2,
  CornerDownRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import {
  useComments,
  useCreateComment,
  useDeleteComment,
  useToggleCommentLike,
} from "@/hooks/useComments";
import { useAuthStore } from "@/store/useAuthStore";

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

export default function CommentsSection({
  contentId,
  allowComments = true,
  postCreatorId,
}) {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  const [text, setText] = useState("");
  const [replyTo, setReplyTo] = useState(null);
  const [replyText, setReplyText] = useState("");

  const { data, isLoading } = useComments(contentId);
  const create = useCreateComment(contentId);
  const del = useDeleteComment(contentId);
  const like = useToggleCommentLike(contentId);

  const comments = data?.comments || [];
  const total = data?.total || 0;

  const canModerate = (comment) => {
    if (!user) return false;
    if (user.role === "admin") return true;
    if (String(user._id) === String(comment.user?._id)) return true;
    if (
      postCreatorId &&
      String(user._id) === String(postCreatorId)
    )
      return true;
    return false;
  };

  const submitTop = (e) => {
    e.preventDefault();
    const clean = text.trim();
    if (!clean) return;
    if (!isAuthenticated) {
      navigate("/signup?role=fan");
      return;
    }
    create.mutate(
      { text: clean, parentId: null },
      { onSuccess: () => setText("") }
    );
  };

  const submitReply = (parentId) => {
    const clean = replyText.trim();
    if (!clean) return;
    if (!isAuthenticated) {
      navigate("/signup?role=fan");
      return;
    }
    create.mutate(
      { text: clean, parentId },
      {
        onSuccess: () => {
          setReplyText("");
          setReplyTo(null);
        },
      }
    );
  };

  if (!allowComments) {
    return (
      <div className="rounded-3xl border border-white/10 bg-black p-6 text-center text-sm text-zinc-500">
        Comments are turned off for this post.
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-black">
      <div className="flex items-center gap-3 border-b border-white/10 p-5">
        <MessageCircle size={18} className="text-yellow-400" />
        <h3 className="text-base font-black">
          Comments{total ? ` · ${total}` : ""}
        </h3>
      </div>

      <form onSubmit={submitTop} className="flex items-end gap-3 p-5">
        <div className="flex-1">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={2}
            maxLength={1000}
            placeholder={
              isAuthenticated
                ? "Add a comment..."
                : "Sign up to join the conversation"
            }
            className="w-full resize-none rounded-2xl bg-zinc-900 border border-white/10 px-4 py-3 text-sm outline-none focus:border-yellow-500/60"
          />
          {text.length > 800 && (
            <p className="mt-1 text-right text-xs text-zinc-500">
              {1000 - text.length} left
            </p>
          )}
        </div>
        <button
          type="submit"
          disabled={!text.trim() || create.isPending}
          className="shrink-0 inline-flex items-center gap-2 rounded-2xl bg-yellow-500 px-5 py-3 text-sm font-black text-black hover:bg-yellow-400 disabled:opacity-60 transition"
        >
          {create.isPending && !replyTo ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <Send size={16} />
          )}
          Post
        </button>
      </form>

      <div className="divide-y divide-white/5 border-t border-white/5">
        {isLoading ? (
          <div className="flex items-center justify-center p-8 text-zinc-500">
            <Loader2 size={18} className="animate-spin" />
          </div>
        ) : comments.length === 0 ? (
          <div className="p-8 text-center text-sm text-zinc-500">
            No comments yet. Be the first to say something.
          </div>
        ) : (
          comments.map((c) => (
            <div key={c._id} className="p-5">
              <CommentItem
                comment={c}
                canModerate={canModerate(c)}
                onLike={() => {
                  if (!isAuthenticated) {
                    navigate("/signup?role=fan");
                    return;
                  }
                  like.mutate(c._id);
                }}
                onDelete={() => del.mutate(c._id)}
                onReply={() => {
                  setReplyTo(replyTo === c._id ? null : c._id);
                  setReplyText("");
                }}
              />

              {replyTo === c._id && (
                <div className="mt-3 ml-12 flex items-end gap-2">
                  <textarea
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    rows={2}
                    maxLength={1000}
                    placeholder={`Reply to ${c.user?.name || "user"}...`}
                    className="flex-1 resize-none rounded-xl bg-zinc-900 border border-white/10 px-3 py-2 text-sm outline-none focus:border-yellow-500/60"
                  />
                  <button
                    onClick={() => submitReply(c._id)}
                    disabled={!replyText.trim() || create.isPending}
                    className="shrink-0 inline-flex items-center gap-1 rounded-xl bg-yellow-500 px-3 py-2 text-xs font-black text-black hover:bg-yellow-400 disabled:opacity-60 transition"
                  >
                    <Send size={14} />
                    Reply
                  </button>
                </div>
              )}

              {(c.replies || []).length > 0 && (
                <div className="mt-4 ml-12 space-y-4 border-l border-white/5 pl-5">
                  {c.replies.map((r) => (
                    <CommentItem
                      key={r._id}
                      comment={r}
                      isReply
                      canModerate={canModerate(r)}
                      onLike={() => {
                        if (!isAuthenticated) {
                          navigate("/signup?role=fan");
                          return;
                        }
                        like.mutate(r._id);
                      }}
                      onDelete={() => del.mutate(r._id)}
                    />
                  ))}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function CommentItem({
  comment,
  isReply = false,
  canModerate,
  onLike,
  onDelete,
  onReply,
}) {
  const author = comment.user || {};
  const isCreator = author.role === "creator";

  return (
    <div className="flex gap-3">
      <img
        src={
          author.profileImage ||
          `https://ui-avatars.com/api/?name=${encodeURIComponent(
            author.name || "U"
          )}&background=eab308&color=000`
        }
        alt={author.name || ""}
        className="h-9 w-9 shrink-0 rounded-full object-cover"
      />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm font-bold truncate">
            {author.name || "Anonymous"}
          </span>
          {isCreator && (
            <span className="text-[10px] font-black uppercase tracking-wider text-yellow-400">
              Creator
            </span>
          )}
          <span className="text-xs text-zinc-500">
            {formatTime(comment.createdAt)}
          </span>
        </div>
        <p className="mt-1 text-sm text-zinc-200 whitespace-pre-wrap break-words">
          {comment.text}
        </p>
        <div className="mt-2 flex items-center gap-4 text-xs text-zinc-500">
          <button
            onClick={onLike}
            className={`inline-flex items-center gap-1 transition ${
              comment.likedByMe
                ? "text-red-400"
                : "hover:text-zinc-300"
            }`}
          >
            <Heart
              size={14}
              className={comment.likedByMe ? "fill-current" : ""}
            />
            {comment.likeCount || 0}
          </button>
          {!isReply && onReply && (
            <button
              onClick={onReply}
              className="inline-flex items-center gap-1 hover:text-zinc-300 transition"
            >
              <CornerDownRight size={14} />
              Reply
            </button>
          )}
          {canModerate && (
            <button
              onClick={onDelete}
              className="inline-flex items-center gap-1 hover:text-red-400 transition"
            >
              <Trash2 size={14} />
              Delete
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
