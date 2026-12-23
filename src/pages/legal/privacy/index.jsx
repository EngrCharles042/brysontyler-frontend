import LegalPage from "@/components/LegalPage";

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      lastUpdated="[Insert Date]"
      description="How we collect, use, and protect your personal information, including rights under GDPR and CCPA."
    >
      <p className="rounded-2xl border border-yellow-500/20 bg-yellow-500/5 p-5 text-sm text-yellow-100">
        <strong>Placeholder.</strong> Paste the full Privacy Policy
        (GDPR/CCPA) text here when your lawyer approves it. The structure
        below is a starting outline.
      </p>

      <h2>1. Who We Are</h2>
      <p>
        Bryson Tyler Productions operates the Platform at brysontyler.com.
        This Privacy Policy explains how we collect, use, disclose and
        safeguard your information when you use our service.
      </p>

      <h2>2. Information We Collect</h2>
      <ul>
        <li>
          <strong>Account data:</strong> name, email, password, role
          (fan/creator), date of birth, country.
        </li>
        <li>
          <strong>Payment data:</strong> processed by our third-party
          payment providers; we do not store full card details.
        </li>
        <li>
          <strong>Content data:</strong> posts, messages, livestream
          activity, tips.
        </li>
        <li>
          <strong>Technical data:</strong> IP address, device, browser,
          cookies, analytics.
        </li>
        <li>
          <strong>Verification data (Creators):</strong> government ID and
          other KYC materials as required by law.
        </li>
      </ul>

      <h2>3. How We Use Your Information</h2>
      <ul>
        <li>Operating and improving the Platform.</li>
        <li>Processing payments and payouts.</li>
        <li>Enforcing our Terms and preventing fraud.</li>
        <li>Communicating with you about your account and the service.</li>
        <li>Complying with legal obligations (including 18 U.S.C. § 2257).</li>
      </ul>

      <h2>4. Sharing of Information</h2>
      <p>
        We do not sell personal information. We share data only with
        third-party payment processors, cloud/CDN providers, moderation
        partners, and when required by law.
      </p>

      <h2>5. Your Rights</h2>
      <ul>
        <li>
          <strong>GDPR (EU/UK):</strong> access, rectification, erasure,
          restriction, portability, and objection. Contact us to exercise
          these rights.
        </li>
        <li>
          <strong>CCPA (California):</strong> right to know, delete, correct
          and opt out of "sale" or "sharing" of personal information. We
          do not sell personal information.
        </li>
        <li>
          <strong>Marketing opt-out:</strong> unsubscribe link in every
          marketing email.
        </li>
      </ul>

      <h2>6. Cookies &amp; Tracking</h2>
      <p>
        We use essential cookies for sign-in and session, and optional
        cookies for analytics and personalization. See our Cookie Policy for
        details.
      </p>

      <h2>7. Data Retention</h2>
      <p>
        We retain data for as long as needed to provide the service and to
        comply with legal obligations. 2257 records are retained for the
        legally required period.
      </p>

      <h2>8. International Transfers</h2>
      <p>
        We may process data in the United States and other jurisdictions.
        Where required, we rely on Standard Contractual Clauses and
        equivalent safeguards for cross-border transfers.
      </p>

      <h2>9. Security</h2>
      <p>
        We implement technical and organizational safeguards appropriate
        for the sensitivity of the data we handle. No system is 100%
        secure.
      </p>

      <h2>10. Children's Privacy</h2>
      <p>
        The Platform is strictly 18+. We do not knowingly collect data from
        anyone under 18. Any such account will be terminated and its data
        deleted.
      </p>

      <h2>11. Changes to this Policy</h2>
      <p>
        We may update this Policy. Material changes will be notified where
        required. Continued use after changes constitutes acceptance.
      </p>

      <h2>12. Contact</h2>
      <p>
        Data Protection Officer:{" "}
        <a href="mailto:[insert DPO email]">[insert DPO email]</a>
      </p>
    </LegalPage>
  );
}
