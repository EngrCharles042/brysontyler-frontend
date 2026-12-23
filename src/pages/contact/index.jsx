import { useState } from "react";
import { toast } from "react-toastify";
import { Mail, Loader2, Send, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SeoHead from "@/components/SeoHead";
import { httpPost } from "@/lib/http";

const SUBJECTS = [
  "Account",
  "Billing",
  "Content Report",
  "Technical",
  "Creator Support",
  "General",
  "Other",
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    username: "",
    subject: SUBJECTS[0],
    message: "",
  });
  const [confirmedAdult, setConfirmedAdult] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const onChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please fill in all required fields.");
      return;
    }
    if (!confirmedAdult) {
      toast.error("Please confirm you are 18 or older.");
      return;
    }
    setSubmitting(true);
    try {
      await httpPost("/public/contact", form);
      setSent(true);
      setForm({
        name: "",
        email: "",
        username: "",
        subject: SUBJECTS[0],
        message: "",
      });
      setConfirmedAdult(false);
    } catch (err) {
      toast.error(err?.message || "Could not send message. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <SeoHead
        title="Contact"
        description="Get in touch with the Bryson Tyler team — support, billing, moderation, DMCA and partnerships."
      />
      <Navbar />
      <main className="pt-28 pb-24 px-5 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <header className="mb-10 flex items-start gap-4">
            <div className="h-12 w-12 rounded-2xl bg-yellow-500/15 text-yellow-400 flex items-center justify-center">
              <Mail />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-yellow-400 font-black mb-2">
                Support
              </p>
              <h1 className="text-3xl sm:text-5xl font-black leading-tight">
                Contact us
              </h1>
              <p className="mt-3 text-zinc-400">
                We usually reply within 24 hours.
              </p>
            </div>
          </header>

          {sent ? (
            <div className="rounded-3xl border border-green-500/30 bg-green-500/5 p-8 text-center">
              <CheckCircle2 className="mx-auto text-green-400" size={40} />
              <h2 className="mt-4 text-2xl font-black">Message sent</h2>
              <p className="mt-2 text-zinc-400">
                Thanks — a team member will be in touch soon.
              </p>
              <button
                onClick={() => setSent(false)}
                className="mt-6 inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-zinc-900 px-5 py-3 text-sm font-bold hover:border-white/20 transition"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form
              onSubmit={submit}
              className="rounded-3xl border border-white/10 bg-zinc-900 p-6 sm:p-8 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <Field
                  label="Full name"
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  required
                />
                <Field
                  label="Email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={onChange}
                  required
                />
              </div>
              <Field
                label="Username (optional)"
                name="username"
                value={form.username}
                onChange={onChange}
              />
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-zinc-400">
                  Subject
                </label>
                <select
                  name="subject"
                  value={form.subject}
                  onChange={onChange}
                  className="mt-2 w-full rounded-xl bg-black border border-white/10 px-4 py-3 text-sm outline-none focus:border-yellow-500/60"
                >
                  {SUBJECTS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-zinc-400">
                  Message
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={onChange}
                  required
                  rows={6}
                  maxLength={4000}
                  className="mt-2 w-full resize-none rounded-xl bg-black border border-white/10 px-4 py-3 text-sm outline-none focus:border-yellow-500/60"
                  placeholder="How can we help?"
                />
              </div>
              <label className="flex items-start gap-3 text-xs text-zinc-400">
                <input
                  type="checkbox"
                  checked={confirmedAdult}
                  onChange={(e) => setConfirmedAdult(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-white/20 bg-black accent-yellow-500"
                />
                <span>I confirm I am 18 years old or older.</span>
              </label>

              <button
                type="submit"
                disabled={submitting || !confirmedAdult}
                className="inline-flex items-center gap-2 rounded-2xl bg-yellow-500 hover:bg-yellow-400 px-6 py-3 text-sm font-black text-black disabled:opacity-60 transition"
              >
                {submitting ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <Send size={16} />
                )}
                Send message
              </button>
            </form>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

function Field({ label, ...props }) {
  return (
    <div>
      <label className="text-xs font-bold uppercase tracking-widest text-zinc-400">
        {label}
      </label>
      <input
        {...props}
        className="mt-2 w-full rounded-xl bg-black border border-white/10 px-4 py-3 text-sm outline-none focus:border-yellow-500/60"
      />
    </div>
  );
}
