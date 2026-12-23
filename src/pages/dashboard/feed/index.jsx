import { useState } from "react";
import { Loader2, Users } from "lucide-react";
import { useCommunityFeed } from "@/hooks/useCommunity";
import { useAuthStore } from "@/store/useAuthStore";
import StatusComposer from "@/components/StatusComposer";
import StatusPost from "@/components/StatusPost";

export default function DashboardFeedPage() {
  const user = useAuthStore((s) => s.user);
  const [page, setPage] = useState(1);
  const { data, isLoading } = useCommunityFeed(page);

  const posts = data?.posts || [];
  const totalPages = Math.max(1, Math.ceil((data?.total || 0) / 20));

  return (
    <div className="p-5 sm:p-8 lg:p-10 text-white max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-black">Your feed</h1>
        <p className="text-zinc-400 mt-1 text-sm">
          Updates from the creators you follow.
        </p>
      </div>

      {user?.role === "creator" && (
        <div className="mb-8">
          <StatusComposer />
        </div>
      )}

      {isLoading ? (
        <div className="flex items-center justify-center py-16">
          <Loader2 className="animate-spin text-yellow-400" />
        </div>
      ) : posts.length === 0 ? (
        <EmptyFeed />
      ) : (
        <div className="space-y-5">
          {posts.map((p) => (
            <StatusPost key={p._id} post={p} />
          ))}
          {totalPages > 1 && (
            <div className="flex items-center justify-between pt-4 text-xs text-zinc-500">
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
  );
}

function EmptyFeed() {
  return (
    <div className="rounded-3xl border border-white/10 bg-black p-10 text-center">
      <Users className="mx-auto text-zinc-700" size={40} />
      <h3 className="mt-4 text-xl font-black">No posts yet</h3>
      <p className="mt-2 text-sm text-zinc-500 max-w-sm mx-auto">
        Follow creators to see their updates here. Browse the{" "}
        <a href="/creators" className="text-yellow-400 hover:underline">
          creators page
        </a>{" "}
        to get started.
      </p>
    </div>
  );
}
