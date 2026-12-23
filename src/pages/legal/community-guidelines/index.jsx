import LegalPage from "@/components/LegalPage";

export default function CommunityGuidelinesPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Community Guidelines"
      lastUpdated="[Insert Date]"
      description="The rules of the road for Fans and Creators on Bryson Tyler."
    >
      <p className="rounded-2xl border border-yellow-500/20 bg-yellow-500/5 p-5 text-sm text-yellow-100">
        <strong>Placeholder.</strong> Paste the final Community Guidelines
        text here when approved. The structure below is a starting outline.
      </p>

      <h2>Respect comes first</h2>
      <ul>
        <li>No harassment, threats, doxxing, or hate speech.</li>
        <li>No impersonation. Be yourself.</li>
        <li>Honor every creator's limits and boundaries.</li>
      </ul>

      <h2>Age &amp; Consent</h2>
      <ul>
        <li>18+ only. Zero tolerance for underage content.</li>
        <li>Every person depicted must have consented on the record.</li>
      </ul>

      <h2>Keep it legal</h2>
      <ul>
        <li>No content depicting illegal activity.</li>
        <li>No copyrighted material you don't own or have license to post.</li>
        <li>No non-consensual intimate imagery or deepfakes.</li>
      </ul>

      <h2>Keep the economy honest</h2>
      <ul>
        <li>No fraud, chargeback abuse, or payment scams.</li>
        <li>No price circumvention outside the Platform.</li>
      </ul>

      <h2>Enforcement</h2>
      <p>
        We may warn, restrict, remove content, or terminate accounts for
        violations. Appeals are reviewed case-by-case.
      </p>
    </LegalPage>
  );
}
