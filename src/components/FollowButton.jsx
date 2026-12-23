import { Heart, Check, Loader2 } from "lucide-react";
import { toast } from "react-toastify";
import { useRouter } from "@/compat/navigation";
import { useAuthStore } from "@/store/useAuthStore";
import { useFollowStatus, useToggleFollow } from "@/hooks/useFollow";

export default function FollowButton({
  creatorId,
  size = "md",
  className = "",
  onChange,
}) {
  const { push } = useRouter();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const user = useAuthStore((s) => s.user);

  const { data: statusRes } = useFollowStatus(creatorId);
  const { mutate: toggle, isPending } = useToggleFollow(creatorId);

  const following = !!statusRes?.following;
  const disabled = !creatorId || isPending || user?._id === creatorId;

  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-5 py-2.5 text-sm",
    lg: "px-6 py-3 text-sm",
  };

  const handleClick = (e) => {
    e.stopPropagation();
    if (!isAuthenticated) {
      push("/signup?role=fan");
      return;
    }
    toggle(following, {
      onSuccess: (res) => {
        onChange?.(!!res?.following);
        toast.success(res?.following ? "Following" : "Unfollowed");
      },
      onError: () => toast.error("Something went wrong. Try again."),
    });
  };

  return (
    <button
      onClick={handleClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-black uppercase tracking-wider transition-all ${
        following
          ? "bg-white/10 border border-white/20 text-white hover:bg-red-500/20 hover:border-red-500/40 hover:text-red-300"
          : "bg-yellow-400 text-black hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(250,204,21,0.4)]"
      } ${sizes[size]} ${disabled ? "opacity-60 cursor-not-allowed" : ""} ${className}`}
    >
      {isPending ? (
        <Loader2 size={14} className="animate-spin" />
      ) : following ? (
        <Check size={14} />
      ) : (
        <Heart size={14} />
      )}
      {following ? "Following" : "Follow"}
    </button>
  );
}
