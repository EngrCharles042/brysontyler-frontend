import { useAuthStore } from "@/store/useAuthStore";
import {
  ShieldCheck,
  Clock3,
  AlertTriangle,
  Globe,
  ExternalLink,
  FileCheck2,
  Camera,
  Timer,
  Rocket,
  Radio,
  CircleDollarSign,
} from "lucide-react";
import { motion } from "framer-motion";
import { useKYCStatus, useRestartKYC } from "@/hooks/useKYC";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const BADGES = {
  approved: {
    text: "Verified",
    color: "text-green-400 bg-green-500/10 border-green-500/20",
    icon: ShieldCheck,
  },
  active: {
    text: "Verified",
    color: "text-green-400 bg-green-500/10 border-green-500/20",
    icon: ShieldCheck,
  },
  pending: {
    text: "Pending Review",
    color: "text-yellow-400 bg-yellow-500/10 border-yellow-500/20",
    icon: Clock3,
  },
  rejected: {
    text: "Rejected",
    color: "text-red-400 bg-red-500/10 border-red-500/20",
    icon: AlertTriangle,
  },
  not_started: {
    text: "Not Started",
    color: "text-zinc-400 bg-zinc-800 border-zinc-700",
    icon: Globe,
  },
};

export default function IdentityDocsPage() {
  const navigate = useNavigate();

  const user = useAuthStore((state) => state.user);
  const setUser = useAuthStore((state) => state.setUser);

  const diditFromUser = user?.didit;

  const localStatus = (diditFromUser?.status || "not_started")
    .toLowerCase()
    .replace(/\s+/g, "_");

  const { data: kycData } = useKYCStatus({
    poll: localStatus === "pending",
  });

  useEffect(() => {
    if (!kycData || !user) return;

    const next = {
      ...user,
      didit: kycData.didit ?? user.didit,
      isKYCVerified: kycData.isKYCVerified ?? user.isKYCVerified,
      kycStatus: kycData.kycStatus ?? user.kycStatus,
      creatorApplication:
        kycData.creatorApplication ?? user.creatorApplication,
      creatorApproval:
        kycData.creatorApproval ?? user.creatorApproval,
    };

    const changed =
      next.didit?.status !== user.didit?.status ||
      next.isKYCVerified !== user.isKYCVerified ||
      next.kycStatus !== user.kycStatus;

    if (changed) {
      setUser(next);
    }
  }, [kycData]);

  const didit = kycData?.didit ?? diditFromUser;
  const creatorApp =
    kycData?.creatorApplication ?? user?.creatorApplication;

  const { mutate: restartVerification, isPending } = useRestartKYC();

  const diditStatus = (didit?.status || "not_started")
    .toLowerCase()
    .replace(/\s+/g, "_");

  const creatorStatus = (
    (kycData?.creatorApproval?.status ??
      user?.creatorApproval?.status) ||
    "pending"
  ).toLowerCase();

  const isVerified =
    diditStatus === "approved" ||
    diditStatus === "active" ||
    creatorStatus === "approved";

  const badge = BADGES[diditStatus] || BADGES.not_started;
  const BadgeIcon = badge.icon;

  const handleStartVerification = () => {
    restartVerification(
      {
        callback: `${window.location.origin}/dashboard/settings/identity-docs`,
      },
      {
        onSuccess: ({ verificationUrl }) => {
          window.location.href = verificationUrl;
        },
        onError: (err) => {
          console.error(err);
          toast.error(
            err?.message || "Unable to start verification. Check your DIDIT workflow."
          );
        },
      }
    );
  };

  return (
    <div className="space-y-8">

      <div>

        <p className="text-yellow-400 uppercase tracking-[.3em] text-xs font-black">
          Verification
        </p>

        <h1 className="text-3xl sm:text-4xl font-black mt-2">
          Identity Center
        </h1>

        <p className="text-zinc-500 mt-3">
          View your creator verification and identity status.
        </p>

      </div>

      {/* STATUS */}

      <motion.div
        whileHover={{
          borderColor: "rgb(234,179,8)",
          boxShadow: "0 24px 60px -20px rgba(234,179,8,0.35)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="rounded-3xl border border-white/5 bg-zinc-900 p-8"
      >

        <div className="flex flex-col sm:flex-row gap-5 sm:justify-between sm:items-center">

          <div>

            <h2 className="text-2xl font-black">
              Verification Status
            </h2>

            <p className="text-zinc-500 mt-2">
              Current DIDIT verification
            </p>

          </div>

          <div
            className={`flex items-center gap-2 rounded-full border px-5 py-2 font-bold ${badge.color}`}
          >

            <BadgeIcon size={18} />

            {badge.text}

          </div>

        </div>

      </motion.div>

      {/* VERIFIED STATE */}

      {isVerified ? (

        <motion.div
          whileHover={{
            borderColor: "rgb(34,197,94)",
            boxShadow: "0 24px 60px -20px rgba(34,197,94,0.35)",
          }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="rounded-3xl border border-green-500/20 bg-gradient-to-br from-green-500/10 to-black p-8"
        >

          <div className="flex items-start gap-4">

            <div className="w-14 h-14 rounded-2xl bg-green-500/10 text-green-400 flex items-center justify-center shrink-0">
              <ShieldCheck size={24} />
            </div>

            <div className="flex-1 min-w-0">

              <h3 className="text-xl font-black">
                You're verified
              </h3>

              <p className="text-zinc-400 mt-2 leading-7">
                Your identity has been confirmed. You can now accept
                payments, go live, and unlock the full creator toolkit.
              </p>

              <div className="grid sm:grid-cols-3 gap-3 mt-6">

                <NextStep
                  icon={<Rocket size={18} />}
                  label="Overview"
                  onClick={() => navigate("/dashboard")}
                />

                <NextStep
                  icon={<Radio size={18} />}
                  label="Go Live"
                  onClick={() => navigate("/dashboard/live")}
                />

                <NextStep
                  icon={<CircleDollarSign size={18} />}
                  label="Wallet"
                  onClick={() => navigate("/dashboard/wallet")}
                />

              </div>

            </div>

          </div>

        </motion.div>

      ) : (

        /* EXPLAINER + CTA */

        <motion.div
          whileHover={{
            borderColor: "rgb(234,179,8)",
            boxShadow: "0 24px 60px -20px rgba(234,179,8,0.35)",
          }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="rounded-3xl border border-white/5 bg-zinc-900 p-8"
        >

          <h3 className="text-xl font-black">
            What to prepare
          </h3>

          <p className="text-zinc-500 mt-2">
            Verification is powered by DIDIT and takes about two minutes.
          </p>

          <div className="grid sm:grid-cols-3 gap-4 mt-6">

            <Step
              icon={<FileCheck2 size={22} />}
              title="Government ID"
              desc="Passport, driver's license, or national ID — front and back."
            />

            <Step
              icon={<Camera size={22} />}
              title="Live selfie"
              desc="A quick photo on your webcam or phone to match your ID."
            />

            <Step
              icon={<Timer size={22} />}
              title="Two minutes"
              desc="Most creators finish in under two minutes."
            />

          </div>

          <div className="flex justify-end mt-8">

            <button
              disabled={isPending}
              onClick={handleStartVerification}
              className="rounded-2xl bg-yellow-500 hover:bg-yellow-400 disabled:opacity-60 px-6 py-3 font-black text-black transition"
            >
              {isPending
                ? "Opening..."
                : diditStatus === "pending"
                  ? "Resume Verification"
                  : diditStatus === "rejected"
                    ? "Retry Verification"
                    : "Start Verification"}
            </button>

          </div>

        </motion.div>

      )}

      {/* CREATOR INFO */}

      <div className="grid md:grid-cols-2 gap-6">

        <motion.div
          whileHover={{
            borderColor: "rgb(234,179,8)",
            boxShadow: "0 24px 60px -20px rgba(234,179,8,0.35)",
          }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="group rounded-3xl bg-zinc-900 border border-white/5 p-7"
        >

          <p className="text-xs uppercase tracking-widest text-zinc-500 font-bold transition-colors group-hover:text-yellow-400">
            Stage Name
          </p>

          <h3 className="text-2xl font-black mt-3 text-white break-words">
            {creatorApp?.stageName || "—"}
          </h3>

        </motion.div>

        <motion.div
          whileHover={{
            borderColor: "rgb(234,179,8)",
            boxShadow: "0 24px 60px -20px rgba(234,179,8,0.35)",
          }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="group rounded-3xl bg-zinc-900 border border-white/5 p-7"
        >

          <p className="text-xs uppercase tracking-widest text-zinc-500 font-bold transition-colors group-hover:text-yellow-400">
            Category
          </p>

          <h3 className="text-2xl font-black mt-3 text-white break-words">
            {creatorApp?.category || "—"}
          </h3>

        </motion.div>

      </div>

      <div className="rounded-3xl border border-white/5 bg-zinc-900 p-8">

        <h2 className="text-xl font-black mb-6">
          Submitted Social Links
        </h2>

        <div className="space-y-4">

          {creatorApp?.socialLinks?.filter(Boolean).length ? (

            creatorApp.socialLinks.filter(Boolean).map((link, index) => (

              <a
                key={index}
                href={link}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-2xl bg-black/40 px-5 py-4 hover:bg-black/60 transition"
              >

                <span className="truncate">
                  {link}
                </span>

                <ExternalLink size={18} className="shrink-0 ml-3" />

              </a>

            ))

          ) : (

            <p className="text-zinc-500">
              No social links submitted.
            </p>

          )}

        </div>

      </div>

    </div>
  );
}

function Step({ icon, title, desc }) {
  return (
    <div className="rounded-2xl bg-black/40 border border-white/5 p-5">

      <div className="w-10 h-10 rounded-xl bg-yellow-500/10 text-yellow-400 flex items-center justify-center">
        {icon}
      </div>

      <h4 className="font-bold mt-4">
        {title}
      </h4>

      <p className="text-sm text-zinc-500 mt-2 leading-6">
        {desc}
      </p>

    </div>
  );
}

function NextStep({ icon, label, onClick }) {
  return (
    <button
      onClick={onClick}
      className="rounded-2xl bg-black/40 border border-white/5 hover:border-yellow-500 transition py-4 flex items-center justify-center gap-2 font-bold"
    >
      {icon}
      {label}
    </button>
  );
}
