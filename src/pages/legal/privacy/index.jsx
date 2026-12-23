import LegalPage from "@/components/LegalPage";

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      lastUpdated="[Insert Date]"
      description="GDPR &amp; CCPA Compliant — Bryson Tyler Productions"
    >
      <p>
        This Privacy Policy explains how Bryson Tyler Productions ("we,"
        "us," or "our") collects, uses, shares, and protects personal
        information when you use the Bryson Tyler platform (the
        "Platform"). It is designed to comply with the EU General Data
        Protection Regulation (GDPR) and the California Consumer Privacy
        Act (CCPA).
      </p>

      <h2>1. Information We Collect</h2>
      <h3>Account Information</h3>
      <ul>
        <li>Name, username, email address, date of birth, and password</li>
        <li>Profile details, verification documents, and preferences</li>
      </ul>
      <h3>Payment Information</h3>
      <ul>
        <li>
          Billing details processed by third-party payment providers (we do
          not store full card numbers)
        </li>
        <li>Transaction history and subscription status</li>
      </ul>
      <h3>Messaging and Content</h3>
      <ul>
        <li>Messages sent between users</li>
        <li>Content you upload, view, or interact with</li>
      </ul>
      <h3>Automatically Collected Data</h3>
      <ul>
        <li>IP address, device information, browser type, and usage logs</li>
        <li>Cookies and similar tracking technologies</li>
      </ul>

      <h2>2. How We Use Your Information</h2>
      <ul>
        <li>To create and manage your account</li>
        <li>To process payments and manage subscriptions</li>
        <li>To enable private messaging and content delivery</li>
        <li>To improve the Platform and personalize your experience</li>
        <li>To prevent fraud, abuse, and illegal activity</li>
        <li>To comply with legal obligations</li>
      </ul>

      <h2>3. Legal Bases for Processing (GDPR)</h2>
      <ul>
        <li>Contract performance (providing the service you requested)</li>
        <li>Legitimate interests (security, improvement, fraud prevention)</li>
        <li>Consent (for non-essential cookies and certain marketing)</li>
        <li>Legal obligation</li>
      </ul>

      <h2>4. Your Rights</h2>
      <p>Under GDPR and CCPA you may have the right to:</p>
      <ul>
        <li>Access the personal information we hold about you</li>
        <li>Correct inaccurate information</li>
        <li>Delete your information (right to erasure)</li>
        <li>Restrict or object to certain processing</li>
        <li>Data portability</li>
        <li>
          Opt out of the sale of personal information (CCPA — we do not sell
          personal information)
        </li>
      </ul>

      <h2>5. Cookie Consent Banner</h2>
      <p>
        We use a cookie consent banner that provides granular options:
      </p>
      <ul>
        <li>
          <strong>Essential cookies</strong> (always active — required for
          login and security)
        </li>
        <li>
          <strong>Analytics cookies</strong> (optional)
        </li>
        <li>
          <strong>Marketing / preference cookies</strong> (optional)
        </li>
      </ul>
      <p>
        Users can accept all, reject non-essential, or customize their
        preferences. Consent is recorded and can be withdrawn at any time
        via account settings or the banner.
      </p>

      <h2>6. Data Retention &amp; Security</h2>
      <p>
        We retain information only as long as necessary for the purposes
        described. We implement appropriate technical and organizational
        security measures.
      </p>

      <h2>7. Contact &amp; Data Protection Officer</h2>
      <p>
        For privacy requests or questions, contact us at{" "}
        <a href="mailto:support@brysontyler.com">support@brysontyler.com</a>.
        EU users may also contact their local supervisory authority.
      </p>
    </LegalPage>
  );
}
