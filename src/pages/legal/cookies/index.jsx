import LegalPage from "@/components/LegalPage";

export default function CookiePolicyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Cookie Policy"
      lastUpdated="[Insert Date]"
      description="How we use cookies and similar technologies."
    >
      <p className="rounded-2xl border border-yellow-500/20 bg-yellow-500/5 p-5 text-sm text-yellow-100">
        <strong>Placeholder.</strong> Paste the final Cookie Policy here.
      </p>

      <h2>What are cookies?</h2>
      <p>
        Cookies are small text files stored on your device. We use cookies
        and similar technologies (local storage, service worker) to provide
        and improve the Platform.
      </p>

      <h2>Categories we use</h2>
      <ul>
        <li>
          <strong>Essential:</strong> required for sign-in, security, and
          core features.
        </li>
        <li>
          <strong>Preferences:</strong> remember your settings and age-gate
          acknowledgement.
        </li>
        <li>
          <strong>Analytics:</strong> anonymous usage stats to help us
          improve.
        </li>
      </ul>

      <h2>Your choices</h2>
      <p>
        You can clear cookies via your browser settings. Clearing essential
        cookies will sign you out.
      </p>
    </LegalPage>
  );
}
