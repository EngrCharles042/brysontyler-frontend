import { useEffect, useMemo, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import {
  Search as SearchIcon,
  Loader2,
  Film,
  Image as ImageIcon,
  Eye,
  CheckCircle2,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "@/compat/Image";
import SeoHead from "@/components/SeoHead";
import { usePublicSearch, usePublicCategories } from "@/hooks/usePublic";

const MEDIA_TYPES = [
  { label: "All", value: "all" },
  { label: "Videos", value: "video", icon: Film },
  { label: "Images", value: "image", icon: ImageIcon },
];

const formatViews = (n) => {
  if (!n) return "0";
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
  return `${n}`;
};

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const [query, setQuery] = useState(searchParams.get("q") || "");
  const activeCategory = searchParams.get("category") || "All";
  const activeMedia = searchParams.get("mediaType") || "all";
  const debouncedQ = useDebounce(query, 300);

  useEffect(() => {
    const next = new URLSearchParams(searchParams);
    if (debouncedQ) next.set("q", debouncedQ);
    else next.delete("q");
    setSearchParams(next, { replace: true });
  }, [debouncedQ]);

  const searchArgs = useMemo(
    () => ({
      q: debouncedQ,
      category: activeCategory,
      mediaType: activeMedia,
    }),
    [debouncedQ, activeCategory, activeMedia]
  );

  const { data: res, isLoading, isFetching } = usePublicSearch(searchArgs);
  const { data: catRes } = usePublicCategories();

  const content = res?.content || [];
  const categories = ["All", ...(catRes?.categories || [])];

  const setCategory = (c) => {
    const next = new URLSearchParams(searchParams);
    if (c === "All") next.delete("category");
    else next.set("category", c);
    setSearchParams(next, { replace: true });
  };

  const setMedia = (m) => {
    const next = new URLSearchParams(searchParams);
    if (m === "all") next.delete("mediaType");
    else next.set("mediaType", m);
    setSearchParams(next, { replace: true });
  };

  const openContent = (c) => {
    const creator = c.creatorId || {};
    const slug =
      creator.creatorApplication?.stageName ||
      creator.name ||
      creator._id;
    if (slug) navigate(`/profile/${encodeURIComponent(slug)}`);
  };

  return (
    <>
      <SeoHead
        title="Search"
        description="Search videos, images, and creators on Bryson Tyler."
      />
      <Navbar />
      <main className="min-h-screen bg-[#020202] text-white pt-28 pb-24 px-5 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col gap-3">
            <span className="text-yellow-400 text-[10px] font-black uppercase tracking-[0.25em]">
              Discover
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
              Search Content
            </h1>
            <p className="text-zinc-500 max-w-xl">
              Find premium videos, image sets, and exclusive creator drops.
            </p>
          </div>

          <div className="mt-10 relative">
            <SearchIcon
              className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-500"
              size={20}
            />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search titles, descriptions, or tags..."
              className="w-full rounded-2xl border border-white/10 bg-zinc-900 pl-14 pr-6 py-5 text-base text-white placeholder-zinc-600 outline-none focus:border-yellow-500/50 transition-all"
            />
            {isFetching && !isLoading && (
              <Loader2
                className="absolute right-5 top-1/2 -translate-y-1/2 animate-spin text-yellow-400"
                size={20}
              />
            )}
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {MEDIA_TYPES.map((m) => {
              const Icon = m.icon;
              const active = activeMedia === m.value;
              return (
                <button
                  key={m.value}
                  onClick={() => setMedia(m.value)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
                    active
                      ? "border-yellow-400 bg-yellow-400 text-black"
                      : "border-white/10 bg-white/5 text-zinc-400 hover:border-white/20 hover:text-white"
                  }`}
                >
                  {Icon && <Icon size={14} />}
                  {m.label}
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {categories.map((c) => {
              const active = activeCategory === c;
              return (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`rounded-full border px-4 py-2 text-xs font-bold transition-all ${
                    active
                      ? "border-yellow-500/50 bg-yellow-500/10 text-yellow-300"
                      : "border-white/10 bg-transparent text-zinc-500 hover:border-white/20 hover:text-white"
                  }`}
                >
                  {c}
                </button>
              );
            })}
          </div>

          <div className="mt-10">
            {isLoading ? (
              <div className="flex justify-center py-24">
                <Loader2 className="animate-spin text-yellow-400" size={32} />
              </div>
            ) : content.length === 0 ? (
              <div className="flex flex-col items-center py-24 text-center border border-dashed border-zinc-800 rounded-3xl">
                <SearchIcon size={40} className="text-zinc-700 mb-5" />
                <h3 className="text-xl font-black">No results</h3>
                <p className="text-zinc-500 mt-2 max-w-sm">
                  Try a different search, swap the media type, or pick another
                  category.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {content.map((c) => (
                  <ContentCard key={c._id} content={c} onOpen={openContent} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

function ContentCard({ content, onOpen }) {
  const creator = content.creatorId || {};
  const name =
    creator.creatorApplication?.stageName || creator.name || "Creator";
  const cover =
    content.thumbnail ||
    content.images?.[0]?.url ||
    creator.profileImage ||
    "/images/placeholder-cover.jpg";

  return (
    <button
      onClick={() => onOpen(content)}
      className="group text-left relative overflow-hidden rounded-[22px] border border-white/10 bg-zinc-900 hover:border-yellow-400/50 transition-all"
    >
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={cover}
          alt={content.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

        <div className="absolute top-3 left-3 flex gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-black/60 backdrop-blur-xl px-2.5 py-1 text-[10px] font-black uppercase tracking-widest">
            {content.mediaType === "image" ? (
              <ImageIcon size={11} />
            ) : (
              <Film size={11} />
            )}
            {content.mediaType === "image" ? "Image" : "Video"}
          </span>

          {content.membership && content.membership !== "free" && (
            <span className="rounded-full bg-yellow-400/90 text-black px-2.5 py-1 text-[10px] font-black uppercase tracking-widest">
              {content.membership}
            </span>
          )}
        </div>

        <div className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/60 backdrop-blur-xl px-2.5 py-1 text-[10px] text-zinc-300">
          <Eye size={11} />
          {formatViews(content.views)}
        </div>
      </div>

      <div className="p-4 space-y-2">
        <h3 className="text-sm font-black line-clamp-2 min-h-[2.5rem]">
          {content.title}
        </h3>
        <div className="flex items-center gap-1.5 text-xs text-zinc-400">
          <CheckCircle2
            size={13}
            className="text-sky-400 fill-sky-400 shrink-0"
          />
          <span className="truncate">{name}</span>
        </div>
        {content.category && (
          <span className="inline-block rounded-full bg-white/5 px-2.5 py-0.5 text-[10px] text-zinc-400 uppercase tracking-wider">
            {content.category}
          </span>
        )}
      </div>
    </button>
  );
}

function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}
