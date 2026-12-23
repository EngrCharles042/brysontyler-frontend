import {
  Crown,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Loader2 } from "lucide-react";
import {
  useMembership,
} from "@/hooks/useMembership";
import {
  useCreateMembership,
} from "@/hooks/usePayment";
import { useAuthStore } from "@/store/useAuthStore";
import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import { motion } from "framer-motion";
import PaymentMethodModal from "@/components/modals/PaymentMethodModal";
export default function FanMembershipPage() {
 const user = useAuthStore((state) => state.user);
const navigate = useNavigate();
const [searchParams, setSearchParams] = useSearchParams();
const [loadingPlan, setLoadingPlan] = useState(null);
const vipRef = useRef(null);
const eliteRef = useRef(null);
const highlightPlan = searchParams.get("plan")?.toUpperCase();

const [showPaymentModal, setShowPaymentModal] =
    useState(false);

const [selectedPlan, setSelectedPlan] =
    useState(null);

const {
  mutate: buyMembership,
  isPending: isCreatingPayment,
} = useCreateMembership();
 const {
    data,
    isLoading,
} = useMembership();



const membership =
    data?.membership ||
    user?.membership ||
    {};

const currentPlan =
    membership?.plan || "FREE";

const status =
    currentPlan === "FREE"
        ? "active"
        : membership?.status || "active";

const expiry =
    membership?.endDate;

useEffect(() => {
    if (!highlightPlan) return;
    const target =
        highlightPlan === "VIP" ? vipRef.current :
        highlightPlan === "ELITE" ? eliteRef.current : null;
    if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    const timer = setTimeout(() => {
        const next = new URLSearchParams(searchParams);
        next.delete("plan");
        setSearchParams(next, { replace: true });
    }, 2500);
    return () => clearTimeout(timer);
}, [highlightPlan]);

const handleMembership = (plan) => {
    setSelectedPlan(plan);
    setShowPaymentModal(true);
};


const handleContinuePayment = (provider) => {
    buyMembership(
        {
            plan: selectedPlan,
            provider,
        },
        {
           onSuccess: ({ payment }) => {
    setShowPaymentModal(false);

    if (provider === "chain2pay" && payment.invoiceUrl) {
        window.location.href = payment.invoiceUrl;
        return;
    }

    if (provider === "paxum") {
        navigate(`/dashboard/payment/card/${payment._id}`);
    } else if (provider === "bank_transfer") {
        navigate(`/dashboard/payment/bank/${payment._id}`);
    } else {
        navigate(`/dashboard/payment/${payment._id}`);
    }
},
           onError: (err) => {
    toast.error(err.message || "Payment failed. Please try again.");
},
        }
    );
};
if (isLoading) {

    return (

        <div className="flex justify-center py-20">

            Loading Membership...

        </div>

    );

}
  return (
    <div className="space-y-8">

      {/* HEADER */}

      <div className="flex justify-between items-end">

        <div>

          <p className="uppercase tracking-[.3em] text-xs text-yellow-400 font-black">
            Membership
          </p>

          <h1 className="text-3xl font-black mt-3">
            My Membership
          </h1>

          <p className="text-zinc-500 mt-3">
            Unlock premium creators and exclusive experiences.
          </p>

        </div>

      </div>

      {/* CURRENT PLAN */}

      <section className="rounded-[34px] border border-yellow-500/20 bg-gradient-to-br from-yellow-500/10 to-black p-6">

    <div className="flex justify-between items-center">

        <div>

            <p className="uppercase tracking-[.3em] text-xs text-yellow-400 font-black">
                Current Membership
            </p>

            <h2 className="text-5xl font-black mt-4">
                {currentPlan}
            </h2>

            <div className="mt-5 flex items-center gap-3">

                <span
                    className={`px-4 py-2 rounded-full text-xs font-black uppercase ${
                        status === "active"
                            ? "bg-green-500/10 text-green-400"
                            : "bg-red-500/10 text-red-400"
                    }`}
                >
                    {status}
                </span>

            </div>

            {expiry && (

                <p className="mt-5 text-zinc-500">

                    Renews on{" "}

                    {new Date(expiry).toLocaleDateString()}

                </p>

            )}

        </div>

        <div className="h-24 w-24 rounded-3xl bg-yellow-500/10 flex items-center justify-center">

            <Crown
                size={48}
                className="text-yellow-400"
            />

        </div>

    </div>

      </section>

      {/* PLANS */}

<div className="grid xl:grid-cols-3 gap-6">
        {/* FREE */}

        <motion.div
          whileHover={
            currentPlan === "FREE"
              ? undefined
              : {
                  y: -8,
                  borderColor: "rgb(234,179,8)",
                  boxShadow: "0 24px 60px -20px rgba(234,179,8,0.35)",
                }
          }
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="rounded-[28px] border border-white/5 bg-zinc-900 p-8"
        >

          <h2 className="text-3xl font-black">

            FREE

          </h2>

          <h3 className="text-3xl font-black mt-6">

            $0

          </h3>

          <p className="text-zinc-500 mt-2">

            Forever

          </p>
<div className="space-y-3 mt-6">

  <Feature text="Preview Bryson Tyler vlog videos" />

  <Feature text="Browse selected creator profiles" />

  <Feature text="Access public livestreams" />

</div>

          <button
            disabled
            className="mt-6 w-full rounded-2xl bg-zinc-800 py-3 font-black"
          >

            {currentPlan === "FREE"
    ? "Current Plan"
    : "Downgrade"}

          </button>

        </motion.div>

        {/* VIP */}

        <motion.div
          ref={vipRef}
          whileHover={
            currentPlan === "VIP"
              ? undefined
              : {
                  y: -8,
                  borderColor: "rgb(234,179,8)",
                  boxShadow: "0 24px 60px -20px rgba(234,179,8,0.35)",
                }
          }
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="relative rounded-[32px] border border-white/5 bg-zinc-900 p-8"
        >
          {highlightPlan === "VIP" && (
            <>
              <span className="absolute -top-3 left-6 inline-flex items-center gap-1.5 rounded-full bg-yellow-400 px-3 py-1 text-[10px] font-black uppercase tracking-[0.25em] text-black shadow-lg">
                <Sparkles size={12} />
                Your Pick
              </span>
              <span className="pointer-events-none absolute -inset-0.5 rounded-[32px] border-2 border-yellow-400 animate-pulse" />
            </>
          )}

          <div className="flex justify-between">

            <h2 className="text-3xl font-black">

              {currentPlan === "VIP"
    ? "Current Plan"
    : currentPlan === "ELITE"
    ? "Downgrade to VIP"
    : "Upgrade to VIP"}

            </h2>

            <motion.div
              animate={{ y: [0, -4, 0], rotate: [0, 8, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            >
              <Sparkles className="text-yellow-400" />
            </motion.div>

          </div>

          <h3 className="text-5xl font-black mt-6">

            $14.99

          </h3>

          <p className="text-zinc-500 mt-2">

            per month

          </p>

        <div className="space-y-5 mt-10">

  <Feature text="Access the premium Bryson Tyler vlog library" />

  <Feature text="View every creator profile" />

  <Feature text="Message any creator" />

  <Feature text="Verified Fan badge" />

  <Feature text="Join all livestreams" />

</div>

     <motion.button
whileHover={{ scale: currentPlan === "VIP" ? 1 : 1.02 }}
whileTap={{ scale: currentPlan === "VIP" ? 1 : 0.97 }}
disabled={loadingPlan !== null || currentPlan === "VIP"}
  onClick={() => handleMembership("VIP")}
  className="mt-10 w-full rounded-2xl bg-white text-black py-4 font-black hover:bg-yellow-500 transition-colors disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:bg-white flex items-center justify-center gap-2"
>
{loadingPlan === "VIP" ? (
      <>
      <Loader2 className="animate-spin" size={18} />
      Creating Payment...
    </>
  ) : currentPlan === "VIP" ? (
    "Current Plan"
  ) : (
    "Upgrade"
  )}
</motion.button>

        </motion.div>

        {/* ELITE */}

        <motion.div
          ref={eliteRef}
          whileHover={
            currentPlan === "ELITE"
              ? undefined
              : {
                  y: -8,
                  borderColor: "rgb(234,179,8)",
                  boxShadow: "0 24px 60px -20px rgba(234,179,8,0.35)",
                }
          }
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="relative rounded-[32px] border border-white/5 bg-zinc-900 p-8"
        >
          {highlightPlan === "ELITE" && (
            <>
              <span className="absolute -top-3 left-6 inline-flex items-center gap-1.5 rounded-full bg-yellow-400 px-3 py-1 text-[10px] font-black uppercase tracking-[0.25em] text-black shadow-lg">
                <Sparkles size={12} />
                Your Pick
              </span>
              <span className="pointer-events-none absolute -inset-0.5 rounded-[32px] border-2 border-yellow-400 animate-pulse" />
            </>
          )}

          <h2 className="text-3xl font-black">

            {currentPlan === "ELITE"
    ? "Current Plan"
    : "Upgrade to ELITE"}

          </h2>

          <h3 className="text-5xl font-black mt-6">

            $29.99

          </h3>

          <p className="text-zinc-500 mt-2">

            per month

          </p>

          <div className="space-y-5 mt-10">

  <Feature text="Everything included in VIP" />

  <Feature text="Unlimited access to every Bryson Tyler vlog" />

  <Feature text="Video call participating creators" />

  <Feature text="Access every creator profile" />

  <Feature text="Elite Member badge" />

</div>

         <motion.button
whileHover={{ scale: currentPlan === "ELITE" ? 1 : 1.02 }}
whileTap={{ scale: currentPlan === "ELITE" ? 1 : 0.97 }}
disabled={loadingPlan !== null || currentPlan === "ELITE"}
    onClick={() => handleMembership("ELITE")}
                className="mt-10 w-full rounded-2xl bg-white text-black py-4 font-black hover:bg-yellow-500 transition-colors disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:bg-white flex items-center justify-center gap-2"

>
{loadingPlan === "ELITE" ? (
      <>
      <Loader2 className="animate-spin" size={18} />
      Creating Payment...
    </>
  ) : currentPlan === "ELITE" ? (
    "Current Plan"
  ) : (
    "Upgrade"
  )}</motion.button>

        </motion.div>

      </div>

      {/* BENEFITS */}

      {/* BENEFITS */}

<section className="rounded-[34px] bg-zinc-900 border border-white/5 p-6">

  <h2 className="text-2xl font-black">
    Your Membership Benefits
  </h2>

  <p className="text-zinc-500 mt-2">
    Everything currently available with your {currentPlan} membership.
  </p>

  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">

    {currentPlan === "FREE" && (
      <>
        <Benefit
          title="Gallery Previews"
          desc="Watch short previews of Bryson Tyler vlog videos before upgrading."
        />

        <Benefit
          title="Creator Discovery"
          desc="Browse selected creator profiles and discover new talent."
        />

        <Benefit
          title="Live Streams"
          desc="Join public livestreams and interact with the community."
        />
      </>
    )}

    {currentPlan === "VIP" && (
      <>
        <Benefit
          title="Bryson Tyler Gallery"
          desc="Unlock a large collection of premium Bryson Tyler vlog videos."
        />

        <Benefit
          title="All Creator Profiles"
          desc="View every creator profile available on the platform."
        />

        <Benefit
          title="Creator Messaging"
          desc="Message any creator directly inside the platform."
        />

        <Benefit
          title="Verified Fan"
          desc="Receive a Verified Fan badge on your account."
        />

        <Benefit
          title="Livestream Access"
          desc="Watch creator livestreams and exclusive broadcasts."
        />
      </>
    )}

    {currentPlan === "ELITE" && (
      <>
        <Benefit
          title="Complete Video Library"
          desc="Unlimited access to every Bryson Tyler vlog and future releases."
        />

        <Benefit
          title="Video Calls"
          desc="Start one-on-one video sessions with participating creators."
        />

        <Benefit
          title="All Creator Profiles"
          desc="Browse every creator profile without restrictions."
        />

        <Benefit
          title="Livestream Access"
          desc="Access every livestream, including premium broadcasts."
        />

        <Benefit
          title="Elite Priority"
          desc="Highest priority support and exclusive member-only experiences."
        />

        <Benefit
          title="Verified Elite"
          desc="Display the Elite member badge across the platform."
        />
      </>
    )}

  </div>

</section>
<PaymentMethodModal
  open={showPaymentModal}
  onClose={() => setShowPaymentModal(false)}
  onConfirm={handleContinuePayment}
  isLoading={isCreatingPayment}
/>
    </div>
  );
}

function Feature({ text }) {
  return (
    <div className="flex items-center gap-3">

      <CheckCircle2
        size={18}
        className="text-green-400"
      />

      <span>{text}</span>

    </div>
  );
}

function Benefit({
  title,
  desc,
}) {
  return (
    <div className="rounded-3xl bg-black/30 p-6">

      <ShieldCheck
        className="text-yellow-400"
      />

      <h3 className="font-black mt-5">

        {title}

      </h3>

      <p className="text-zinc-500 mt-3">

        {desc}

      </p>

    </div>
  );
}