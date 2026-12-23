import { useState } from "react";
import { useSearchParams, useRouter } from "@/compat/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Link from "@/compat/Link";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { useSignUp } from "@/hooks/useAuth";
import { useReferrerPreview } from "@/hooks/useReferral";

import { useEffect } from "react";



const fanSchema = z.object({
  name: z.string().min(2, "Full name is required"),
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Minimum 6 characters"),
  role: z.enum(["fan", "creator"]),
});

export default function SignupPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const role = searchParams.get("role") || "fan";
  const plan = searchParams.get("plan");
  const ref = searchParams.get("ref");

  useEffect(() => {
    if (ref) {
      try {
        localStorage.setItem("brysontyler_ref", ref);
      } catch (_) {}
    }
  }, [ref]);

  const { mutateAsync, isPending } = useSignUp();

  useEffect(() => {
  console.log("Signup mounted");

  return () => console.log("Signup unmounted");
}, []);

  const [showPassword, setShowPassword] =
    useState(false);

  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(fanSchema),
    defaultValues: {
      role,
    },
  });

  const onSubmit = async (data) => {
    let refCode = ref;
    if (!refCode) {
      try {
        refCode = localStorage.getItem("brysontyler_ref") || null;
      } catch (_) {}
    }
    await mutateAsync({ ...data, ref: refCode || undefined });
    try {
      localStorage.removeItem("brysontyler_ref");
    } catch (_) {}

    if (role === "creator") {
      router.push("/CreatorProfilePage");
    } else if (plan && plan.toUpperCase() !== "FREE") {
      router.push(`/dashboard/membership?plan=${plan.toUpperCase()}`);
    } else {
      router.push("/dashboard");
    }
  };

  return (
    <div className="space-y-8">
      {ref && <ReferralBadge code={ref} />}
      <div className="text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-yellow-500/20 bg-yellow-500/10 px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-yellow-300">
          {role === "creator" ? (
            <>
              <Sparkles size={14} />
              Creator Application
            </>
          ) : (
            <>
              <ShieldCheck size={14} />
              Fan Membership
            </>
          )}
        </div>

        <h1 className="mt-6 text-4xl font-black tracking-tight">
          {role === "creator"
            ? "Become a Creator"
            : "Create Your Account"}
        </h1>

        <p className="mt-3 text-zinc-400">
          {role === "creator"
            ? "Build your audience, earn subscriptions and go live."
            : "Join thousands of fans enjoying exclusive content."}
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5"
      >
        <input
          type="hidden"
          {...register("role")}
        />

        <div className="relative">
          <User
            className="absolute left-4 top-4 text-zinc-500"
            size={18}
          />

          <Input
            {...register("name")}
            placeholder="Full Name"
            className="pl-12"
            error={errors.name?.message}
          />
        </div>

        <div className="relative">
          <Mail
            className="absolute left-4 top-4 text-zinc-500"
            size={18}
          />

          <Input
            {...register("email")}
            type="email"
            placeholder="Email Address"
            className="pl-12"
            error={errors.email?.message}
          />
        </div>

        <div className="relative">
          <Lock
            className="absolute left-4 top-4 text-zinc-500"
            size={18}
          />

          <Input
            {...register("password")}
            type={
              showPassword ? "text" : "password"
            }
            placeholder="Password"
            className="pl-12 pr-12"
            error={errors.password?.message}
          />

          <button
            type="button"
            onClick={() =>
              setShowPassword(!showPassword)
            }
            className="absolute right-4 top-4 text-zinc-500 hover:text-white"
          >
            {showPassword ? (
              <EyeOff size={18} />
            ) : (
              <Eye size={18} />
            )}
          </button>
        </div>

        <label className="flex items-start gap-3 text-xs text-zinc-400">
          <input
            type="checkbox"
            checked={agreedToTerms}
            onChange={(e) => setAgreedToTerms(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-white/20 bg-black accent-yellow-500"
          />
          <span>
            I confirm I am at least 18 years old and agree to the{" "}
            <Link to="/terms" className="text-yellow-400 hover:underline">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link to="/privacy" className="text-yellow-400 hover:underline">
              Privacy Policy
            </Link>
            .
          </span>
        </label>

        <Button
          type="submit"
          isLoading={isPending}
          disabled={!agreedToTerms}
          className="h-14 w-full text-lg"
        >
          {isPending
            ? "Creating Account..."
            : role === "creator"
            ? "Apply as Creator"
            : "Create Account"}
        </Button>
      </form>

      <div className="rounded-2xl border border-white/5 bg-zinc-900/50 p-5">
        <div className="flex items-start gap-3">
          <ShieldCheck
            className="mt-1 text-green-400"
            size={18}
          />

          <div>
            <h4 className="font-bold">
              Your information is secure
            </h4>

            <p className="mt-1 text-sm text-zinc-400">
              Email verification, encrypted
              passwords, secure payments and
              complete privacy.
            </p>
          </div>
        </div>
      </div>

      <div className="text-center text-sm text-zinc-400">
        Already have an account?{" "}
        <Link
          href={plan ? `/login?plan=${plan}` : "/login"}
          className="font-bold text-yellow-400 hover:text-yellow-300"
        >
          Login
        </Link>
      </div>
    </div>
  );
}

function ReferralBadge({ code }) {
  const { data } = useReferrerPreview(code);
  if (!data?.valid) return null;
  const name = data.referrer?.name || "A creator";
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-yellow-500/30 bg-yellow-500/5 px-4 py-3">
      {data.referrer?.profileImage ? (
        <img
          src={data.referrer.profileImage}
          alt=""
          className="h-9 w-9 rounded-full object-cover border border-yellow-500/40"
        />
      ) : (
        <div className="h-9 w-9 rounded-full bg-yellow-500/20 flex items-center justify-center text-yellow-300 font-black">
          {name.charAt(0).toUpperCase()}
        </div>
      )}
      <div className="text-sm leading-tight">
        <p className="font-bold">You were invited by {name}</p>
        <p className="text-xs text-yellow-200/80">
          Finish signing up to join them on Bryson Tyler.
        </p>
      </div>
    </div>
  );
}