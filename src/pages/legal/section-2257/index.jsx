import LegalPage from "@/components/LegalPage";

export default function Section2257Page() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="18 U.S.C. § 2257 Compliance Statement"
      lastUpdated="[Insert Date]"
      description="Record-keeping statement under 18 U.S.C. § 2257 and § 2257A."
    >
      <p className="rounded-2xl border border-yellow-500/20 bg-yellow-500/5 p-5 text-sm text-yellow-100">
        <strong>Placeholder.</strong> Paste the final 2257 Compliance
        Statement when approved by counsel. The structure below is a
        starting outline.
      </p>

      <h2>1. Statement</h2>
      <p>
        All models, actors, actresses and other persons who appear in any
        visual depiction of actual sexually explicit conduct appearing or
        otherwise contained on the Platform were over the age of eighteen
        (18) years at the time the visual depictions were created.
      </p>

      <h2>2. Records Custodian</h2>
      <p>
        Records required to be maintained pursuant to 18 U.S.C. § 2257 and
        § 2257A are kept by the following Custodian of Records:
      </p>
      <p>
        [Insert custodian name]
        <br />
        [Insert mailing address]
        <br />
        Email:{" "}
        <a href="mailto:support@brysontyler.com">support@brysontyler.com</a>
      </p>

      <h2>3. Contact for Verification</h2>
      <p>
        Requests to verify records may be submitted in writing to the
        Custodian of Records at the address above.
      </p>
    </LegalPage>
  );
}
