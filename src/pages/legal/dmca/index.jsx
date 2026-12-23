import LegalPage from "@/components/LegalPage";

export default function DmcaPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Reporting System &amp; DMCA Policy"
      lastUpdated="[Insert Date]"
      description="Bryson Tyler Productions takes reports of illegal content, non-consensual material, underage content, and harassment seriously."
    >
      <p>
        We take reports of illegal content, non-consensual material,
        underage content, and harassment seriously. This document outlines
        our reporting process and DMCA takedown procedure.
      </p>

      <h2>1. What You Can Report</h2>
      <ul>
        <li>Content involving minors (under 18)</li>
        <li>Non-consensual content or revenge content</li>
        <li>Harassment, threats, or abusive behavior</li>
        <li>Illegal activity</li>
        <li>Copyright infringement (see DMCA section below)</li>
      </ul>

      <h2>2. How to Submit a Report</h2>
      <p>Users can report content or accounts through:</p>
      <ul>
        <li>In-platform report buttons on posts, profiles, and messages</li>
        <li>
          Email to{" "}
          <a href="mailto:support@brysontyler.com">support@brysontyler.com</a>
        </li>
      </ul>
      <p>
        Include as much detail as possible: URLs, usernames, description of
        the issue, and any supporting information.
      </p>

      <h2>3. Response Process</h2>
      <ul>
        <li>
          Reports involving potential underage content or illegal material
          are prioritized and reviewed as quickly as possible.
        </li>
        <li>We aim to review most reports within 24–48 hours.</li>
        <li>
          Appropriate action may include content removal, account
          suspension, permanent ban, or reporting to law enforcement.
        </li>
        <li>
          Reporters may receive a confirmation that their report was
          received (where appropriate).
        </li>
      </ul>

      <h2>4. DMCA Copyright Takedown</h2>
      <p>
        To submit a DMCA takedown notice, send the following information to
        our designated agent:
      </p>
      <ul>
        <li>Your physical or electronic signature</li>
        <li>Identification of the copyrighted work</li>
        <li>
          Identification of the infringing material and its location on the
          Platform
        </li>
        <li>Your contact information</li>
        <li>
          A statement of good faith belief that the use is not authorized
        </li>
        <li>
          A statement under penalty of perjury that the information is
          accurate and you are authorized to act
        </li>
      </ul>
      <p>
        <strong>Designated DMCA Agent</strong>
        <br />
        [Insert Agent Name]
        <br />
        <a href="mailto:support@brysontyler.com">support@brysontyler.com</a>
        <br />
        [Insert Mailing Address if required]
      </p>

      <h2>5. Counter-Notification</h2>
      <p>
        If your content was removed due to a DMCA notice and you believe it
        was a mistake, you may submit a counter-notification. We will
        forward valid counter-notifications to the original complainant as
        required by law.
      </p>

      <h2>6. False Reports</h2>
      <p>
        Submitting false or malicious reports may result in account
        restrictions.
      </p>
    </LegalPage>
  );
}
