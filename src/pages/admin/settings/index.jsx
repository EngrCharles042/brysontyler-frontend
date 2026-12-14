import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Save,
  Shield,
  Database,
  Globe,
  Mail,
  Server,
  Image as ImageIcon,
  Settings2,
  RefreshCw,
  Loader2,
} from "lucide-react";
import {
  usePlatformSettings,
  useSystemStatus,
  useUpdatePlatformSettings,
} from "@/hooks/useAdmin";

const HOVER = {
  scale: 1.02,
  boxShadow: "0 0 24px rgba(245, 158, 11, 0.15)",
  borderColor: "rgba(245, 158, 11, 0.4)",
};

const SPRING = { type: "spring", stiffness: 260, damping: 22 };

const DEFAULT_FORM = {
  platformName: "Bryson Tyler",
  supportEmail: "support@brysontyler.com",
  maintenance: false,
  creatorRegistration: true,
  allowFreeRegistration: true,
  autoApproveCreators: false,
  autoApproveContent: false,
  emailNotifications: true,
  maxUploadSize: 5000,
  defaultMembership: "FREE",
};

export default function AdminSettingsPage() {
  const { data: settingsData, isLoading } = usePlatformSettings();
  const { data: statusData } = useSystemStatus();
  const { mutate: save, isPending } = useUpdatePlatformSettings();

  const [form, setForm] = useState(DEFAULT_FORM);
  const [original, setOriginal] = useState(DEFAULT_FORM);

  useEffect(() => {
    if (settingsData?.settings) {
      const next = { ...DEFAULT_FORM, ...settingsData.settings };
      setForm(next);
      setOriginal(next);
    }
  }, [settingsData]);

  const update = (key, value) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const dirty = JSON.stringify(form) !== JSON.stringify(original);

  const handleSave = () => {
    if (!dirty || isPending) return;
    save(form);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-32">
        <Loader2 className="animate-spin text-amber-400" size={32} />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-end justify-between flex-wrap gap-6">
        <div>
          <p className="uppercase tracking-[.35em] text-xs font-black text-amber-500">
            Administration
          </p>
          <h1 className="text-3xl sm:text-4xl font-black mt-3">Platform Settings</h1>
          <p className="text-zinc-500 mt-3">
            Configure platform-wide behavior. Changes take effect immediately.
          </p>
        </div>

        <button
          onClick={handleSave}
          disabled={!dirty || isPending}
          className="rounded-2xl bg-amber-500 px-7 py-4 text-black font-black flex items-center gap-3 hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {isPending ? (
            <Loader2 size={18} className="animate-spin" />
          ) : (
            <Save size={18} />
          )}
          {isPending ? "Saving..." : dirty ? "Save Changes" : "Saved"}
        </button>
      </div>

      {form.maintenance && (
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 px-6 py-4 text-amber-200 text-sm">
          Maintenance mode is on. Non-admin users will see a 503 until you turn it off.
        </div>
      )}

      {/* General */}
      <Section icon={Settings2} title="General">
        <div className="grid md:grid-cols-2 gap-6">
          <Input
            label="Platform Name"
            value={form.platformName}
            onChange={(v) => update("platformName", v)}
          />
          <Input
            label="Support Email"
            value={form.supportEmail}
            onChange={(v) => update("supportEmail", v)}
          />
        </div>
      </Section>

      {/* Platform */}
      <Section icon={Globe} title="Platform Controls">
        <div className="space-y-5">
          <Toggle
            title="Maintenance Mode"
            description="Temporarily block non-admin traffic with a 503 response."
            value={form.maintenance}
            onChange={() => update("maintenance", !form.maintenance)}
          />
          <Toggle
            title="Allow Creator Registration"
            description="New users can register with the creator role."
            value={form.creatorRegistration}
            onChange={() =>
              update("creatorRegistration", !form.creatorRegistration)
            }
          />
          <Toggle
            title="Allow Fan Registration"
            description="New fan accounts can be created."
            value={form.allowFreeRegistration}
            onChange={() =>
              update("allowFreeRegistration", !form.allowFreeRegistration)
            }
          />
        </div>
      </Section>

      {/* Automation */}
      <Section icon={RefreshCw} title="Automation">
        <div className="space-y-5">
          <Toggle
            title="Auto Approve Creators"
            description="Creator applications are approved on submission."
            value={form.autoApproveCreators}
            onChange={() =>
              update("autoApproveCreators", !form.autoApproveCreators)
            }
          />
          <Toggle
            title="Auto Approve Content"
            description="Creator video uploads skip review and publish immediately."
            value={form.autoApproveContent}
            onChange={() =>
              update("autoApproveContent", !form.autoApproveContent)
            }
          />
          <Toggle
            title="Email Notifications"
            description="Send non-critical notification emails (password reset is always sent)."
            value={form.emailNotifications}
            onChange={() =>
              update("emailNotifications", !form.emailNotifications)
            }
          />
        </div>
      </Section>

      {/* Upload */}
      <Section icon={ImageIcon} title="Uploads & Membership">
        <div className="grid md:grid-cols-2 gap-6">
          <Input
            label="Maximum Upload Size (MB)"
            type="number"
            value={form.maxUploadSize}
            onChange={(v) => update("maxUploadSize", Number(v) || 0)}
          />
          <Select
            label="Default Membership"
            value={form.defaultMembership}
            onChange={(v) => update("defaultMembership", v)}
          />
        </div>
      </Section>

      {/* System Status */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <StatusCard
          icon={Database}
          title="Database"
          status={statusData?.status?.database}
        />
        <StatusCard
          icon={Server}
          title="Storage"
          status={statusData?.status?.storage}
        />
        <StatusCard
          icon={Mail}
          title="Email"
          status={statusData?.status?.email}
        />
        <StatusCard
          icon={Shield}
          title="Security"
          status={statusData?.status?.security}
        />
      </section>
    </div>
  );
}

function Section({ icon: Icon, title, children }) {
  return (
    <section className="rounded-[30px] border border-white/5 bg-[#090909] p-8">
      <div className="flex items-center gap-3 mb-8">
        <Icon className="text-amber-400" />
        <h2 className="text-2xl font-black">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function Input({ label, value, onChange, type = "text" }) {
  return (
    <div>
      <p className="text-sm font-bold mb-3">{label}</p>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-2xl border border-white/10 bg-black px-5 py-4 outline-none focus:border-amber-500"
      />
    </div>
  );
}

function Select({ label, value, onChange }) {
  return (
    <div>
      <p className="text-sm font-bold mb-3">{label}</p>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-2xl border border-white/10 bg-black px-5 py-4 outline-none focus:border-amber-500"
      >
        <option value="FREE">FREE</option>
        <option value="VIP">VIP</option>
        <option value="ELITE">ELITE</option>
      </select>
    </div>
  );
}

function Toggle({ title, description, value, onChange }) {
  return (
    <div className="flex items-start justify-between gap-6 rounded-2xl border border-white/5 bg-black/30 px-6 py-5">
      <div className="min-w-0">
        <p className="font-semibold">{title}</p>
        {description && (
          <p className="text-sm text-zinc-500 mt-1">{description}</p>
        )}
      </div>
      <button
        onClick={onChange}
        className={`relative h-8 w-16 shrink-0 rounded-full transition ${
          value ? "bg-green-500" : "bg-zinc-700"
        }`}
      >
        <div
          className={`absolute top-1 h-6 w-6 rounded-full bg-white transition-all ${
            value ? "left-9" : "left-1"
          }`}
        />
      </button>
    </div>
  );
}

const STATUS_STYLE = {
  healthy: { label: "Healthy", color: "text-green-400 bg-green-500/10" },
  connected: { label: "Connected", color: "text-green-400 bg-green-500/10" },
  protected: { label: "Protected", color: "text-blue-400 bg-blue-500/10" },
  degraded: { label: "Degraded", color: "text-red-400 bg-red-500/10" },
  unprotected: { label: "Unprotected", color: "text-red-400 bg-red-500/10" },
  not_configured: {
    label: "Not configured",
    color: "text-amber-400 bg-amber-500/10",
  },
};

function StatusCard({ icon: Icon, title, status }) {
  const meta =
    STATUS_STYLE[status] || {
      label: "Checking...",
      color: "text-zinc-400 bg-zinc-500/10",
    };

  return (
    <motion.div
      whileHover={HOVER}
      transition={SPRING}
      className="group rounded-[26px] border border-white/5 bg-[#090909] p-6 cursor-default"
    >
      <div
        className={`h-12 w-12 rounded-2xl flex items-center justify-center ${meta.color}`}
      >
        <Icon size={22} />
      </div>
      <h3 className="mt-6 text-xl font-black group-hover:text-amber-400 transition-colors">
        {title}
      </h3>
      <p className="mt-2 text-zinc-500">{meta.label}</p>
    </motion.div>
  );
}
