import { motion } from "framer-motion";
import { Play, ArrowRight, Radio, Bell, Calendar } from "lucide-react";
import { toast } from "react-toastify";
import { useRouter } from "@/compat/navigation";
import { usePublicLive } from "@/hooks/usePublic";
import { useAuthStore } from "@/store/useAuthStore";
import { usePush } from "@/hooks/usePush";

const fmtElapsed = (start) => {
  if (!start) return "LIVE";
  const diffMs = Date.now() - new Date(start).getTime();
  const mins = Math.max(0, Math.floor(diffMs / 60000));
  if (mins < 60) return `${mins} min${mins === 1 ? "" : "s"}`;
  const hrs = Math.floor(mins / 60);
  return `${hrs}h ${mins % 60}m`;
};

const fmtScheduled = (date, time) => {
  if (!date) return "Scheduled";
  const d = new Date(date);
  const dayLabel = d.toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
  return time ? `${dayLabel} • ${time}` : dayLabel;
};

const creatorLabel = (s) =>
  s?.creatorId?.creatorApplication?.stageName ||
  s?.creatorId?.name ||
  "Creator";

function LiveStreamCard({ session, onOpen }) {
  const viewers = session.viewers || session.totalViews || 0;
  return (
    <button
      onClick={() => onOpen(session)}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-900 text-left transition hover:border-red-500/60"
    >
      <div className="relative aspect-video bg-gradient-to-br from-zinc-800 via-black to-zinc-900">
        {session.thumbnail ? (
          <img
            src={session.thumbnail}
            alt={session.title}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-yellow-400">
              <Play size={28} fill="black" className="ml-1 text-black" />
            </div>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        <div className="absolute left-4 top-4 flex items-center gap-2">
          <span className="flex items-center gap-1.5 rounded-full bg-red-600 px-3 py-1 text-[10px] font-black uppercase tracking-widest">
            <Radio size={10} />
            Live
          </span>
          <span className="rounded-full bg-black/60 px-3 py-1 text-[10px] font-semibold text-white backdrop-blur-sm">
            {viewers} watching
          </span>
        </div>

        <div className="absolute inset-x-0 bottom-0 p-4">
          <h3 className="line-clamp-2 text-base font-black text-white">
            {session.title || "Untitled Live"}
          </h3>
          <p className="mt-1 text-xs text-zinc-300">
            {creatorLabel(session)} • {fmtElapsed(session.startedAt || session.createdAt)}
          </p>
        </div>
      </div>
    </button>
  );
}

function UpcomingRow({ session, onOpenCreator }) {
  return (
    <button
      onClick={() => onOpenCreator(session)}
      className="group flex w-full items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-left transition hover:border-yellow-400/40 hover:bg-white/[0.06]"
    >
      <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-yellow-400/10 text-yellow-400">
        <Calendar size={20} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-bold text-white">
          {session.title || "Upcoming live"}
        </p>
        <p className="mt-0.5 truncate text-xs text-zinc-400">
          {creatorLabel(session)} • {fmtScheduled(session.scheduledDate, session.scheduledTime)}
        </p>
      </div>
      <ArrowRight
        size={16}
        className="flex-shrink-0 text-zinc-500 transition group-hover:translate-x-0.5 group-hover:text-yellow-400"
      />
    </button>
  );
}

export default function LiveSection() {
  const { push } = useRouter();
  const user = useAuthStore((s) => s.user);
  const { data: liveRes } = usePublicLive();
  const sessions = liveRes?.sessions || [];
  const upcoming = liveRes?.upcoming || [];
  const hasLive = sessions.length > 0;

  const { supported, subscribed, busy, subscribe } = usePush();

  const handleNotify = async () => {
    if (!user) {
      push("/signup?role=fan");
      return;
    }
    if (!supported) {
      toast.info("Push notifications aren't supported on this device.");
      return;
    }
    if (subscribed) {
      toast.success("You're already set to get live alerts.");
      return;
    }
    try {
      await subscribe();
      toast.success("You'll be notified when creators go live.");
    } catch (err) {
      toast.error(err?.message || "Couldn't enable notifications.");
    }
  };

  const openSession = (s) => push(`/live/${s._id}`);
  const openCreator = (s) => {
    const name =
      s?.creatorId?.creatorApplication?.stageName ||
      s?.creatorId?.name;
    if (name) push(`/profile/${encodeURIComponent(name)}`);
    else push("/creators");
  };

  return (
    <section className="relative overflow-hidden bg-[#090909] py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(239,68,68,.06),transparent_60%)]" />
      <div className="absolute left-0 top-0 h-[400px] w-[400px] rounded-full bg-red-500/10 blur-[180px]" />
      <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-yellow-500/10 blur-[180px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-red-500/20 bg-red-500/10 px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.3em] text-red-400">
              <Radio size={12} className={hasLive ? "animate-pulse" : ""} />
              {hasLive ? `${sessions.length} Live Now` : "Live Soon"}
            </div>
            <h2 className="mt-5 text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              Exclusive
              <span className="block bg-gradient-to-r from-red-400 via-red-500 to-yellow-500 bg-clip-text text-transparent">
                Private Streams
              </span>
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-400">
              {hasLive
                ? "Jump into a live broadcast — chat in real time, tip creators, and unlock private experiences."
                : "No one is streaming right now. Get notified the moment a creator goes live."}
            </p>
          </div>

          {hasLive && (
            <button
              onClick={() => push("/all-streams")}
              className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-bold text-white transition hover:border-red-500/50 hover:bg-white/10"
            >
              View all streams
              <ArrowRight size={16} />
            </button>
          )}
        </motion.div>

        {hasLive ? (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {sessions.slice(0, 6).map((s) => (
              <LiveStreamCard key={s._id} session={s} onOpen={openSession} />
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 grid gap-6 lg:grid-cols-2"
          >
            <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-zinc-900 via-black to-zinc-900 p-8">
              <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-yellow-500/15 blur-3xl" />
              <div className="relative">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-400/10 text-yellow-400">
                  <Bell size={26} />
                </div>
                <h3 className="mt-6 text-2xl font-black">
                  Never miss a stream
                </h3>
                <p className="mt-3 text-sm leading-6 text-zinc-400">
                  Enable alerts and we'll ping you the moment one of your
                  favorite creators goes live.
                </p>
                <button
                  onClick={handleNotify}
                  disabled={busy}
                  className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-red-500 to-yellow-500 px-6 py-3 text-sm font-black text-black transition hover:scale-[1.02] disabled:opacity-60"
                >
                  <Bell size={16} />
                  {!user
                    ? "Sign up for alerts"
                    : subscribed
                      ? "Alerts enabled"
                      : busy
                        ? "Enabling…"
                        : "Notify me when live"}
                </button>
              </div>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-zinc-900/60 p-8">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-black">Upcoming streams</h3>
                <button
                  onClick={() => push("/all-streams")}
                  className="text-xs font-bold text-zinc-400 hover:text-white"
                >
                  View schedule
                </button>
              </div>

              {upcoming.length ? (
                <div className="mt-5 space-y-3">
                  {upcoming.slice(0, 4).map((s) => (
                    <UpcomingRow
                      key={s._id}
                      session={s}
                      onOpenCreator={openCreator}
                    />
                  ))}
                </div>
              ) : (
                <div className="mt-6 rounded-2xl border border-dashed border-white/10 p-6 text-center">
                  <Calendar className="mx-auto mb-3 text-zinc-500" size={22} />
                  <p className="text-sm text-zinc-400">
                    Nothing on the schedule yet. Follow your favorite creators
                    so you catch their next stream.
                  </p>
                  <button
                    onClick={() => push("/creators")}
                    className="mt-4 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold text-white hover:bg-white/10"
                  >
                    Browse creators
                    <ArrowRight size={14} />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
