import { useMemo, useState } from "react";
import {
  Search,
  Filter,
  Eye,
  CheckCircle2,
  ShieldCheck,
  Users,
  DollarSign,
  Video,
  Ban,
  XCircle,
  Clock3,
  Download,
} from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { useAllCreators,  useDeleteUser, } from "@/hooks/useAdmin";

export default function AdminCreatorsPage() {
  const [search, setSearch] = useState("");
  const [selectedCreator, setSelectedCreator] = useState(null);
  const [statusFilter, setStatusFilter] = useState("all");
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const deleteMutation = useDeleteUser();
  const navigate = useNavigate();

  const { data, isLoading } = useAllCreators();

const creators = data?.creators || [];

 const filtered = useMemo(() => {
  return creators.filter((creator) => {
    const name =
      creator.name?.toLowerCase() || "";

    const stageName =
      creator.creatorApplication?.stageName?.toLowerCase() ||
      "";

    const matchesSearch =
      name.includes(search.toLowerCase()) ||
      stageName.includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "all"
        ? true
        : statusFilter === "kyc"
        ? creator.isKYCVerified
        : creator.creatorApproval?.status === statusFilter;

    return matchesSearch && matchesStatus;
  });
}, [creators, search, statusFilter]);

const handleExport = () => {
  if (!filtered.length) {
    toast.info("No creators to export.");
    return;
  }

  const csvEscape = (val) => {
    if (val === null || val === undefined) return "";
    const s = String(val);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };

  const rows = [
    [
      "Name",
      "Stage Name",
      "Email",
      "Status",
      "KYC Verified",
      "Subscribers",
      "Videos",
      "Images",
      "Country",
      "Joined",
    ],
    ...filtered.map((c) => [
      c.name,
      c.creatorApplication?.stageName || "",
      c.email,
      c.creatorApproval?.status || "",
      c.isKYCVerified ? "yes" : "no",
      c.subscribersCount ?? 0,
      c.videosCount ?? 0,
      c.imagesCount ?? 0,
      c.country || "",
      c.createdAt
        ? new Date(c.createdAt).toISOString().slice(0, 10)
        : "",
    ]),
  ]
    .map((r) => r.map(csvEscape).join(","))
    .join("\n");

  const blob = new Blob([rows], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `brysontyler-creators-${new Date()
    .toISOString()
    .slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  toast.success("Creators exported.");
};

const handleDelete = () => {
  if (!selectedCreator) return;
  deleteMutation.mutate(selectedCreator._id, {
    onSuccess: () => {
      toast.success("Creator deleted.");
      setConfirmDelete(false);
      setSelectedCreator(null);
    },
    onError: (err) => {
      toast.error(err?.message || "Failed to delete creator.");
    },
  });
};
if (isLoading) {
  return (
    <div className="py-40 text-center">
      Loading creators...
    </div>
  );
}
  return (
    <>
      <div className="space-y-8">
        {/* Header */}

        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4">
          <div>
            <p className="uppercase tracking-[.3em] text-xs text-amber-500 font-black">
              Creators
            </p>

            <h1 className="text-3xl sm:text-4xl font-black mt-3">
              Creator Management
            </h1>

            <p className="text-zinc-500 mt-3">
              View every approved creator on the platform.
            </p>
          </div>

          <button
            onClick={handleExport}
            className="rounded-2xl bg-amber-500 px-6 py-3 font-bold text-black hover:bg-amber-400 transition flex items-center justify-center gap-2 shrink-0 w-full sm:w-auto"
          >
            <Download size={16} />
            Export Creators
          </button>
        </div>

        {/* Stats */}

        <div className="grid md:grid-cols-5 gap-5">
          <Stat
  title="Creators"
  value={creators.length}
  icon={Users}
/>

<Stat
  title="Approved"
  value={
    creators.filter(
      (c) =>
        c.creatorApproval?.status === "approved"
    ).length
  }
  icon={ShieldCheck}
/>

<Stat
  title="KYC Verified"
  value={
    creators.filter(
      (c) => c.isKYCVerified
    ).length
  }
  icon={Video}
/>

<Stat
  title="Pending"
  value={
    creators.filter(
      (c) =>
        c.creatorApproval?.status === "pending"
    ).length
  }
  icon={Clock3}
/>

<Stat
  title="Rejected"
  value={
    creators.filter(
      (c) =>
        c.creatorApproval?.status === "rejected"
    ).length
  }
  icon={Ban}
/>
        </div>

        {/* Search */}

        <div className="flex flex-col sm:flex-row sm:justify-between gap-3 sm:gap-5">
          <div className="relative w-full sm:max-w-md lg:w-[420px]">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
            />

            <input
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              placeholder="Search creators..."
              className="w-full rounded-2xl border border-white/5 bg-[#090909] py-3 pl-12 pr-4 outline-none focus:border-amber-500"
            />
          </div>

          <div className="relative">
            <button
              onClick={() => setShowFilterMenu((o) => !o)}
              className="h-full rounded-2xl border border-white/10 bg-[#090909] px-6 hover:border-amber-500 flex items-center gap-2 transition"
            >
              <Filter size={18} />
              {statusFilter === "all"
                ? "Filters"
                : statusFilter === "kyc"
                ? "KYC Verified"
                : statusFilter.charAt(0).toUpperCase() +
                  statusFilter.slice(1)}
            </button>

            {showFilterMenu && (
              <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-white/10 bg-[#090909] p-2 shadow-xl z-20">
                {[
                  { value: "all", label: "All creators" },
                  { value: "approved", label: "Approved" },
                  { value: "pending", label: "Pending" },
                  { value: "rejected", label: "Rejected" },
                  { value: "kyc", label: "KYC Verified" },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => {
                      setStatusFilter(opt.value);
                      setShowFilterMenu(false);
                    }}
                    className={`w-full text-left px-4 py-3 rounded-xl text-sm transition ${
                      statusFilter === opt.value
                        ? "bg-amber-500/10 text-amber-400 font-bold"
                        : "hover:bg-white/5"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Table */}

        <div className="overflow-hidden rounded-3xl border border-white/5">
          <table className="w-full">
            <thead className="bg-[#090909]">
              <tr className="text-left text-zinc-500 text-xs uppercase tracking-widest">
                <th className="p-5">Creator</th>
                <th>Subscribers</th>
                <th>Videos</th>
                <th>Images</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>

          <tbody>
  {filtered.map((creator) => (
    <tr
      key={creator._id}
      className="border-t border-white/5 hover:bg-white/[0.02]"
    >
      <td className="p-5">
        <div className="flex items-center gap-4">
          <img
            src={
              creator.profileImage ||
              "https://ui-avatars.com/api/?name=" +
                encodeURIComponent(creator.name)
            }
            alt=""
            className="h-14 w-14 rounded-2xl object-cover"
          />

          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-black">
                {creator.name}
              </h3>

              {creator.creatorApproval?.status ===
                "approved" && (
                <ShieldCheck
                
                  size={16}
                  className="text-emerald-400"
                />
              )}
            </div>

            <p className="text-zinc-500 text-sm">
              {creator.creatorApplication?.stageName ||
                creator.email}
            </p>
          </div>
        </div>
      </td>

      <td className="font-bold">
        {Number(creator.subscribersCount ?? 0).toLocaleString()}
      </td>

      <td className="font-bold">
        {Number(creator.videosCount ?? 0).toLocaleString()}
      </td>

      <td className="font-bold">
        {Number(creator.imagesCount ?? 0).toLocaleString()}
      </td>

      <td>
        <span
          className={`rounded-full px-3 py-1 text-xs font-bold ${
            creator.creatorApproval?.status ===
            "approved"
              ? "bg-green-500/10 text-green-400"
              : creator.creatorApproval?.status ===
                "rejected"
              ? "bg-red-500/10 text-red-400"
              : "bg-yellow-500/10 text-yellow-400"
          }`}
        >
          {creator.creatorApproval?.status}
        </span>
      </td>

      <td>
        <button
  onClick={() => {
    console.log(creator);
    
    setSelectedCreator(creator);
  }}
>
  <Eye size={18} />
</button>
      </td>
    </tr>
  ))}
</tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation */}

      {confirmDelete && selectedCreator && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-6">
          <div className="w-full max-w-md rounded-3xl border border-red-500/20 bg-zinc-900 p-8">
            <h2 className="text-xl font-black">Delete this creator?</h2>
            <p className="text-sm text-zinc-400 mt-3 leading-6">
              This permanently removes{" "}
              <span className="text-white font-bold">
                {selectedCreator.name}
              </span>{" "}
              and their account data. This cannot be undone.
            </p>
            <div className="flex gap-4 mt-8">
              <button
                onClick={() => setConfirmDelete(false)}
                className="flex-1 rounded-xl bg-zinc-800 py-3 font-bold hover:bg-zinc-700 transition"
              >
                CANCEL
              </button>
              <button
                onClick={handleDelete}
                disabled={deleteMutation.isPending}
                className="flex-1 rounded-xl bg-red-500 py-3 font-black text-white hover:bg-red-400 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                {deleteMutation.isPending ? "DELETING..." : "DELETE"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Profile Modal */}

      {selectedCreator && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-8">
          <div className="max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-[32px] bg-[#0b0b0b] border border-white/10">

            <img
              src={selectedCreator.coverImage}
              className="h-72 w-full object-cover"
            />

            <div className="p-10">

              <div className="-mt-24 flex justify-between">

                <div className="flex gap-6">

                  <img
                    src={selectedCreator.profileImage}
                    className="h-40 w-40 rounded-3xl border-4 border-[#0b0b0b] object-cover"
                  />

                  <div className="pt-24">

                    <h2 className="text-4xl font-black">
                      {selectedCreator.name}
                    </h2>

                    <p className="mt-2 text-zinc-500">
                      {selectedCreator.creatorApplication?.stageName ||
                        selectedCreator.email}
                    </p>

                  </div>

                </div>

                <button
                  onClick={() =>
                    setSelectedCreator(null)
                  }
                >
                  <XCircle size={30} />
                </button>

              </div>

              <div className="grid md:grid-cols-4 gap-5 mt-10">

                <Info title="Email" value={selectedCreator.email} />
                <Info
                  title="Country"
                  value={selectedCreator.country || "-"}
                />
                <Info
                  title="Joined"
                  value={
                    selectedCreator.createdAt
                      ? new Date(
                          selectedCreator.createdAt
                        ).toLocaleDateString()
                      : "-"
                  }
                />
                <Info
                  title="KYC"
                  value={
                    selectedCreator.isKYCVerified
                      ? "Verified"
                      : selectedCreator.kycStatus || "Not started"
                  }
                />
                <Info
                  title="Subscribers"
                  value={Number(
                    selectedCreator.subscribersCount ?? 0
                  ).toLocaleString()}
                />
                <Info
                  title="Videos"
                  value={Number(
                    selectedCreator.videosCount ?? 0
                  ).toLocaleString()}
                />
                <Info
                  title="Images"
                  value={Number(
                    selectedCreator.imagesCount ?? 0
                  ).toLocaleString()}
                />
                <Info
                  title="Status"
                  value={
                    selectedCreator.creatorApproval?.status || "-"
                  }
                />

              </div>

              <div className="mt-10 rounded-3xl bg-black/30 p-6">
                <h3 className="font-black mb-4">
                  Bio
                </h3>

                <p className="text-zinc-400">
                  {selectedCreator.bio}
                </p>
              </div>

              <div className="flex gap-4 mt-10 flex-wrap">

                <button
                  onClick={() =>
                    navigate(
                      `/admin/content-approval?creator=${selectedCreator._id}`
                    )
                  }
                  className="rounded-2xl bg-amber-500 px-6 py-4 text-black font-black flex items-center gap-2 hover:bg-amber-400 transition"
                >

                  <Eye size={18} />

                  View Content

                </button>

                <button
                  onClick={() => setConfirmDelete(true)}
                  className="rounded-2xl bg-red-500 px-6 py-4 font-black flex items-center gap-2 hover:bg-red-400 transition"
                >
                  <Ban size={18} />

                  Delete User
                </button>

              </div>

            </div>

          </div>
        </div>
      )}
    </>
  );
}

function Stat({ title, value, icon: Icon }) {
  return (
    <motion.div
      whileHover={{
        borderColor: "rgb(234,179,8)",
        boxShadow: "0 24px 60px -20px rgba(234,179,8,0.35)",
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group rounded-3xl bg-[#080808] border border-white/5 p-6"
    >
      <div className="flex justify-between">
        <Icon className="text-amber-500" />
        <span className="text-3xl font-black">{value}</span>
      </div>

      <p className="mt-6 uppercase tracking-[.25em] text-xs text-zinc-500 font-bold transition-colors group-hover:text-amber-400">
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

      <h3 className="mt-3 font-bold break-words">
        {value}
      </h3>
    </div>
  );
}