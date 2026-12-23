import { useState } from "react";
import { ChevronDown, LifeBuoy } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SeoHead from "@/components/SeoHead";
import { Link } from "react-router-dom";

const SECTIONS = [
  {
    title: "Getting started",
    items: [
      {
        q: "How do I create an account?",
        a: "Click Sign Up in the top right, pick Fan or Creator, enter your details, and confirm you are 18+.",
      },
      {
        q: "How do I become a creator?",
        a: "Sign up as a creator, complete your profile and ID verification, then submit your application. Our team reviews applications within 48 hours.",
      },
      {
        q: "What does it cost to join?",
        a: "Signing up is free. Membership plans (Fan, VIP, Elite) are shown on the Membership page.",
      },
    ],
  },
  {
    title: "Content & streaming",
    items: [
      {
        q: "Why is my video taking time to appear?",
        a: "Videos go through a short moderation review before they are published. Images and status updates publish immediately.",
      },
      {
        q: "How do I go live?",
        a: "From your Creator dashboard, open Live, start a new session, and share the room link with your followers.",
      },
      {
        q: "Can I comment and react on posts?",
        a: "Yes. Every post and update has reactions, comments, and often a poll.",
      },
    ],
  },
  {
    title: "Payments & payouts",
    items: [
      {
        q: "How do payouts work?",
        a: "Creators receive a share of every membership upgrade, subscription and tip. Payouts are requested from the Payouts page.",
      },
      {
        q: "Are refunds available?",
        a: "All sales are final except where required by law. Contact us for exceptional cases.",
      },
      {
        q: "Is my payment information secure?",
        a: "Payments are processed by trusted third-party providers; we never store full card details.",
      },
    ],
  },
  {
    title: "Safety & reporting",
    items: [
      {
        q: "How do I report abusive content?",
        a: "Use the Report option on any post, or email our abuse team from the Contact page.",
      },
      {
        q: "What is your age policy?",
        a: "The Platform is strictly 18+. Accounts belonging to anyone under 18 are terminated and removed.",
      },
    ],
  },
];

export default function HelpCenterPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <SeoHead
        title="Help Center"
        description="Answers to common questions about Bryson Tyler: creator signup, streaming, payments and safety."
      />
      <Navbar />
      <main className="pt-28 pb-24 px-5 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <header className="mb-10 flex items-start gap-4">
            <div className="h-12 w-12 rounded-2xl bg-yellow-500/15 text-yellow-400 flex items-center justify-center">
              <LifeBuoy />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-yellow-400 font-black mb-2">
                Support
              </p>
              <h1 className="text-3xl sm:text-5xl font-black leading-tight">
                Help Center
              </h1>
              <p className="mt-3 text-zinc-400">
                Find answers quickly, or{" "}
                <Link to="/contact" className="text-yellow-400 hover:underline">
                  reach out to our team
                </Link>
                .
              </p>
            </div>
          </header>

          <div className="space-y-10">
            {SECTIONS.map((s) => (
              <section key={s.title}>
                <h2 className="text-xl font-black mb-4">{s.title}</h2>
                <div className="space-y-3">
                  {s.items.map((item) => (
                    <FaqItem key={item.q} q={item.q} a={item.a} />
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-14 rounded-3xl border border-yellow-500/20 bg-yellow-500/5 p-8 text-center">
            <p className="font-black text-lg">Still need help?</p>
            <p className="text-zinc-400 mt-2">
              Our team usually replies within 24 hours.
            </p>
            <Link
              to="/contact"
              className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-yellow-500 hover:bg-yellow-400 px-6 py-3 text-sm font-black text-black transition"
            >
              Contact support
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-900">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-sm sm:text-base font-bold"
      >
        <span>{q}</span>
        <ChevronDown
          size={16}
          className={`shrink-0 text-zinc-400 transition ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      {open && (
        <div className="px-5 pb-5 text-sm text-zinc-300 leading-7">{a}</div>
      )}
    </div>
  );
}
