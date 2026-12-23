import { useState } from "react";
import {
  Eye,
  Search,
  ArrowLeft,
  AlertCircle,
  Loader2,
  Radio,
} from "lucide-react";
import Image from "@/compat/Image";
import { useRouter } from "@/compat/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SeoHead from "@/components/SeoHead";
import { usePublicLive } from "@/hooks/usePublic";
import { useAuthStore } from "@/store/useAuthStore";

const formatViewers = (n) => {
  if (n == null) return "0";
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
  return `${n}`;
};

export default function ViewAllStreams() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [visibleCount, setVisibleCount] = useState(8);
  const { data: liveRes, isLoading } = usePublicLive();
  const user = useAuthStore((state) => state.user);

  const streams = (liveRes?.sessions || []).map((s) => {
    const creator = s.creatorId || {};
    return {
      id: s._id,
      name:
        creator.creatorApplication?.stageName ||
        creator.name ||
        "Creator",
      title: s.title,
      image:
        s.thumbnail ||
        creator.profileImage ||
        "/images/placeholder-cover.jpg",
      viewers: s.viewers ?? s.totalViews ?? 0,
    };
  });

  const filteredStreams = streams.filter((stream) =>
    stream.name.toLowerCase().includes(search.toLowerCase())
  );

  const displayedStreams = filteredStreams.slice(0, visibleCount);
  const hasMore = visibleCount < filteredStreams.length;

  const openStream = (id) => {
    if (!user) {
      router.push("/signup?role=fan");
      return;
    }
    router.push(`/live/${id}`);
  };

  return (
    <>
      <SeoHead
        title="Live Now"
        description="See every creator streaming live right now on Bryson Tyler."
      />
      <Navbar />

      <main className="min-h-screen bg-[#020202] text-white py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-zinc-500 hover:text-white transition-all mb-10 text-[10px] font-black uppercase tracking-[0.2em]"
          >
            <ArrowLeft size={14} />
            Go Back
          </button>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div className="space-y-1">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter uppercase">
                Live
              </h1>

              <p className="text-zinc-500 font-medium tracking-wide">
                {isLoading
                  ? "Loading streams..."
                  : streams.length
                  ? `${streams.length} active premium broadcast${streams.length === 1 ? "" : "s"}`
                  : "No streams are live right now"}
              </p>
            </div>

            <div className="flex gap-3 w-full md:w-auto">
              <div className="relative flex-1 md:w-72">
                <Search
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600"
                  size={16}
                />

                <input
                  placeholder="Search by name..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setVisibleCount(8);
                  }}
                  className="w-full bg-[#0a0a0a] border border-white/[0.08] rounded-full py-4 pl-12 pr-6 text-xs font-bold outline-none focus:border-red-600 transition-all placeholder:text-zinc-700"
                />
              </div>
            </div>
          </div>

          {isLoading ? (
            <div className="flex justify-center py-24">
              <Loader2 className="animate-spin text-red-500" size={32} />
            </div>
          ) : filteredStreams.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {displayedStreams.map((stream) => (
                  <div
                    key={stream.id}
                    onClick={() => openStream(stream.id)}
                    className="group aspect-[4/3] bg-zinc-900 relative overflow-hidden border border-white/[0.05] transition-all hover:-translate-y-1 hover:border-red-600/50 cursor-pointer rounded-2xl"
                  >
                    <Image
                      src={stream.image}
                      alt={stream.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#020202] via-black/20 to-transparent p-6 flex flex-col justify-end">
                      <span className="px-3 py-1 bg-red-600 rounded-full text-[9px] font-black uppercase tracking-[0.25em] w-fit">
                        LIVE NOW
                      </span>

                      <h3 className="mt-4 text-xl font-black truncate">
                        {stream.name}
                      </h3>

                      {stream.title && (
                        <p className="mt-1 text-xs text-zinc-300 truncate">
                          {stream.title}
                        </p>
                      )}

                      <div className="flex items-center gap-2 text-xs text-zinc-400 mt-2">
                        <Eye size={14} className="text-red-500" />
                        {formatViewers(stream.viewers)} watching
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openStream(stream.id);
                        }}
                        className="mt-6 w-full rounded-xl bg-yellow-500 hover:bg-yellow-400 text-black font-black py-3 transition"
                      >
                        Join Stream
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {hasMore && (
                <div className="mt-20 flex justify-center">
                  <button
                    onClick={() =>
                      setVisibleCount((prev) => prev + 4)
                    }
                    className="px-12 py-4 bg-white text-black font-black text-[10px] uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all rounded-full"
                  >
                    Load More
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-32 text-center border border-dashed border-zinc-800 rounded-3xl">
              {streams.length === 0 ? (
                <Radio size={48} className="text-zinc-800 mb-6" />
              ) : (
                <AlertCircle size={48} className="text-zinc-800 mb-6" />
              )}

              <h3 className="text-xl font-black uppercase tracking-tight">
                {streams.length === 0
                  ? "Nobody is live right now"
                  : "No streams found"}
              </h3>

              <p className="text-zinc-500 text-sm mt-2 max-w-sm">
                {streams.length === 0
                  ? "Check back soon or follow your favorite creators to get notified when they go live."
                  : "Try adjusting your search terms to find what you're looking for."}
              </p>

              {search && (
                <button
                  onClick={() => {
                    setSearch("");
                    setVisibleCount(8);
                  }}
                  className="mt-8 text-red-500 hover:text-white font-bold text-xs uppercase tracking-widest underline"
                >
                  Clear Search
                </button>
              )}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
