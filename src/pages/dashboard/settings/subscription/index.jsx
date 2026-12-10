import { useEffect, useState } from "react";
import {
  DollarSign,
  Gift,
  Lock,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { toast } from "react-toastify";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Toggle from "@/components/ui/Toggle";
import { useAuthStore } from "../../../../store/useAuthStore";
import { useUpdateSubscriptionPrice } from "@/hooks/useSubscribers";

export default function SubscriptionSettingsPage() {
  
const user = useAuthStore((state) => state.user);

const [settings, setSettings] = useState({
  monthlyPrice: user?.subscriptionPrice ?? 0,
  freeTrial: user?.freeTrial ?? false,
  trialDays: user?.trialDays ?? 0,
  acceptTips: user?.acceptTips ?? true,
  privateMessages: user?.privateMessages ?? true,
  livestreamAccess: user?.livestreamAccess ?? true,
  downloadableContent: user?.downloadableContent ?? false,
});

useEffect(() => {
  if (!user) return;

  setSettings({
    monthlyPrice: user.subscriptionPrice ?? 0,
    freeTrial: user.freeTrial ?? false,
    trialDays: user.trialDays ?? 0,
    acceptTips: user.acceptTips ?? true,
    privateMessages: user.privateMessages ?? true,
    livestreamAccess: user.livestreamAccess ?? true,
    downloadableContent: user.downloadableContent ?? false,
  });
}, [user]);
  const toggle = (key) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const { mutate: saveSettings, isPending: savingPrice } =
    useUpdateSubscriptionPrice();

  const handleSave = () => {
    const price = Number(settings.monthlyPrice);

    if (!Number.isFinite(price) || price < 0) {
      toast.error("Enter a valid price.");
      return;
    }

    saveSettings(
      {
        price,
        freeTrial: settings.freeTrial,
        trialDays: Number(settings.trialDays) || 0,
        acceptTips: settings.acceptTips,
        privateMessages: settings.privateMessages,
        livestreamAccess: settings.livestreamAccess,
        downloadableContent: settings.downloadableContent,
      },
      {
        onSuccess: () => toast.success("Subscription settings saved."),
        onError: (err) =>
          toast.error(err?.message || "Unable to save subscription settings."),
      }
    );
  };

  const features = [
    {
      key: "acceptTips",
      title: "Accept Fan Tips",
      desc: "Allow fans to send direct tips."
    },
    {
      key: "privateMessages",
      title: "Private Messaging",
      desc: "Subscribers can send private messages."
    },
    {
      key: "livestreamAccess",
      title: "Subscribers-only Livestreams",
      desc: "Only paying members can join live sessions."
    },
    {
      key: "downloadableContent",
      title: "Downloadable Content",
      desc: "Allow premium members to download videos."
    },
  ];

  return (
    <div className="space-y-10">

      <div>
        <p className="text-yellow-400 uppercase tracking-[0.25em] text-xs font-black">
          Monetization
        </p>

        <h1 className="text-4xl font-black mt-2">
          Subscription Settings
        </h1>

        <p className="text-zinc-500 mt-3">
          Control how your fans subscribe to your content.
        </p>
      </div>

      {/* Pricing */}

      <div className="rounded-3xl bg-zinc-900 border border-white/5 p-5 sm:p-8">

        <div className="flex items-center gap-3 mb-6">

          <DollarSign className="text-yellow-400" />

          <h2 className="text-xl font-black">
            Monthly Subscription
          </h2>

        </div>

        <div className="max-w-sm">

          <label className="text-xs uppercase tracking-widest text-zinc-500 font-bold">
            Price ($)
          </label>

          <Input
  type="number"
  value={settings?.monthlyPrice ?? ""}
  onChange={(e) =>
    setSettings((prev) => ({
      ...prev,
      monthlyPrice: Number(e.target.value),
    }))
  }
/>

        </div>

      </div>

      {/* Free Trial */}

      <div className="rounded-3xl bg-zinc-900 border border-white/5 p-8">

        <div className="flex flex-col sm:flex-row gap-5 sm:items-center sm:justify-between">

          <div>

            <h2 className="font-black text-xl">
              Free Trial
            </h2>

            <p className="text-zinc-500 mt-2">
              Let new subscribers try your page for free.
            </p>

          </div>

          <Toggle
            checked={!!settings?.freeTrial}
            onChange={() => toggle("freeTrial")}
            ariaLabel="Free trial"
          />

        </div>

        {settings?.freeTrial && (
          <div className="mt-6 max-w-xs">

            <label className="text-xs uppercase tracking-widest text-zinc-500 font-bold">
              Trial Days
            </label>

            <Input
              type="number"
              value={settings?.trialDays ?? ""}
              onChange={(e) =>
                setSettings((prev) => ({
                  ...prev,
                  trialDays: Number(e.target.value),
                }))
              }
            />

          </div>
        )}

      </div>

      {/* Subscriber Features */}

      <div className="space-y-5">

        {features.map((item)=>(

          <div
            key={item.key}
            className="bg-zinc-900 border border-white/5 rounded-3xl p-6 flex flex-col sm:flex-row gap-5 sm:items-center sm:justify-between"
          >

            <div>

              <h2 className="font-bold">
                {item.title}
              </h2>

              <p className="text-sm text-zinc-500 mt-1">
                {item.desc}
              </p>

            </div>

            <Toggle
              checked={!!settings?.[item.key]}
              onChange={() => toggle(item.key)}
              ariaLabel={item.title}
            />

          </div>

        ))}

      </div>

      {/* Summary */}

      <div className="flex flex-col sm:flex-row gap-5 sm:items-center sm:justify-between rounded-3xl border border-yellow-500/20 bg-yellow-500/5 p-6">

        <div className="flex gap-3">

          <Gift className="text-yellow-400 mt-1"/>

          <div>

            <h3 className="font-black">
              Subscriber Benefits
            </h3>

           <p className="text-zinc-400 mt-2 leading-7">
  Fans will pay
  <span className="text-yellow-400 font-bold">
    {" "}${settings?.monthlyPrice ?? 0}/month
  </span>

  {settings?.freeTrial
    ? ` after a ${settings?.trialDays || 0}-day free trial.`
    : "."}
</p>

          </div>

        </div>

      </div>

      <Button
        onClick={handleSave}
        disabled={savingPrice}
        className="bg-yellow-500 text-black w-full py-4 font-black rounded-2xl disabled:opacity-60 flex items-center justify-center"
      >

        {savingPrice ? (
          <>
            <Loader2 size={18} className="mr-2 animate-spin" />
            Saving...
          </>
        ) : (
          <>
            <CheckCircle2 className="mr-2" />
            SAVE SUBSCRIPTION SETTINGS
          </>
        )}

      </Button>

    </div>
  );
}