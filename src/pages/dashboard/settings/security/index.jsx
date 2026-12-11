import { useMemo, useState } from "react";
import {
  Calendar,
  Eye,
  EyeOff,
  Key,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  User,
  UserCheck,
  X,
} from "lucide-react";
import { motion } from "framer-motion";

import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { useAuthStore } from "@/store/useAuthStore";
import { useChangePassword } from "@/hooks/useAuth";
import { toast } from "react-toastify";

const CARD_HOVER = {
  whileHover: {
    borderColor: "rgb(234,179,8)",
  },
  transition: { type: "spring", stiffness: 300, damping: 20 },
};

const DANGER_HOVER = {
  whileHover: {
    borderColor: "rgb(239,68,68)",
    boxShadow: "0 24px 60px -20px rgba(239,68,68,0.45)",
  },
  transition: { type: "spring", stiffness: 300, damping: 20 },
};

const MIN_PASSWORD_LENGTH = 8;

export default function Security() {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const user = useAuthStore((state) => state.user);

  const { mutate, isPending } = useChangePassword();

  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [showPw, setShowPw] = useState({
    current: false,
    next: false,
    confirm: false,
  });

  const passwordErrors = useMemo(() => {
    const errs = {};
    if (
      passwords.newPassword &&
      passwords.newPassword.length < MIN_PASSWORD_LENGTH
    ) {
      errs.newPassword = `At least ${MIN_PASSWORD_LENGTH} characters.`;
    }
    if (
      passwords.confirmPassword &&
      passwords.confirmPassword !== passwords.newPassword
    ) {
      errs.confirmPassword = "Passwords don't match.";
    }
    return errs;
  }, [passwords]);

  const passwordFormValid =
    passwords.currentPassword &&
    passwords.newPassword.length >= MIN_PASSWORD_LENGTH &&
    passwords.confirmPassword === passwords.newPassword;

  const handlePasswordChange = () => {
    mutate(
      {
        currentPassword: passwords.currentPassword,
        newPassword: passwords.newPassword,
      },
      {
        onSuccess: () => {
          setPasswords({
            currentPassword: "",
            newPassword: "",
            confirmPassword: "",
          });
          setShowPasswordModal(false);
        },
      }
    );
  };

  const [deleteConfirm, setDeleteConfirm] = useState("");
  const deleteArmed = deleteConfirm === "DELETE";

  const kycStatusRaw = (
    user?.kycStatus ||
    user?.didit?.status ||
    ""
  ).toLowerCase();

  const verificationMeta =
    user?.isKYCVerified || kycStatusRaw === "approved"
      ? {
          label: "Verified",
          tone: "text-green-400",
          dot: "bg-green-400",
          icon: "text-green-400",
          bg: "bg-green-500/10",
        }
      : kycStatusRaw === "pending" || kycStatusRaw === "in_review"
      ? {
          label: "Pending",
          tone: "text-yellow-400",
          dot: "bg-yellow-400",
          icon: "text-yellow-400",
          bg: "bg-yellow-500/10",
        }
      : kycStatusRaw === "rejected" || kycStatusRaw === "declined"
      ? {
          label: "Rejected",
          tone: "text-red-400",
          dot: "bg-red-400",
          icon: "text-red-400",
          bg: "bg-red-500/10",
        }
      : {
          label: "Not Submitted",
          tone: "text-zinc-400",
          dot: "bg-zinc-500",
          icon: "text-zinc-500",
          bg: "bg-zinc-500/10",
        };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-black">Security Settings</h2>
        <p className="text-zinc-400 text-sm mt-1">
          Protect your account and manage access.
        </p>
      </div>

      <div className="space-y-6">

        {/* Identity card */}
        <div className="group bg-zinc-900 border border-white/5 rounded-3xl p-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-yellow-500/10 flex items-center justify-center">
              <User className="text-yellow-400" />
            </div>
            <div>
              <h2 className="font-black text-xl">{user?.name}</h2>
              <p className="text-zinc-500">{user?.email}</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-5 mt-8">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-yellow-500/10 flex items-center justify-center text-yellow-400 shrink-0">
                <UserCheck size={16} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-yellow-400 font-bold">
                  Role
                </p>
                <p className="font-bold capitalize mt-1">
                  {user?.role || "—"}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-yellow-500/10 flex items-center justify-center text-yellow-400 shrink-0">
                <Calendar size={16} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-yellow-400 font-bold">
                  Member Since
                </p>
                <p className="font-bold mt-1">
                  {user?.createdAt
                    ? new Date(user.createdAt).toLocaleDateString()
                    : "—"}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-green-500/10 flex items-center justify-center text-green-400 shrink-0">
                <ShieldCheck size={16} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-white font-bold">
                  Account Status
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="w-2 h-2 rounded-full bg-green-400" />
                  <p className="text-green-400 font-bold">Active</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Password card */}
        <motion.div
          {...CARD_HOVER}
          className="group bg-zinc-900 border border-white/5 rounded-3xl p-6"
        >
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-yellow-500/10 flex items-center justify-center text-yellow-400">
                <Key size={20} />
              </div>
              <div>
                <h3 className="font-black">Password</h3>
                <p className="text-zinc-500 text-sm">
                  Change your account password.
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowPasswordModal(true)}
              className="px-6 py-3 rounded-xl bg-yellow-500 text-black font-black hover:bg-yellow-400 transition-colors"
            >
              Change Password
            </button>
          </div>
        </motion.div>

        {/* Verification card */}
        <div className="bg-zinc-900 border border-white/5 rounded-3xl p-6">
          <div className="flex items-center gap-4">
            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center ${verificationMeta.bg} ${verificationMeta.icon}`}
            >
              <ShieldCheck size={20} />
            </div>
            <div className="flex-1">
              <h3 className="font-black">Identity Verification</h3>
              <div className="flex items-center gap-2 mt-1">
                <span
                  className={`w-2 h-2 rounded-full ${verificationMeta.dot}`}
                />
                <p className={`font-bold ${verificationMeta.tone}`}>
                  {verificationMeta.label}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Danger zone */}
        <motion.div
          {...DANGER_HOVER}
          className="border border-red-500/20 bg-red-500/5 p-6 rounded-2xl"
        >
          <div className="flex items-center gap-3 text-red-500 mb-4">
            <ShieldAlert size={20} />
            <h3 className="font-black uppercase tracking-widest text-sm">
              Danger Zone
            </h3>
          </div>

          <p className="text-sm text-zinc-400 mb-6">
            Deleting your account removes your profile, subscriptions and
            purchase history permanently. This action cannot be undone.
          </p>

          <button
            onClick={() => {
              setDeleteConfirm("");
              setShowDeleteModal(true);
            }}
            className="flex items-center gap-2 text-red-500 font-bold hover:text-red-400 transition-all"
          >
            <Trash2 size={16} />
            DELETE ACCOUNT
          </button>
        </motion.div>
      </div>

      {/* Password Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-6">
          <div className="bg-zinc-900 border border-white/10 p-8 rounded-3xl max-w-sm w-full space-y-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-black">Change Password</h2>
              <button onClick={() => setShowPasswordModal(false)}>
                <X size={20} />
              </button>
            </div>

            <PasswordField
              label="Current Password"
              value={passwords.currentPassword}
              visible={showPw.current}
              onToggle={() =>
                setShowPw((s) => ({ ...s, current: !s.current }))
              }
              onChange={(v) =>
                setPasswords((p) => ({ ...p, currentPassword: v }))
              }
            />

            <PasswordField
              label="New Password"
              value={passwords.newPassword}
              visible={showPw.next}
              onToggle={() => setShowPw((s) => ({ ...s, next: !s.next }))}
              onChange={(v) =>
                setPasswords((p) => ({ ...p, newPassword: v }))
              }
              error={passwordErrors.newPassword}
              hint={`Use at least ${MIN_PASSWORD_LENGTH} characters.`}
            />

            <PasswordField
              label="Confirm New Password"
              value={passwords.confirmPassword}
              visible={showPw.confirm}
              onToggle={() =>
                setShowPw((s) => ({ ...s, confirm: !s.confirm }))
              }
              onChange={(v) =>
                setPasswords((p) => ({ ...p, confirmPassword: v }))
              }
              error={passwordErrors.confirmPassword}
            />

            <Button
              isLoading={isPending}
              disabled={!passwordFormValid || isPending}
              onClick={handlePasswordChange}
              className="w-full bg-yellow-500 text-black py-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Update Password
            </Button>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-6">
          <div className="bg-zinc-900 border border-white/10 p-8 rounded-3xl max-w-sm w-full">
            <h2 className="text-xl font-black mb-4">Are you sure?</h2>

            <p className="text-zinc-400 text-sm mb-4">
              This action cannot be undone. Your account, subscriptions and
              purchase history will be permanently removed.
            </p>

            <p className="text-xs text-zinc-500 mb-2 uppercase tracking-widest font-bold">
              Type <span className="text-red-400">DELETE</span> to confirm
            </p>

            <Input
              value={deleteConfirm}
              onChange={(e) => setDeleteConfirm(e.target.value)}
              placeholder="DELETE"
            />

            <p className="text-xs text-zinc-500 mt-4 mb-6 italic">
              Self-service deletion isn't available yet. Contact support to
              remove your account.
            </p>

            <div className="flex gap-4">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 py-3 rounded-xl font-bold bg-zinc-800 hover:bg-zinc-700 transition-colors"
              >
                CANCEL
              </button>

              <button
                disabled={!deleteArmed}
                onClick={() => {
                  toast.info(
                    "Account deletion isn't wired up yet — reach out to support."
                  );
                  setShowDeleteModal(false);
                }}
                className="flex-1 py-3 rounded-xl font-black bg-red-500 text-white disabled:opacity-40 disabled:cursor-not-allowed hover:bg-red-400 transition-colors"
              >
                CONFIRM
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function PasswordField({
  label,
  value,
  visible,
  onToggle,
  onChange,
  error,
  hint,
}) {
  return (
    <div className="space-y-1">
      <div className="relative">
        <Input
          type={visible ? "text" : "password"}
          placeholder={label}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <button
          type="button"
          onClick={onToggle}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors"
          aria-label={visible ? "Hide password" : "Show password"}
        >
          {visible ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>
      {error ? (
        <p className="text-xs text-red-400 pl-1">{error}</p>
      ) : hint ? (
        <p className="text-xs text-zinc-500 pl-1">{hint}</p>
      ) : null}
    </div>
  );
}
