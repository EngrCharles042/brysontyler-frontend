import {
  X,
  Crown,
  Play,
  Lock,
  CheckCircle,
  Image as ImageIcon,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useCreateSubscription } from "@/hooks/usePayment";
import { useCreatorr } from "@/hooks/useFan";
import { useState } from "react";
import PaymentMethodModal from "@/components/modals/PaymentMethodModal";


export default function CreatorPreviewModal({
  creator,
  subscriptions,
  onClose,
}) {
  if (!creator) return null;

  const navigate = useNavigate();

  const {
    data,
    isLoading,
  } = useCreatorr(creator?._id);

  const [selectedPreview, setSelectedPreview] =
    useState(null);

  const [showPaymentModal, setShowPaymentModal] =
    useState(false);

  const [isCreatingPayment, setIsCreatingPayment] =
    useState(false);

  const fullCreator =
    data?.creator || creator;

  console.log(
    "Creator Data:",
    fullCreator
  );

  /*
  ==========================================
  CREATOR CONTENT
  ==========================================
  */

  const previews =
    fullCreator.contents || [];

  /*
  ==========================================
  SUBSCRIPTION
  ==========================================
  */

  const {
    mutateAsync,
    isPending,
  } = useCreateSubscription();

  /*
  ==========================================
  PAYMENT
  ==========================================
  */

  const handleContinuePayment = async (provider) => {
    try {
      setIsCreatingPayment(true);

      const res = await mutateAsync({
        creatorId: creator._id,
        provider,
      });

      setShowPaymentModal(false);

      if (provider === "wallet") {
        toast.success("Subscribed! Wallet charged.");
        onClose?.();
        return;
      }

      if (provider === "chain2pay") {
        const checkoutUrl =
          res.payment?.invoiceUrl || res.checkout?.checkout_url;
        if (checkoutUrl) {
          window.location.href = checkoutUrl;
          return;
        }
      }

      // Temporarily disabled — uncomment when Paxum/Bank Transfer are re-enabled.
      // if (provider === "paxum") {
      //   navigate(`/dashboard/payment/card/${res.payment._id}`);
      // } else if (provider === "bank_transfer") {
      //   navigate(`/dashboard/payment/bank/${res.payment._id}`);
      // } else {
      //   navigate(`/dashboard/payment/${res.payment._id}`);
      // }
    } catch (err) {
      console.error(err);
      toast.error(err.message || "Payment failed. Please try again.");
    } finally {
      setIsCreatingPayment(false);
    }
  };

  /*
  ==========================================
  ALREADY SUBSCRIBED
  ==========================================
  */

  const alreadySubscribed =
    subscriptions?.some(
      (sub) =>
        sub.creatorId?._id ===
          fullCreator._id &&
        sub.status === "active"
    );

  /*
  ==========================================
  LOADING
  ==========================================
  */

  if (isLoading) {
    return (
      <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80">
        <div className="text-white">
          Loading creator...
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-lg flex items-center justify-center p-6">

      <div className="w-full max-w-6xl max-h-[90vh] overflow-y-auto rounded-3xl bg-zinc-950 border border-yellow-500/20">

        {/* =====================================
            HEADER
        ===================================== */}

        <div className="relative">

          <div className="h-60 overflow-hidden rounded-t-3xl">

            {fullCreator.coverImage ? (
              <img
                src={
                  fullCreator.coverImage
                }
                alt={`${fullCreator.name} cover`}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-r from-yellow-500/20 via-black to-black" />
            )}

            <div className="absolute inset-0 bg-black/40" />

          </div>

          <button
            onClick={onClose}
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-black/70 hover:bg-black flex items-center justify-center"
          >
            <X />
          </button>

          <div className="absolute bottom-[-45px] left-10">

            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-zinc-950 bg-zinc-800">

              {fullCreator.profileImage ? (
                <img
                  src={
                    fullCreator.profileImage
                  }
                  alt={fullCreator.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-yellow-500 text-black text-4xl font-black">
                  {fullCreator.name
                    ?.split(" ")
                    .map(
                      (n) => n[0]
                    )
                    .join("")
                    .slice(0, 2)}
                </div>
              )}

            </div>

          </div>

        </div>

        {/* =====================================
            CREATOR DETAILS
        ===================================== */}

        <div className="pt-20 px-10 pb-10">

          <div className="flex flex-wrap justify-between gap-8">

            <div>

              <h2 className="text-4xl font-black">
                {
                  fullCreator.stageName ||
                  fullCreator.name
                }
              </h2>

              <p className="text-zinc-500 mt-2">
                @{fullCreator.username}
              </p>

              <p className="mt-6 text-zinc-300 max-w-2xl">
                {fullCreator.bio}
              </p>

            </div>

            <div className="text-right">

              <div className="flex items-center gap-2 justify-end text-yellow-400">
                <Crown size={18} />
                Premium Creator
              </div>

              <h2 className="text-5xl font-black mt-3">
                ${fullCreator.subscriptionPrice}
              </h2>

              <p className="text-zinc-500">
                / month
              </p>

            </div>

          </div>

          {/* =====================================
              PREVIEW CONTENT
          ===================================== */}

          <div className="mt-14">

            <div className="flex items-center justify-between gap-4">

              <div>
                <h3 className="text-2xl font-black">
                  Preview Content
                </h3>

                <p className="text-zinc-500 mt-2">
                  Explore videos and images from this creator.
                </p>
              </div>

              <div className="text-sm text-zinc-500">
                {previews.length}{" "}
                {previews.length === 1
                  ? "item"
                  : "items"}
              </div>

            </div>

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 mt-6">

              {previews.length > 0 ? (

                previews.map(
                  (content) => {

                    const isImage =
                      content.mediaType ===
                      "image";

                    const mediaSrc =
                      isImage
                        ? content.fileUrl ||
                          content.thumbnail ||
                          content.images?.[0]
                            ?.url
                        : content.previewUrl ||
                          content.fileUrl;

                    return (
                      <div
                        key={
                          content._id
                        }
                        onClick={() =>
                          setSelectedPreview(
                            content
                          )
                        }
                        className="group cursor-pointer rounded-3xl overflow-hidden bg-zinc-900 border border-white/5 hover:border-yellow-500/40 transition-all duration-300"
                      >

                        {/* MEDIA */}

                        <div className="relative h-56 overflow-hidden bg-black">

                          {isImage ? (

                            <img
                              src={
                                mediaSrc
                              }
                              alt={
                                content.title
                              }
                              className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                            />

                          ) : (

                            <video
                              src={
                                mediaSrc
                              }
                              poster={
                                content.thumbnail
                              }
                              muted
                              loop
                              playsInline
                              preload="metadata"
                              onMouseEnter={(
                                e
                              ) =>
                                e.currentTarget
                                  .play()
                                  .catch(
                                    () => {}
                                  )
                              }
                              onMouseLeave={(
                                e
                              ) => {
                                e.currentTarget.pause();
                                e.currentTarget.currentTime = 0;
                              }}
                              className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                            />

                          )}

                          {/* DARK OVERLAY */}

                          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition flex items-center justify-center">

                            <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">

                              {isImage ? (

                                <ImageIcon
                                  size={30}
                                  className="text-white"
                                />

                              ) : (

                                <Play
                                  size={34}
                                  className="fill-white text-white ml-1"
                                />

                              )}

                            </div>

                          </div>

                          {/* MEDIA TYPE BADGE */}

                          <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-black/70 backdrop-blur text-xs font-black uppercase tracking-wider">

                            {isImage
                              ? "Image"
                              : "Video"}

                          </div>

                        </div>

                        {/* CONTENT INFO */}

                        <div className="p-5">

                          <h4 className="font-bold text-lg line-clamp-1">
                            {
                              content.title
                            }
                          </h4>

                          <p className="text-zinc-500 mt-2 text-sm line-clamp-2">
                            {
                              content.description
                            }
                          </p>

                        </div>

                      </div>
                    );
                  }
                )

              ) : (

                <div className="col-span-full text-center text-zinc-500 py-20">

                  No preview content available.

                </div>

              )}

            </div>

          </div>

          {/* =====================================
              FEATURES
          ===================================== */}

          <div className="grid md:grid-cols-3 gap-6 mt-14">

            <div className="rounded-2xl bg-zinc-900 p-6">

              <CheckCircle className="text-yellow-400" />

              <h4 className="font-bold mt-5">
                Premium Videos
              </h4>

            </div>

            <div className="rounded-2xl bg-zinc-900 p-6">

              <CheckCircle className="text-yellow-400" />

              <h4 className="font-bold mt-5">
                Premium Images
              </h4>

            </div>

            <div className="rounded-2xl bg-zinc-900 p-6">

              <CheckCircle className="text-yellow-400" />

              <h4 className="font-bold mt-5">
                Exclusive Posts
              </h4>

            </div>

          </div>

          {/* =====================================
              SUBSCRIBE
          ===================================== */}

          <div className="mt-16 flex justify-end">

            {alreadySubscribed ? (

              <button
                className="px-10 py-4 rounded-2xl bg-green-600 text-white font-black"
              >
                Already Subscribed
              </button>

            ) : (

              <button
                disabled={isPending}
                onClick={() =>
                  setShowPaymentModal(true)
                }
                className="px-10 py-4 rounded-2xl bg-yellow-500 hover:bg-yellow-400 text-black font-black flex items-center gap-3"
              >

                <Lock size={18} />

                {isPending
                  ? "Creating Payment..."
                  : `Subscribe for $${fullCreator.subscriptionPrice}/month`}

              </button>

            )}

          </div>

        </div>

      </div>

      {/* ==========================================
          CONTENT VIEWER
      ========================================== */}

      {selectedPreview && (

        <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-6">

          <div className="relative w-full max-w-5xl max-h-[90vh] rounded-3xl overflow-hidden bg-black">

            <button
              onClick={() =>
                setSelectedPreview(null)
              }
              className="absolute top-5 right-5 z-20 w-12 h-12 rounded-full bg-black/60 hover:bg-black flex items-center justify-center"
            >
              <X />
            </button>

            {/* IMAGE */}

            {selectedPreview.mediaType ===
            "image" ? (

              <div className="relative bg-black">

                <img
                  src={
                    selectedPreview.fileUrl ||
                    selectedPreview.thumbnail ||
                    selectedPreview.images?.[0]
                      ?.url
                  }
                  alt={
                    selectedPreview.title
                  }
                  className="w-full max-h-[80vh] object-contain"
                />

                {/* Watermark */}

                <div className="absolute inset-0 pointer-events-none overflow-hidden">

                  <div className="absolute bottom-[30px] -left-[300px] flex items-center gap-3 opacity-[.17] select-none whitespace-nowrap animate-[watermarkMove_18s_linear_infinite]">

                    <img
                      src="https://res.cloudinary.com/zy7u4nqi/image/upload/v1783268228/favicon2_tzcc8h.jpg"
                      alt="logo"
                      className="w-[42px] h-[42px] object-contain"
                    />

                    <span className="text-[30px] font-black tracking-[5px] text-white uppercase">
                      BRYSON TYLER
                    </span>

                  </div>

                </div>

              </div>

            ) : (

              /* VIDEO */

              <div className="relative">

                <video
                  src={
                    selectedPreview.fileUrl ||
                    selectedPreview.previewUrl
                  }
                  controls
                  autoPlay
                  playsInline
                  poster={
                    selectedPreview.thumbnail
                  }
                  className="w-full max-h-[80vh] bg-black"
                />

                {/* Watermark */}

                <div className="absolute inset-0 pointer-events-none overflow-hidden">

                  <div className="absolute bottom-[30px] -left-[300px] flex items-center gap-3 opacity-[.17] select-none whitespace-nowrap animate-[watermarkMove_18s_linear_infinite]">

                    <img
                      src="https://res.cloudinary.com/zy7u4nqi/image/upload/v1783268228/favicon2_tzcc8h.jpg"
                      alt="logo"
                      className="w-[42px] h-[42px] object-contain"
                    />

                    <span className="text-[30px] font-black tracking-[5px] text-white uppercase">
                      BRYSON TYLER
                    </span>

                  </div>

                </div>

              </div>

            )}

            {/* CONTENT INFO */}

            <div className="p-6 bg-zinc-950">

              <div className="flex items-center gap-3">

                {selectedPreview.mediaType ===
                "image" ? (
                  <ImageIcon
                    size={20}
                    className="text-yellow-400"
                  />
                ) : (
                  <Play
                    size={20}
                    className="text-yellow-400"
                  />
                )}

                <span className="text-xs uppercase tracking-widest text-yellow-400 font-black">
                  {selectedPreview.mediaType ===
                  "image"
                    ? "Image"
                    : "Video"}
                </span>

              </div>

              <h2 className="text-3xl font-black mt-3">
                {
                  selectedPreview.title
                }
              </h2>

              <p className="text-zinc-400 mt-4">
                {
                  selectedPreview.description
                }
              </p>

            </div>

          </div>

        </div>
      )}

      {/* ==========================================
          PAYMENT MODAL
      ========================================== */}

      <PaymentMethodModal
        open={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        onConfirm={handleContinuePayment}
        isLoading={isCreatingPayment}
        providers={["wallet", "chain2pay"]}
      />

    </div>
  );
}