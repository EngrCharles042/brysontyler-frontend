import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Search,
  Filter,
  Eye,
  CheckCircle2,
  XCircle,
  Clock3,
  User,
  PlayCircle,
  Archive,
  Globe,
  Trash2,
} from "lucide-react";

import {
  usePendingContent,
  useApproveContent,
  useRejectContent,
  useReviewedContent,
  useDeleteContent,
} from "@/hooks/useAdmin";

const HOVER = {
  scale: 1.02,
  boxShadow: "0 0 24px rgba(245, 158, 11, 0.15)",
  borderColor: "rgba(245, 158, 11, 0.4)",
};

const SPRING = { type: "spring", stiffness: 260, damping: 22 };

const REVIEW_FILTERS = [
  { value: "all", label: "All" },
  { value: "scheduled", label: "Approved" },
  { value: "published", label: "Published" },
  { value: "rejected", label: "Rejected" },
  { value: "changes_requested", label: "Changes Requested" },
];

function startOfToday() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

export default function ContentReviewPage() {
  const [searchParams] = useSearchParams();
  const creatorFilter = searchParams.get("creator");

  const [search, setSearch] = useState("");
  const [selectedContent, setSelectedContent] = useState(null);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");
  const [reviewFilter, setReviewFilter] = useState("all");
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState("");

  const { data, isLoading } = usePendingContent();
  const { data: reviewedData } = useReviewedContent();
  const approveMutation = useApproveContent();
  const rejectMutation = useRejectContent();
  const deleteMutation = useDeleteContent();

  const allPending = data?.content || [];
  const allReviewed = reviewedData?.content || [];

  const pendingContent = useMemo(() => {
    if (!creatorFilter) return allPending;
    return allPending.filter(
      (c) => String(c.creatorId?._id || c.creatorId) === creatorFilter
    );
  }, [allPending, creatorFilter]);

  const reviewedContent = useMemo(() => {
    if (!creatorFilter) return allReviewed;
    return allReviewed.filter(
      (c) => String(c.creatorId?._id || c.creatorId) === creatorFilter
    );
  }, [allReviewed, creatorFilter]);

  const filteredPending = useMemo(() => {
    const term = search.toLowerCase();
    return pendingContent.filter((item) => {
      if (!term) return true;
      return (
        item.title?.toLowerCase().includes(term) ||
        item.description?.toLowerCase().includes(term) ||
        item.category?.toLowerCase().includes(term) ||
        item.creatorId?.name?.toLowerCase().includes(term) ||
        item.creatorId?.creatorApplication?.stageName
          ?.toLowerCase()
          .includes(term)
      );
    });
  }, [pendingContent, search]);

  const filteredReviewed = useMemo(() => {
    if (reviewFilter === "all") return reviewedContent;
    return reviewedContent.filter((c) => c.status === reviewFilter);
  }, [reviewedContent, reviewFilter]);

  const approvedToday = useMemo(() => {
    const today = startOfToday();
    return reviewedContent.filter((c) => {
      if (!["scheduled", "published"].includes(c.status)) return false;
      if (!c.reviewedAt) return false;
      return new Date(c.reviewedAt) >= today;
    }).length;
  }, [reviewedContent]);

  const rejectedCount = useMemo(
    () => reviewedContent.filter((c) => c.status === "rejected").length,
    [reviewedContent]
  );

  const creatorLabel = useMemo(() => {
    if (!creatorFilter) return null;
    const match =
      pendingContent[0] || reviewedContent[0] || allPending[0] || allReviewed[0];
    const c = match?.creatorId;
    if (!c) return null;
    return c.creatorApplication?.stageName || c.name;
  }, [creatorFilter, pendingContent, reviewedContent, allPending, allReviewed]);

  useEffect(() => {
    if (!showFilterMenu) return;
    const close = () => setShowFilterMenu(false);
    window.addEventListener("click", close);
    return () => window.removeEventListener("click", close);
  }, [showFilterMenu]);

  if (isLoading) {
    return (
      <div className="py-40 text-center text-zinc-500">
        Loading pending content...
      </div>
    );
  }

  return (
    <>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-6">
          <div>
            <p className="uppercase tracking-[.3em] text-xs text-amber-500 font-black">
              Moderation
            </p>
            <h1 className="text-3xl sm:text-4xl font-black mt-3">Content Review</h1>
            <p className="text-zinc-500 mt-3">
              {creatorLabel
                ? `Showing uploads from ${creatorLabel}.`
                : "Review creator uploads before they become public."}
            </p>
          </div>

          <div className="rounded-2xl bg-amber-500 px-6 py-3 text-black font-black">
            {pendingContent.length} Pending
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          <Stat
            title="Pending"
            value={pendingContent.length}
            icon={Clock3}
            tone="amber"
          />
          <Stat
            title="Approved Today"
            value={approvedToday}
            icon={CheckCircle2}
            tone="green"
          />
          <Stat
            title="Rejected"
            value={rejectedCount}
            icon={XCircle}
            tone="red"
          />
          <Stat
            title="Total Reviewed"
            value={reviewedContent.length}
            icon={Archive}
            tone="zinc"
          />
        </div>

        {/* Search */}
        <div className="flex flex-col lg:flex-row gap-5">
          <div className="relative w-full lg:w-[420px]">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search uploads..."
              className="w-full rounded-2xl border border-white/5 bg-[#090909] py-3 pl-12 pr-4 outline-none focus:border-amber-500"
            />
          </div>

          <div className="relative">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowFilterMenu((v) => !v);
              }}
              className="rounded-2xl border border-white/10 bg-[#090909] px-6 py-3 hover:border-amber-500 flex items-center justify-center gap-2 transition-colors"
            >
              <Filter size={18} />
              Filters
              {reviewFilter !== "all" && (
                <span className="ml-1 rounded-full bg-amber-500 text-black text-[10px] font-black px-2 py-0.5">
                  {REVIEW_FILTERS.find((f) => f.value === reviewFilter)?.label}
                </span>
              )}
            </button>

            {showFilterMenu && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="absolute z-40 mt-2 w-56 rounded-2xl border border-white/10 bg-[#0b0b0b] p-2 shadow-xl"
              >
                <p className="px-3 pt-2 pb-1 text-[10px] uppercase tracking-widest text-zinc-500 font-bold">
                  Review History Status
                </p>
                {REVIEW_FILTERS.map((f) => (
                  <button
                    key={f.value}
                    onClick={() => {
                      setReviewFilter(f.value);
                      setShowFilterMenu(false);
                    }}
                    className={`w-full text-left rounded-xl px-3 py-2 text-sm transition-colors ${
                      reviewFilter === f.value
                        ? "bg-amber-500/10 text-amber-400"
                        : "hover:bg-white/5 text-zinc-300"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Pending Table */}
        <div className="overflow-x-auto rounded-3xl border border-white/5">
          <table className="w-full min-w-[950px]">
            <thead className="bg-[#090909]">
              <tr className="text-left text-xs uppercase tracking-widest text-zinc-500">
                <th className="p-5">Media</th>
                <th>Creator</th>
                <th>Category</th>
                <th>Access</th>
                <th>Uploaded</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filteredPending.map((video) => (
                <tr
                  key={video._id}
                  className="border-t border-white/5 transition-colors hover:bg-white/[0.02]"
                >
                  <td className="p-5">
                    <div className="flex items-center gap-4">
                      {video.thumbnail || video.poster ? (
                        <img
                          src={video.thumbnail || video.poster}
                          alt={video.title}
                          className="h-20 w-28 rounded-xl object-cover flex-shrink-0"
                        />
                      ) : video.mediaType === "image" ? (
                        <img
                          src={video.images?.[0]?.url || video.fileUrl}
                          alt={video.title}
                          className="h-20 w-28 rounded-xl object-cover flex-shrink-0"
                        />
                      ) : (
                        <video
                          src={video.fileUrl}
                          className="h-20 w-28 rounded-xl object-cover"
                          muted
                        />
                      )}
                      <div>
                        <h3 className="font-black">{video.title}</h3>
                        <p className="text-zinc-500 text-sm mt-1 capitalize">
                          {video.mediaType || "media"}
                          {video.duration ? ` · ${video.duration}s` : ""}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td>
                    {video.creatorId?.creatorApplication?.stageName ||
                      video.creatorId?.name ||
                      "-"}
                  </td>
                  <td>{video.category || "-"}</td>
                  <td>
                    {video.protection?.premium ? "PREMIUM" : "FREE"}
                  </td>
                  <td>
                    {new Date(video.createdAt).toLocaleDateString()}
                  </td>
                  <td>
                    <button
                      onClick={() => setSelectedContent(video)}
                      className="rounded-xl border border-white/10 p-3 hover:border-amber-500 transition"
                    >
                      <Eye size={18} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredPending.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="py-20 text-center text-zinc-500"
                  >
                    No pending uploads found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Review History */}
        <div className="mt-16">
          <div className="mb-8">
            <p className="uppercase tracking-[.3em] text-xs text-amber-500 font-black">
              Review History
            </p>
            <h2 className="text-3xl font-black mt-3">
              Approved & Rejected Content
            </h2>
            <p className="text-zinc-500 mt-2">
              Previously reviewed uploads.
              {reviewFilter !== "all" &&
                ` · Filtered by ${
                  REVIEW_FILTERS.find((f) => f.value === reviewFilter)?.label
                }`}
            </p>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-white/5">
            <table className="w-full min-w-[1100px]">
              <thead className="bg-[#090909]">
                <tr className="text-left text-xs uppercase tracking-widest text-zinc-500">
                  <th className="p-5">Media</th>
                  <th>Creator</th>
                  <th>Status</th>
                  <th>Reviewed</th>
                  <th>Moderator</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {filteredReviewed.map((video) => (
                  <tr
                    key={video._id}
                    className="border-t border-white/5 transition-colors hover:bg-white/[0.02]"
                  >
                    <td className="p-5">
                      <div className="flex items-center gap-4">
                        <img
                          src={
                            video.thumbnail ||
                            (video.mediaType === "image"
                              ? video.images?.[0]?.url || video.fileUrl
                              : null) ||
                            "https://placehold.co/400x250"
                          }
                          className="h-20 w-28 rounded-xl object-cover"
                        />
                        <div>
                          <h3 className="font-black">{video.title}</h3>
                          <p className="text-zinc-500 text-sm">
                            {video.category}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td>
                      {video.creatorId?.creatorApplication?.stageName ||
                        video.creatorId?.name}
                    </td>
                    <td>
                      <StatusPill status={video.status} />
                    </td>
                    <td>
                      {video.reviewedAt
                        ? new Date(video.reviewedAt).toLocaleString()
                        : "-"}
                    </td>
                    <td>{video.reviewedBy?.name || "-"}</td>
                    <td>
                      <button
                        onClick={() => setSelectedContent(video)}
                        className="rounded-xl border border-white/10 p-3 hover:border-amber-500"
                      >
                        <Eye size={18} />
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredReviewed.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="py-20 text-center text-zinc-500"
                    >
                      No reviewed content matches this filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {selectedContent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 lg:p-8">
          <div className="w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-[32px] border border-white/10 bg-[#0b0b0b]">
            {/* Preview */}
            <div className="relative">
              {selectedContent.mediaType === "image" ? (
                <img
                  src={
                    selectedContent.images?.[0]?.url ||
                    selectedContent.fileUrl ||
                    selectedContent.thumbnail ||
                    "https://placehold.co/1200x700"
                  }
                  alt={selectedContent.title}
                  className="w-full h-[420px] object-contain bg-black"
                />
              ) : selectedContent.fileUrl ? (
                <video
                  controls
                  preload="metadata"
                  className="w-full h-[420px] object-contain bg-black"
                  poster={selectedContent.thumbnail}
                >
                  <source src={selectedContent.fileUrl} type="video/mp4" />
                  <source
                    src={selectedContent.fileUrl}
                    type="video/quicktime"
                  />
                  Your browser does not support video playback.
                </video>
              ) : selectedContent.previewUrl ? (
                <video
                  controls
                  preload="metadata"
                  className="w-full h-[420px] object-contain bg-black"
                  poster={selectedContent.thumbnail}
                >
                  <source src={selectedContent.previewUrl} />
                </video>
              ) : (
                <img
                  src={
                    selectedContent.thumbnail ||
                    "https://placehold.co/1200x700"
                  }
                  className="w-full h-[420px] object-cover"
                  alt={selectedContent.title}
                />
              )}
            </div>

            <div className="p-6 lg:p-8">
              {/* Header */}
              <div className="flex flex-col lg:flex-row lg:justify-between gap-6">
                <div>
                  <h2 className="text-4xl font-black">
                    {selectedContent.title}
                  </h2>
                  <div className="flex flex-wrap gap-6 mt-5 text-zinc-400">
                    <span className="flex items-center gap-2">
                      <User size={16} />
                      {selectedContent.creatorId?.creatorApplication
                        ?.stageName || selectedContent.creatorId?.name}
                    </span>
                    <span>{selectedContent.category}</span>
                    <span>
                      {selectedContent.protection?.premium
                        ? "Premium"
                        : "Free"}
                    </span>
                    <StatusPill status={selectedContent.status} />
                  </div>
                </div>

                <button
                  onClick={() => setSelectedContent(null)}
                  className="self-start rounded-xl border border-white/10 p-3 hover:border-red-500"
                >
                  <XCircle size={28} />
                </button>
              </div>

              {/* Description */}
              <div className="mt-8">
                <h3 className="text-lg font-bold mb-4">Description</h3>
                <div className="rounded-2xl bg-black/30 p-6 text-zinc-300 leading-8">
                  {selectedContent.description ||
                    "No description provided."}
                </div>
              </div>

              {/* Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mt-10">
                <Info
                  title="Creator"
                  value={
                    selectedContent.creatorId?.creatorApplication
                      ?.stageName || selectedContent.creatorId?.name
                  }
                />
                <Info title="Category" value={selectedContent.category} />
                <Info
                  title="Membership"
                  value={selectedContent.membership}
                />
                <Info
                  title="Visibility"
                  value={selectedContent.visibility}
                />
                <Info
                  title="Media Type"
                  value={selectedContent.mediaType}
                />
                <Info
                  title="Status"
                  value={selectedContent.status?.replace(/_/g, " ")}
                />
                <Info
                  title="Duration"
                  value={
                    selectedContent.duration
                      ? `${selectedContent.duration} sec`
                      : "-"
                  }
                />
                <Info title="Views" value={selectedContent.views ?? 0} />
                <Info
                  title="Price"
                  value={`$${selectedContent.price || 0}`}
                />
                <Info
                  title="Uploaded"
                  value={
                    selectedContent.createdAt
                      ? new Date(
                          selectedContent.createdAt
                        ).toLocaleString()
                      : "-"
                  }
                />
                <Info
                  title="Release Date"
                  value={
                    selectedContent.releaseDate
                      ? new Date(
                          selectedContent.releaseDate
                        ).toLocaleDateString()
                      : "-"
                  }
                />
                <Info
                  title="Reviewed"
                  value={
                    selectedContent.reviewedAt
                      ? new Date(
                          selectedContent.reviewedAt
                        ).toLocaleString()
                      : "-"
                  }
                />
                <Info
                  title="Moderator"
                  value={selectedContent.reviewedBy?.name}
                />
              </div>

              {/* Tags */}
              <div className="mt-10">
                <h3 className="font-bold mb-4">Tags</h3>
                <div className="flex flex-wrap gap-3">
                  {selectedContent.tags?.length ? (
                    selectedContent.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-amber-500/10 border border-amber-500/30 px-4 py-2 text-sm text-amber-400"
                      >
                        #{tag}
                      </span>
                    ))
                  ) : (
                    <p className="text-zinc-500">No tags added.</p>
                  )}
                </div>
              </div>

              {/* Geo Blocking */}
              <GeoBlockingSection geo={selectedContent.geoBlocking} />

              {/* Media Files */}
              <div className="mt-10">
                <h3 className="font-bold mb-5">Media Files</h3>
                <div className="space-y-4">
                  {selectedContent.mediaType === "image" &&
                  selectedContent.images?.length ? (
                    selectedContent.images.map((img, i) => (
                      <a
                        key={img.storageKey || img.url || i}
                        href={img.url}
                        target="_blank"
                        rel="noreferrer"
                        className="block rounded-xl bg-black/30 p-4 hover:border-amber-500 border border-white/10 transition-colors"
                      >
                        Image {i + 1}
                      </a>
                    ))
                  ) : null}

                  {selectedContent.fileUrl && (
                    <a
                      href={selectedContent.fileUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="block rounded-xl bg-black/30 p-4 hover:border-amber-500 border border-white/10 transition-colors"
                    >
                      Original {selectedContent.mediaType === "image" ? "Image" : "Video"}
                    </a>
                  )}

                  {selectedContent.previewUrl && (
                    <a
                      href={selectedContent.previewUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="block rounded-xl bg-black/30 p-4 hover:border-amber-500 border border-white/10 transition-colors"
                    >
                      Preview
                    </a>
                  )}

                  {selectedContent.thumbnail && (
                    <a
                      href={selectedContent.thumbnail}
                      target="_blank"
                      rel="noreferrer"
                      className="block rounded-xl bg-black/30 p-4 hover:border-amber-500 border border-white/10 transition-colors"
                    >
                      Thumbnail
                    </a>
                  )}

                  {!selectedContent.fileUrl &&
                    !selectedContent.previewUrl &&
                    !selectedContent.thumbnail &&
                    !selectedContent.images?.length && (
                      <p className="text-zinc-500 text-sm">
                        No media files attached.
                      </p>
                    )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col md:flex-row flex-wrap gap-4 mt-10">
                {(selectedContent.fileUrl ||
                  selectedContent.images?.[0]?.url) && (
                  <a
                    href={
                      selectedContent.fileUrl ||
                      selectedContent.images?.[0]?.url
                    }
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-2xl bg-amber-500 px-6 py-4 text-black font-black flex items-center justify-center gap-2 hover:bg-amber-400 transition-colors"
                  >
                    <PlayCircle size={18} />
                    Open Original
                  </a>
                )}

                {["pending", "pending_review"].includes(
                  selectedContent.status
                ) && (
                  <>
                    <button
                      disabled={approveMutation.isPending}
                      onClick={() =>
                        approveMutation.mutate(selectedContent._id, {
                          onSuccess: () => setSelectedContent(null),
                        })
                      }
                      className="rounded-2xl bg-green-500 px-6 py-4 text-black font-black flex items-center justify-center gap-2 disabled:opacity-50 hover:bg-green-400 transition-colors"
                    >
                      <CheckCircle2 size={18} />
                      {approveMutation.isPending
                        ? "Approving..."
                        : "Approve"}
                    </button>

                    <button
                      onClick={() => setShowRejectModal(true)}
                      className="rounded-2xl bg-red-500 px-6 py-4 font-black flex items-center justify-center gap-2 hover:bg-red-400 transition-colors"
                    >
                      <XCircle size={18} />
                      Reject
                    </button>
                  </>
                )}

                <button
                  onClick={() => {
                    setDeleteConfirm("");
                    setShowDeleteModal(true);
                  }}
                  className="rounded-2xl border border-red-500/40 bg-red-500/10 text-red-400 px-6 py-4 font-black flex items-center justify-center gap-2 hover:bg-red-500/20 transition-colors"
                >
                  <Trash2 size={18} />
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showRejectModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-6">
          <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-[#0b0b0b] p-8">
            <h2 className="text-2xl font-black">Reject Content</h2>
            <p className="mt-3 text-zinc-500">
              Please provide a reason for rejecting this content. The creator
              will receive this feedback.
            </p>

            <textarea
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              rows={6}
              placeholder="Enter rejection reason..."
              className="mt-6 w-full rounded-2xl border border-white/10 bg-black/30 p-4 outline-none resize-none focus:border-red-500"
            />

            <div className="flex justify-end gap-4 mt-8">
              <button
                onClick={() => {
                  setShowRejectModal(false);
                  setRejectionReason("");
                }}
                className="rounded-2xl border border-white/10 px-6 py-3 hover:border-white/30 transition-colors"
              >
                Cancel
              </button>

              <button
                disabled={
                  rejectMutation.isPending || !rejectionReason.trim()
                }
                onClick={() => {
                  rejectMutation.mutate(
                    {
                      id: selectedContent._id,
                      comment: rejectionReason,
                    },
                    {
                      onSuccess: () => {
                        setShowRejectModal(false);
                        setSelectedContent(null);
                        setRejectionReason("");
                      },
                    }
                  );
                }}
                className="rounded-2xl bg-red-500 px-6 py-3 font-black disabled:opacity-50 hover:bg-red-400 transition-colors"
              >
                {rejectMutation.isPending ? "Rejecting..." : "Reject Content"}
              </button>
            </div>
          </div>
        </div>
      )}

      {showDeleteModal && selectedContent && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 backdrop-blur-sm p-6">
          <div className="w-full max-w-lg rounded-3xl border border-red-500/30 bg-[#0b0b0b] p-8 shadow-[0_0_40px_rgba(239,68,68,0.15)]">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-red-500/10 text-red-400 p-3">
                <Trash2 size={22} />
              </div>
              <h2 className="text-2xl font-black">Delete Content</h2>
            </div>

            <p className="mt-5 text-zinc-400">
              You're about to permanently delete{" "}
              <span className="text-white font-bold">
                "{selectedContent.title}"
              </span>
              . This action cannot be undone. The content will be removed from
              the platform immediately.
            </p>

            <p className="mt-6 text-sm text-zinc-500">
              Type{" "}
              <span className="text-red-400 font-black">DELETE</span>{" "}
              to confirm.
            </p>

            <input
              value={deleteConfirm}
              onChange={(e) => setDeleteConfirm(e.target.value)}
              placeholder="Type DELETE"
              autoFocus
              className="mt-3 w-full rounded-2xl border border-white/10 bg-black/30 p-4 outline-none focus:border-red-500 uppercase tracking-widest"
            />

            <div className="flex justify-end gap-4 mt-8">
              <button
                onClick={() => {
                  setShowDeleteModal(false);
                  setDeleteConfirm("");
                }}
                className="rounded-2xl border border-white/10 px-6 py-3 hover:border-white/30 transition-colors"
              >
                Cancel
              </button>

              <button
                disabled={
                  deleteConfirm !== "DELETE" || deleteMutation.isPending
                }
                onClick={() => {
                  deleteMutation.mutate(selectedContent._id, {
                    onSuccess: () => {
                      setShowDeleteModal(false);
                      setDeleteConfirm("");
                      setSelectedContent(null);
                    },
                  });
                }}
                className="rounded-2xl bg-red-500 px-6 py-3 font-black text-white disabled:opacity-40 disabled:cursor-not-allowed hover:bg-red-400 transition-colors"
              >
                {deleteMutation.isPending ? "Deleting..." : "Delete Content"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

const TONE_MAP = {
  amber: { bg: "bg-amber-500/10", text: "text-amber-400" },
  green: { bg: "bg-green-500/10", text: "text-green-400" },
  red: { bg: "bg-red-500/10", text: "text-red-400" },
  zinc: { bg: "bg-zinc-500/10", text: "text-zinc-300" },
};

function Stat({ title, value, icon: Icon, tone = "amber" }) {
  const palette = TONE_MAP[tone] || TONE_MAP.amber;
  return (
    <motion.div
      whileHover={HOVER}
      transition={SPRING}
      className="group rounded-3xl bg-[#080808] border border-white/5 p-6 cursor-default"
    >
      <div className="flex justify-between items-center">
        <div
          className={`rounded-xl p-3 ${palette.bg} ${palette.text}`}
        >
          <Icon size={20} />
        </div>
        <span className="text-3xl font-black">{value}</span>
      </div>
      <p className="mt-6 uppercase tracking-[.25em] text-xs text-zinc-500 font-bold group-hover:text-amber-400 transition-colors">
        {title}
      </p>
    </motion.div>
  );
}

function Info({ title, value }) {
  return (
    <div className="rounded-2xl bg-black/30 p-5">
      <p className="text-xs uppercase tracking-[.25em] text-zinc-500">
        {title}
      </p>
      <h3 className="mt-3 font-bold break-words capitalize">
        {value || "-"}
      </h3>
    </div>
  );
}

function StatusPill({ status }) {
  if (!status) return null;
  const tone =
    status === "rejected"
      ? "bg-red-500/20 text-red-400"
      : status === "changes_requested"
      ? "bg-yellow-500/20 text-yellow-400"
      : status === "pending" || status === "pending_review"
      ? "bg-amber-500/20 text-amber-400"
      : "bg-green-500/20 text-green-400";

  return (
    <span
      className={`rounded-full px-4 py-2 text-xs font-bold ${tone} capitalize`}
    >
      {status.replace(/_/g, " ")}
    </span>
  );
}

function GeoBlockingSection({ geo }) {
  const enabled = geo?.enabled;
  const countries = geo?.blockedCountries || geo?.countries || [];
  const mode = geo?.mode;

  if (!enabled && countries.length === 0) {
    return (
      <div className="mt-10">
        <h3 className="font-bold mb-4 flex items-center gap-2">
          <Globe size={18} />
          Geo Blocking
        </h3>
        <div className="rounded-2xl bg-black/30 p-5 text-zinc-500 text-sm">
          No geographic restrictions applied.
        </div>
      </div>
    );
  }

  return (
    <div className="mt-10">
      <h3 className="font-bold mb-4 flex items-center gap-2">
        <Globe size={18} />
        Geo Blocking
      </h3>
      <div className="rounded-2xl bg-black/30 p-5 space-y-4">
        {mode && (
          <p className="text-sm text-zinc-400">
            Mode:{" "}
            <span className="text-white font-bold capitalize">{mode}</span>
          </p>
        )}
        {countries.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {countries.map((c) => (
              <span
                key={c}
                className="rounded-full bg-red-500/10 border border-red-500/30 px-3 py-1 text-xs text-red-400 font-bold"
              >
                {c}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-sm text-zinc-500">No countries listed.</p>
        )}
      </div>
    </div>
  );
}
