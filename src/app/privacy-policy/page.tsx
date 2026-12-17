import { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { business } from "@/data/business";

export const metadata: Metadata = buildMetadata(
  "Privacy Policy",
  "How Eye Smart Security Systems collects, uses and protects your personal data under India's Digital Personal Data Protection Act, 2023, and how to contact our Grievance Officer.",
  "/privacy-policy"
);

const LAST_UPDATED = "17 December 2026";

// NOTE: drafted for the Digital Personal Data Protection Act, 2023 (DPDP Act).
// Have it reviewed by the business owner / a legal advisor before launch (docs/content-intake.md).
const grievanceOfficer = {
  name: "Sonu Verma",
  email: "vermasonu4027@gmail.com",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        title="Privacy Policy"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
      />
      <article className="prose prose-slate container max-w-3xl py-16">
        <p className="text-sm text-muted-foreground">Last updated: {LAST_UPDATED}</p>
        <p>
          {business.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;), {business.address.street},{" "}
          {business.address.city}, {business.address.state} {business.address.postalCode}, is the Data
          Fiduciary for personal data collected through this website. This policy explains what we collect,
          why, and your rights under the Digital Personal Data Protection Act, 2023.
        </p>

        <h2>What we collect</h2>
        <ul>
          <li>
            <strong>Enquiry and site-survey forms:</strong> your name, mobile number, city, the service or
            package you are interested in, and optionally your email address and message.
          </li>
          <li>
            <strong>Callback / WhatsApp requests:</strong> the mobile number you enter, sent to us through
            WhatsApp when you press send.
          </li>
          <li>
            <strong>Analytics (only if you accept):</strong> pages visited, buttons clicked (such as Call,
            WhatsApp or Book Site Survey), approximate location and device type, via Google Analytics.
          </li>
          <li>
            <strong>Spam protection:</strong> Google reCAPTCHA processes technical data (such as IP address and
            browser signals) to block automated submissions.
          </li>
        </ul>

        <h2>Why we use it</h2>
        <p>
          We use your details only to respond to your enquiry: to call or message you, schedule a site survey,
          send a quote, and provide installation, AMC and repair services you ask for. Analytics data helps us
          understand which pages are useful. We do not sell your data or use it for third-party advertising.
        </p>

        <h2>Consent</h2>
        <p>
          By submitting a form or callback request you consent to us contacting you about that request by
          phone, WhatsApp or email. Analytics cookies are set only after you click &ldquo;Accept&rdquo; on the
          cookie notice. You can withdraw consent at any time by contacting us (below) or by clearing your
          browser&apos;s site data; withdrawal does not affect processing already done.
        </p>

        <h2>Who processes it for us</h2>
        <ul>
          <li>Our email provider, to deliver form submissions to our team.</li>
          <li>Google (reCAPTCHA and, with consent, Google Analytics).</li>
          <li>WhatsApp (Meta), when you choose to message us there.</li>
          <li>Our website hosting provider.</li>
        </ul>

        <h2>How long we keep it</h2>
        <p>
          Enquiry details are kept for up to 12 months after our last contact with you, or longer if you
          become a customer and the data is needed for warranty, AMC, invoicing or legal obligations.
        </p>

        <h2>Your rights</h2>
        <p>
          You can ask us to give you a summary of the personal data we hold about you, correct or update it,
          erase it, or withdraw your consent. You may also nominate another person to exercise these rights on
          your behalf. We will respond within a reasonable time.
        </p>

        <h2>Grievance Officer</h2>
        <p>
          For any question or complaint about your personal data, contact our Grievance Officer:
          <br />
          <strong>{grievanceOfficer.name}</strong>
          <br />
          Email: <a href={`mailto:${grievanceOfficer.email}`}>{grievanceOfficer.email}</a>
          <br />
          Address: {business.address.street}, {business.address.city}, {business.address.state}{" "}
          {business.address.postalCode}
        </p>
        <p>
          If you are not satisfied with our response, you may approach the Data Protection Board of India.
        </p>

        <h2>Changes</h2>
        <p>We may update this policy; the &ldquo;Last updated&rdquo; date above shows the latest version.</p>
      </article>
    </>
  );
}
