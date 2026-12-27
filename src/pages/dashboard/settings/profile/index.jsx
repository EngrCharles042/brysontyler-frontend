import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { useAuthStore } from "@/store/useAuthStore";
import {
  Calendar,
  Camera,
  CheckCircle2,
  Globe,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  User,
  UserCheck,
} from "lucide-react";
import { motion } from "framer-motion";
import { useMemo, useRef, useState } from "react";
import { toast } from "react-toastify";
import { updateProfile, useUploadCoverImage, useUploadProfileImage } from "../../../../hooks/useAuth";
import { COUNTRIES, getStatesOf, getCitiesOf } from "@/lib/countries";



export default function Profile() {
  const user = useAuthStore((state) => state.user);
const setUser = useAuthStore(state => state.setUser);
const profileInputRef = useRef(null);
const coverInputRef = useRef(null);

const { mutate: uploadProfile } = useUploadProfileImage();
const { mutate: uploadCover } = useUploadCoverImage();
const [form, setForm] = useState({
  name: user?.name || "",
  email: user?.email || "",
  phoneNumber: user?.phoneNumber || "",
  bio: user?.bio || "",
  country: user?.country || "",
  state: user?.state || "",
  city: user?.city || "",
  stageName: user?.creatorApplication?.stageName || "",
  socialLinks:
    user?.creatorApplication?.socialLinks?.length
      ? user.creatorApplication.socialLinks
      : ["", "", ""],
});
const approvalStatus =
  user?.creatorApproval?.status ?? "not_submitted";
const [saving, setSaving] = useState(false);

const stateOptions = useMemo(
  () => (form.country ? getStatesOf(form.country) : []),
  [form.country]
);

const cityOptions = useMemo(
  () =>
    form.country && form.state
      ? getCitiesOf(form.country, form.state)
      : [],
  [form.country, form.state]
);

const profileCompletion = useMemo(() => {
  const checks = [
    user?.profileImage,
    user?.bio,
    user?.phoneNumber,
    user?.country,
    user?.creatorApplication?.stageName,
    user?.creatorApplication?.socialLinks?.filter(Boolean)?.length > 0,
  ];
  const filled = checks.filter(Boolean).length;
  return Math.round((filled / checks.length) * 100);
}, [user]);

const kycStatusRaw = (
  user?.kycStatus ||
  user?.didit?.status ||
  ""
).toLowerCase();

const verificationMeta =
  user?.isKYCVerified || kycStatusRaw === "approved"
    ? { label: "Verified", tone: "text-green-400", dot: "bg-green-400" }
    : kycStatusRaw === "pending" || kycStatusRaw === "in_review"
    ? { label: "Pending", tone: "text-yellow-400", dot: "bg-yellow-400" }
    : kycStatusRaw === "rejected" || kycStatusRaw === "declined"
    ? { label: "Rejected", tone: "text-red-400", dot: "bg-red-400" }
    : { label: "Not Submitted", tone: "text-zinc-400", dot: "bg-zinc-500" };

const completionMeta =
  profileCompletion >= 100
    ? { bar: "bg-green-400" }
    : profileCompletion >= 60
    ? { bar: "bg-yellow-400" }
    : { bar: "bg-red-400" };
const handleSave = async () => {
    try {
        setSaving(true);
        const res = await updateProfile(form);
        setUser(res.user);
        toast.success("Profile updated.");
    } catch (err) {
        toast.error(err?.message || "Unable to update profile.");
    } finally {
        setSaving(false);
    }
};
  return (
    <div className="space-y-8">

      {/* COVER */}

<div className="relative h-40 sm:h-56 lg:h-72 rounded-3xl overflow-hidden bg-zinc-900 border border-white/5">
        {user?.coverImage ? (
          <img
            src={user.coverImage}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-r from-yellow-500/20 via-black to-yellow-500/10" />
        )}

       <button
    onClick={() => coverInputRef.current?.click()}
className="absolute top-3 right-3 sm:top-6 sm:right-6 bg-black/70 backdrop-blur px-3 py-2 sm:px-5 sm:py-3 rounded-xl sm:rounded-2xl font-bold flex items-center gap-2 text-sm">
    <Camera size={18} />
    Cover
</button>

        <div className="absolute left-4 sm:left-8 lg:left-10 bottom-4">

          <div className="relative">

            <img
              src={
                user?.profileImage ||
                `https://ui-avatars.com/api/?name=${user?.name}`
              }
              className="w-24 h-24 sm:w-32 sm:h-32 lg:w-36 lg:h-36 rounded-full object-cover border-4 border-black"
            />

            <button
    onClick={() => profileInputRef.current?.click()}
    className="absolute bottom-2 right-2 bg-yellow-500 text-black rounded-full p-3"
>
    <Camera size={16} />
</button>

          </div>

        </div>

      </div>

<div className="pt-6 sm:pt-8 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
        <div>

<h1 className="text-2xl sm:text-3xl lg:text-4xl font-black break-words">
              {user?.creatorApplication?.stageName || user?.name}
          </h1>

<div className="flex flex-wrap gap-3 mt-3">
            <span className="px-4 py-2 rounded-full bg-yellow-500/10 text-yellow-400 text-xs font-bold uppercase">
{user?.role?.charAt(0).toUpperCase() +
  user?.role?.slice(1)}            </span>


             <span
  className={`px-4 py-2 rounded-full text-xs font-bold uppercase flex items-center gap-2
  ${
    approvalStatus === "approved"
      ? "bg-green-500/10 text-green-400"
      : approvalStatus === "pending"
      ? "bg-yellow-500/10 text-yellow-400"
      : approvalStatus === "rejected"
      ? "bg-red-500/10 text-red-400"
      : "bg-yellow-500/10 text-yellow-400"
  }`}
>
  <CheckCircle2 size={14} />

  {approvalStatus === "approved"
    ? "Verified"
    : approvalStatus === "pending"
    ? "Pending Review"
    : approvalStatus === "rejected"
    ? "Rejected"
    : "Not Submitted"}
</span>

          </div>

        </div>

<Button
    disabled={saving}
    className="w-full sm:w-auto sm:self-end bg-yellow-500 text-black px-8 disabled:opacity-60"
    onClick={handleSave}>
    {saving ? "Saving..." : "Save Changes"}
</Button>

      </div>

      {/* BASIC */}

      <div className="grid lg:grid-cols-2 gap-6">

  <Input
    value={form.name}
    onChange={(e) =>
      setForm({
        ...form,
        name: e.target.value,
      })
    }
    placeholder="Display Name"
    icon={<User size={18} />}
  />
{user?.role === "creator" && (
  <>
    {/* Stage Name Input */}
    {/* Social Links */}
  
  <Input
    value={form.stageName}
    onChange={(e) =>
      setForm({
        ...form,
        stageName: e.target.value,
      })
    }
    placeholder="Stage Name"
  />
</>
)}
  <Input
    value={form.email}
    disabled
    placeholder="Email"
    icon={<Mail size={18} />}
  />

  <Input
    value={form.phoneNumber}
    onChange={(e) =>
      setForm({
        ...form,
        phoneNumber: e.target.value,
      })
    }
    placeholder="Phone"
    icon={<Phone size={18} />}
  />

</div>

      {/* BIO */}

      <div className="space-y-3">

        <label className="text-xs uppercase tracking-widest text-zinc-500 font-bold">
          Biography
        </label>

<textarea
className="w-full min-h-[140px] rounded-2xl bg-zinc-900 border border-white/10 p-5 resize-none"
    value={form.bio}
    onChange={(e) =>
        setForm({
            ...form,
            bio: e.target.value,
        })
    }
/>

      </div>

      {/* LOCATION */}

      <div className="space-y-3">

        <label className="text-xs uppercase tracking-widest text-zinc-500 font-bold">
          Location
        </label>

        <div className="grid lg:grid-cols-3 gap-6">

          <Input
            list="country-options"
            value={form.country}
            onChange={(e) =>
                setForm({
                    ...form,
                    country: e.target.value,
                    state: "",
                    city: "",
                })
            }
            placeholder="Country"
            icon={<Globe size={18} />}
          />

          <datalist id="country-options">
            {COUNTRIES.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>

          <Input
            list="state-options"
            value={form.state}
            onChange={(e) =>
                setForm({
                    ...form,
                    state: e.target.value,
                    city: "",
                })
            }
            placeholder={
              form.country ? "State" : "Select a country first"
            }
            disabled={!form.country}
            icon={<MapPin size={18} />}
          />

          <datalist id="state-options">
            {stateOptions.map((s) => (
              <option key={s} value={s} />
            ))}
          </datalist>

          <Input
            list="city-options"
            value={form.city}
            onChange={(e) =>
                setForm({
                    ...form,
                    city: e.target.value,
                })
            }
            placeholder={
              form.state ? "City" : "Select a state first"
            }
            disabled={!form.state}
            icon={<MapPin size={18} />}
          />

          <datalist id="city-options">
            {cityOptions.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>

        </div>

      </div>

      {/* SOCIALS */}
{user?.role === "creator" && (
  <>
    {/* Stage Name Input */}
    {/* Social Links */}
 
      <div className="space-y-5">

        <h2 className="text-xl font-black">
          Social Links
        </h2>

        {form.socialLinks.map((link, index) => (
          <Input
            key={index}
            value={link}
            onChange={(e) => {
              const next = [...form.socialLinks];
              next[index] = e.target.value;
              setForm({ ...form, socialLinks: next });
            }}
            placeholder={`Social Link ${index + 1}`}
          />
        ))}

      </div>
 </>
)}
      {/* ACCOUNT */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

        <motion.div
          whileHover={{
            borderColor: "rgb(234,179,8)",
            boxShadow: "0 24px 60px -20px rgba(234,179,8,0.35)",
          }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="group rounded-3xl bg-zinc-900 border border-white/5 p-6"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-2xl bg-yellow-500/10 flex items-center justify-center text-yellow-400">
              <Calendar size={18} />
            </div>
            <p className="text-xs uppercase tracking-widest text-zinc-500 font-bold transition-colors group-hover:text-yellow-400">
              Member Since
            </p>
          </div>
          <h3 className="text-xl font-black">
            {user?.createdAt
              ? new Date(user.createdAt).toLocaleDateString()
              : "—"}
          </h3>
        </motion.div>

        <motion.div
          whileHover={{
            borderColor: "rgb(234,179,8)",
            boxShadow: "0 24px 60px -20px rgba(234,179,8,0.35)",
          }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="group rounded-3xl bg-zinc-900 border border-white/5 p-6"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-2xl bg-yellow-500/10 flex items-center justify-center text-yellow-400">
              <UserCheck size={18} />
            </div>
            <p className="text-xs uppercase tracking-widest text-zinc-500 font-bold transition-colors group-hover:text-yellow-400">
              Role
            </p>
          </div>
          <h3 className="text-xl font-black capitalize">
            {user?.role || "—"}
          </h3>
        </motion.div>

        <motion.div
          whileHover={{
            borderColor: "rgb(234,179,8)",
            boxShadow: "0 24px 60px -20px rgba(234,179,8,0.35)",
          }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="group rounded-3xl bg-zinc-900 border border-white/5 p-6"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-2xl bg-yellow-500/10 flex items-center justify-center text-yellow-400">
              <ShieldCheck size={18} />
            </div>
            <p className="text-xs uppercase tracking-widest text-zinc-500 font-bold transition-colors group-hover:text-yellow-400">
              Verification
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span
              className={`w-2 h-2 rounded-full ${verificationMeta.dot}`}
            />
            <h3 className={`text-xl font-black ${verificationMeta.tone}`}>
              {verificationMeta.label}
            </h3>
          </div>
        </motion.div>

        <motion.div
          whileHover={{
            borderColor: "rgb(234,179,8)",
            boxShadow: "0 24px 60px -20px rgba(234,179,8,0.35)",
          }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="group rounded-3xl bg-zinc-900 border border-white/5 p-6"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-2xl bg-yellow-500/10 flex items-center justify-center text-yellow-400">
              <Sparkles size={18} />
            </div>
            <p className="text-xs uppercase tracking-widest text-zinc-500 font-bold transition-colors group-hover:text-yellow-400">
              Profile Status
            </p>
          </div>
          <h3 className="text-xl font-black">
            {profileCompletion}%{" "}
            <span className="text-xs font-bold uppercase tracking-widest text-zinc-500">
              {profileCompletion >= 100 ? "Complete" : "Filled"}
            </span>
          </h3>
          <div className="mt-3 h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${profileCompletion}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className={`h-full ${completionMeta.bar}`}
            />
          </div>
        </motion.div>

      </div>
<input
    ref={profileInputRef}
    hidden
    type="file"
    accept="image/*"
    onChange={(e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const formData = new FormData();
        formData.append("image", file);

        uploadProfile(formData);
    }}
/>

<input
    ref={coverInputRef}
    hidden
    type="file"
    accept="image/*"
    onChange={(e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const formData = new FormData();
        formData.append("image", file);

        uploadCover(formData);
    }}
/>
    </div>
  );
}