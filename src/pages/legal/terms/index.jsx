import LegalPage from "@/components/LegalPage";

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms of Service"
      lastUpdated="[Insert Date]"
      description="These Terms of Service govern your access to and use of the Bryson Tyler platform."
    >
      <p>
        These Terms of Service ("Terms") govern your access to and use of the
        Bryson Tyler platform (the "Platform"), including the website at
        brysontyler.com and related services. By creating an account,
        accessing the Platform, or using any services, you agree to these
        Terms. If you do not agree, do not use the Platform.
      </p>
      <p>
        The Platform is operated by Bryson Tyler Productions ("we," "us," or
        "our"). These Terms apply to all users, including Fans and Creators.
      </p>

      <h2>1. Eligibility and Age Requirement</h2>
      <p>
        You must be at least 18 years of age to use the Platform. By using
        the Platform, you represent and warrant that you are at least 18
        years old. We may require age verification at any time. Accounts
        created by individuals under 18 will be terminated immediately.
      </p>

      <h2>2. Definitions</h2>
      <ul>
        <li>
          <strong>Fan:</strong> A user who accesses content, subscribes to
          Creators, purchases pay-per-view content, sends tips, participates
          in livestreams, or uses messaging features.
        </li>
        <li>
          <strong>Creator:</strong> A user who uploads, posts, livestreams,
          or otherwise makes content available on the Platform for
          monetization.
        </li>
        <li>
          <strong>Content:</strong> Any photos, videos, livestreams,
          messages, text, or other materials posted or shared on the
          Platform.
        </li>
      </ul>

      <h2>3. Account Registration</h2>
      <p>
        You must provide accurate information when creating an account. You
        are responsible for maintaining the confidentiality of your login
        credentials. You may not share your account or allow others to
        access it. We reserve the right to suspend or terminate accounts
        that violate these Terms.
      </p>

      <h2>4. Creator Terms</h2>
      <p>Creators must:</p>
      <ul>
        <li>Be at least 18 years old and provide any required age and identity verification.</li>
        <li>
          Own or have all necessary rights, licenses, and consents for all
          Content they upload, including written consent from any other
          individuals appearing in the Content.
        </li>
        <li>
          Comply with all applicable laws, including 18 U.S.C. § 2257
          record-keeping requirements (where applicable). Creators are
          responsible for maintaining required records.
        </li>
        <li>
          Not post or attempt to monetize any Content involving minors,
          non-consensual acts, or illegal activity.
        </li>
        <li>
          Set their own subscription prices, pay-per-view rates, and tip
          preferences, subject to Platform minimums and maximums.
        </li>
        <li>
          Understand that we may promote or feature Creator Content at our
          discretion.
        </li>
      </ul>
      <p>
        Creators grant the Platform a non-exclusive, worldwide license to
        host, display, stream, and distribute their Content for the purpose
        of operating the service. Creators retain ownership of their
        Content.
      </p>

      <h2>5. Fan Terms</h2>
      <p>Fans must:</p>
      <ul>
        <li>Be at least 18 years old.</li>
        <li>Use the Platform only for personal, non-commercial purposes.</li>
        <li>
          Not redistribute, download for redistribution, screenshot, record,
          or otherwise share Creator Content outside the Platform without
          the Creator's express permission.
        </li>
        <li>
          Respect Creator boundaries and not engage in harassment, spam, or
          abusive messaging.
        </li>
      </ul>
      <p>
        Subscriptions and purchases are between the Fan and the Creator,
        facilitated by the Platform. Fans are responsible for reviewing a
        Creator's content and pricing before purchasing.
      </p>

      <h2>6. Prohibited Content and Conduct</h2>
      <p>The following are strictly prohibited for all users:</p>
      <ul>
        <li>Any Content involving individuals under 18 years of age.</li>
        <li>
          Non-consensual content, including content obtained without clear
          consent or involving non-consensual acts.
        </li>
        <li>Content that promotes or depicts illegal activity.</li>
        <li>
          Harassment, threats, doxxing, or abusive behavior toward other
          users.
        </li>
        <li>Impersonation of others.</li>
        <li>Spam, scams, or fraudulent activity.</li>
        <li>Content that infringes intellectual property rights.</li>
      </ul>
      <p>
        We reserve the right to remove Content and suspend or terminate
        accounts that violate these rules, with or without notice.
      </p>

      <h2>7. Payments, Subscriptions, and Billing</h2>
      <ul>
        <li>
          Fans may purchase subscriptions, pay-per-view content, tips, or
          livestream access.
        </li>
        <li>
          All payments are processed through third-party payment providers.
          You agree to their terms as well.
        </li>
        <li>
          Subscriptions renew automatically until canceled by the Fan.
          Cancellation takes effect at the end of the current billing
          period.
        </li>
        <li>
          Creators receive a percentage of revenue as determined by the
          Platform's current revenue share (subject to change with notice).
          Payout schedules and methods are described in the Creator
          dashboard or separate payout policy.
        </li>
        <li>
          All sales are final except where required by law. We do not
          guarantee refunds.
        </li>
      </ul>

      <h2>8. Intellectual Property</h2>
      <p>
        The Platform and its branding are owned by Bryson Tyler Productions.
        Creators retain ownership of their Content but grant us the license
        described in Section 4. Fans receive a limited, non-transferable
        license to view Content for personal use only.
      </p>

      <h2>9. Termination</h2>
      <p>
        We may suspend or terminate your account at any time for violation
        of these Terms, illegal activity, or for any other reason at our
        discretion. You may stop using the Platform at any time. Upon
        termination, your access to Content and features ends.
      </p>

      <h2>10. Disclaimers and Limitation of Liability</h2>
      <p>
        The Platform is provided "as is." We do not guarantee uninterrupted
        service, specific earnings for Creators, or that Content will meet
        your expectations. To the fullest extent permitted by law, we are
        not liable for any indirect, incidental, or consequential damages
        arising from your use of the Platform.
      </p>

      <h2>11. Changes to These Terms</h2>
      <p>
        We may update these Terms from time to time. Continued use of the
        Platform after changes constitutes acceptance of the revised Terms.
        We will provide notice of material changes where required.
      </p>

      <h2>12. Contact</h2>
      <p>
        For questions about these Terms, contact us at{" "}
        <a href="mailto:support@brysontyler.com">support@brysontyler.com</a>.
      </p>

      <p className="pt-6 italic text-zinc-500">
        By using the Platform, you acknowledge that you have read,
        understood, and agree to these Terms of Service.
      </p>
    </LegalPage>
  );
}
