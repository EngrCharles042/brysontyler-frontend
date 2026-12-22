import { motion } from "framer-motion";
import { ArrowRight, Loader2, Sparkles } from "lucide-react";
import { useRouter } from "@/compat/navigation";
import { usePublicCreators, usePublicLive } from "@/hooks/usePublic";
import CreatorCard from "./CreatorCard";
import { useMemo } from "react";

export default function FeaturedCreators() {
  const { push } = useRouter();
  const { data: creatorsRes, isLoading } = usePublicCreators(6);
  const { data: liveRes } = usePublicLive();

  const liveCreatorIds = useMemo(() => {
    const ids = new Set();
    (liveRes?.sessions || []).forEach((s) => {
      const id = s.creatorId?._id || s.creatorId;
      if (id) ids.add(String(id));
    });
    return ids;
  }, [liveRes]);

  const creators = creatorsRes?.creators || [];

  if (!isLoading && creators.length === 0) return null;

  return (
    <section className="relative py-20 lg:py-28 bg-black overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(250,204,21,.06),transparent_60%)]" />
      <div className="absolute -left-40 top-20 w-[500px] h-[500px] rounded-full bg-yellow-500/10 blur-[180px]" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14"
        >
          <div>
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-300 text-xs font-black uppercase tracking-[0.28em]">
              <Sparkles size={14} />
              Featured
            </span>

            <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-black leading-tight">
              Meet Our{" "}
              <span className="bg-gradient-to-r from-yellow-300 via-yellow-500 to-amber-600 bg-clip-text text-transparent">
                Creators
              </span>
            </h2>

            <p className="mt-4 text-zinc-400 max-w-xl leading-7">
              Hand-picked creators ready to share exclusive content, live streams,
              and private experiences.
            </p>
          </div>

          <button
            onClick={() => push("/creators")}
            className="inline-flex items-center gap-2 self-start sm:self-auto px-6 py-3 rounded-2xl border border-white/10 bg-white/5 hover:border-yellow-400 hover:text-yellow-400 transition-all font-bold text-sm"
          >
            View All Creators
            <ArrowRight size={16} />
          </button>
        </motion.div>

        {isLoading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="animate-spin text-yellow-400" size={32} />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {creators.map((creator) => {
              const slug =
                creator.stageName || creator.name || creator._id;
              return (
                <CreatorCard
                  key={creator._id}
                  {...creator}
                  isLive={liveCreatorIds.has(String(creator._id))}
                  onClick={() => push(`/profile/${encodeURIComponent(slug)}`)}
                  onSubscribe={() => push(`/profile/${encodeURIComponent(slug)}`)}
                />
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
