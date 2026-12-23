import LegalPage from "@/components/LegalPage";

export default function DmcaPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Reporting & DMCA"
      lastUpdated="[Insert Date]"
      description="How to report content, request takedowns under the DMCA, and report non-consensual intimate imagery."
    >
      <p className="rounded-2xl border border-yellow-500/20 bg-yellow-500/5 p-5 text-sm text-yellow-100">
        <strong>Placeholder.</strong> Paste the full Reporting &amp; DMCA
        policy text here when approved. The structure below is a starting
        outline.
      </p>

      <h2>1. General Reporting</h2>
      <p>
        To report content that violates our Terms of Service or Community
        Guidelines, use the in-product "Report" option or email{" "}
        <a href="mailto:[insert abuse email]">[insert abuse email]</a>.
      </p>

      <h2>2. DMCA Copyright Notices</h2>
      <p>
        If you believe content on the Platform infringes your copyright,
        send a notice to our designated DMCA agent containing:
      </p>
      <ul>
        <li>A physical or electronic signature of the copyright owner or authorized agent.</li>
        <li>Identification of the copyrighted work claimed to be infringed.</li>
        <li>Identification of the allegedly infringing material (URL).</li>
        <li>Your contact information (name, address, phone, email).</li>
        <li>
          A statement of good-faith belief that use is not authorized by
          the owner, agent, or law.
        </li>
        <li>
          A statement, under penalty of perjury, that the information is
          accurate and you are authorized to act on behalf of the owner.
        </li>
      </ul>
      <p>
        <strong>Designated DMCA Agent:</strong>
        <br />
        [Insert agent name]
        <br />
        [Insert mailing address]
        <br />
        Email: <a href="mailto:[insert DMCA email]">[insert DMCA email]</a>
      </p>

      <h2>3. Counter-Notice</h2>
      <p>
        If your content was removed and you believe this was in error, you
        may send a counter-notice to the address above containing the
        statutory elements required by 17 U.S.C. § 512(g).
      </p>

      <h2>4. Non-Consensual Intimate Imagery (NCII)</h2>
      <p>
        Reports of non-consensual intimate imagery or content depicting the
        apparent likeness of a real person without their consent (including
        AI-generated likeness) will be reviewed and removed within 48 hours
        of a verified report, consistent with the TAKE IT DOWN Act. Email{" "}
        <a href="mailto:[insert NCII email]">[insert NCII email]</a> with
        the URL and a sworn statement of non-consent.
      </p>

      <h2>5. Child Safety</h2>
      <p>
        We have zero tolerance for CSAM. Reports are escalated immediately
        and, where required, referred to NCMEC and law enforcement.
      </p>

      <h2>6. Repeat Infringers</h2>
      <p>
        We terminate accounts of repeat infringers in appropriate
        circumstances.
      </p>
    </LegalPage>
  );
}
