import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Radio, Trash2 } from "lucide-react";

import {
  useAdminLive,
  useCurrentAdminLive,
  useAdminLiveStats,
  useCreateAdminLive,
  useEndAdminLive,
  useDeleteAdminLive,
} from "@/hooks/useAdmin";

import LiveStats from "./components/LiveStats";
import StreamCard from "./components/StreamCard";
import CreateLiveModal from "./components/CreateLiveModal";
import EndStreamModal from "./components/EndStreamModal";

export default function AdminLive() {
  const navigate = useNavigate();

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEndModal, setShowEndModal] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const { data: streamsRes, isLoading } = useAdminLive();
  const { data: liveRes } = useCurrentAdminLive();
  const { data: statsRes } = useAdminLiveStats();

  const deleteLive = useDeleteAdminLive();
  const createLive = useCreateAdminLive();
  const endLive = useEndAdminLive();

  const streams = streamsRes?.sessions || [];
  const liveStream = liveRes?.session || null;

  const stats = statsRes?.stats || {
    totalStreams: 0,
    totalViews: 0,
    totalTips: 0,
    followersWatching: 0,
  };

  const handleCreate = (payload) => {
    createLive.mutate(payload, {
      onSuccess: (res) => {
        const session = res.session || res.data?.session;
        navigate(`/admin/live/room/${session._id}`);
      },
    });
  };

  const handleEnd = () => {
    if (!liveStream?._id) return;
    endLive.mutate(liveStream._id, {
      onSuccess: () => setShowEndModal(false),
    });
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget?._id) return;
    deleteLive.mutate(deleteTarget._id, {
      onSuccess: () => setDeleteTarget(null),
    });
  };

  if (isLoading) {
    return (
      <div className="p-20 text-center text-zinc-500">
        Loading live studio...
      </div>
    );
  }

  return (
    <>
      <div className="space-y-10">
        {/* HEADER */}
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-6">
          <div>
            <p className="uppercase tracking-[.3em] text-xs font-black text-red-500 flex items-center gap-2">
              <Radio size={14} />
              ADMIN STUDIO
            </p>
            <h1 className="text-6xl font-black mt-3">Official Live</h1>
            <p className="text-zinc-500 mt-4 max-w-3xl">
              Broadcast official announcements, premieres and exclusive live
              events.
            </p>
          </div>

          <button
            onClick={() => setShowCreateModal(true)}
            className="rounded-2xl bg-yellow-500 hover:bg-yellow-400 px-8 py-4 text-black font-black transition-colors"
          >
            Go Live
          </button>
        </div>

        {/* STATS */}
        <LiveStats stats={stats} />

        {/* CURRENT LIVE */}
        {liveStream && (
          <motion.div
            whileHover={{
              scale: 1.005,
              boxShadow: "0 0 40px rgba(239, 68, 68, 0.2)",
            }}
            transition={{ type: "spring", stiffness: 240, damping: 24 }}
            className="rounded-[34px] bg-gradient-to-r from-red-600/10 to-yellow-500/10 border border-red-500/30 p-8"
          >
            <div className="flex flex-col xl:flex-row justify-between gap-8">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-2 text-xs font-black tracking-widest">
                  <div className="h-2 w-2 rounded-full bg-white animate-ping" />
                  LIVE NOW
                </span>
                <h2 className="text-5xl font-black mt-6">
                  {liveStream.title}
                </h2>
                <p className="text-zinc-400 mt-4">
                  {liveStream.description ||
                    "Official Bryson Tyler livestream."}
                </p>
              </div>

              <div className="flex flex-col gap-4 xl:w-72">
                <button
                  onClick={() =>
                    navigate(`/admin/live/room/${liveStream._id}`)
                  }
                  className="rounded-2xl bg-yellow-500 hover:bg-yellow-400 py-4 font-black text-black transition-colors"
                >
                  Enter Studio
                </button>
                <button
                  onClick={() => setShowEndModal(true)}
                  className="rounded-2xl border border-red-500 text-red-400 hover:bg-red-500 hover:text-white py-4 font-black transition-colors"
                >
                  End Stream
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* STREAMS */}
        <div>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-black">Previous Streams</h2>
            <span className="text-zinc-500">{streams.length} Streams</span>
          </div>

          {streams.length === 0 ? (
            <div className="rounded-[34px] bg-zinc-900 border border-white/5 p-20 text-center">
              <Radio
                size={70}
                className="mx-auto text-red-500 mb-8"
              />
              <h3 className="text-4xl font-black">No Streams Yet</h3>
              <p className="text-zinc-500 mt-5">
                Start your first official live broadcast.
              </p>
            </div>
          ) : (
            <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-7">
              {streams.map((stream) => (
                <StreamCard
                  key={stream._id}
                  stream={stream}
                  onView={() =>
                    navigate(`/admin/live/room/${stream._id}`)
                  }
                  onDelete={() => setDeleteTarget(stream)}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <CreateLiveModal
        open={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onCreate={handleCreate}
      />

      <EndStreamModal
        open={showEndModal}
        stream={liveStream}
        loading={endLive.isPending}
        onCancel={() => setShowEndModal(false)}
        onConfirm={handleEnd}
      />

      {/* Delete Confirmation */}
      {deleteTarget && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 backdrop-blur-sm p-6">
          <div className="w-full max-w-lg rounded-3xl border border-red-500/30 bg-[#0b0b0b] p-8 shadow-[0_0_40px_rgba(239,68,68,0.15)]">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-red-500/10 text-red-400 p-3">
                <Trash2 size={22} />
              </div>
              <h2 className="text-2xl font-black">Delete Stream</h2>
            </div>

            <p className="mt-5 text-zinc-400">
              Delete the stream{" "}
              <span className="text-white font-bold">
                "{deleteTarget.title}"
              </span>
              ? This cannot be undone. Any chat history or viewer data tied
              to it will be removed.
            </p>

            <div className="flex justify-end gap-4 mt-8">
              <button
                onClick={() => setDeleteTarget(null)}
                className="rounded-2xl border border-white/10 px-6 py-3 hover:border-white/30 transition-colors"
              >
                Cancel
              </button>

              <button
                onClick={handleConfirmDelete}
                disabled={deleteLive.isPending}
                className="rounded-2xl bg-red-500 px-6 py-3 font-black text-white disabled:opacity-40 hover:bg-red-400 transition-colors"
              >
                {deleteLive.isPending ? "Deleting..." : "Delete Stream"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
