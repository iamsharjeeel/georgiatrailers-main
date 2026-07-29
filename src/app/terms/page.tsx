import type { Metadata } from "next";
import Link from "next/link";
import { formatAddress, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service for georgiatraileroutlet.com, operated by Georgia Trailer Outlet LLC.",
};

export default function TermsPage() {
  return (
    <div className="bg-brand-white py-14 sm:py-16">
      <article className="legal-prose mx-auto max-w-prose px-4 sm:px-6">
        <h1>Terms of Service</h1>
        <p>
          <strong>Effective Date: July 29, 2026</strong>
        </p>
        <p>
          Welcome to {site.domain}, operated by {site.legalName} (&quot;we,&quot;
          &quot;us,&quot; or &quot;our&quot;), doing business as {site.tradeName}.
          By accessing or using our website, you agree to be bound by these Terms
          of Service. If you do not agree, please do not use our website.
        </p>

        <h2>Age Restriction (18+)</h2>
        <p>
          You must be at least 18 years of age to use this website, submit our
          contact form, or opt in to receive text messages from{" "}
          {site.legalName}. By using our site or providing consent, you represent
          that you are 18 or older.
        </p>

        <h2>Use of Our Website</h2>
        <p>
          You agree to use this website only for lawful purposes. You may not
          use it in any way that violates applicable laws or regulations,
          infringes the rights of others, or interferes with the operation of
          the site.
        </p>

        <h2>Products and Services</h2>
        <p>
          {site.tradeName} provides the sale of new trailers — including
          equipment trailers, dump trailers, flatbeds, tilt decks, enclosed
          cargo trailers, and utility trailers — along with attachments and
          financing options. All product and service descriptions, pricing, and
          availability are subject to change without notice. Contact us
          directly for current information.
        </p>

        <h2>Intellectual Property</h2>
        <p>
          All content on this website — including text, graphics, logos, and
          images — is the property of {site.legalName} or its licensors and is
          protected by copyright and trademark laws. You may not reproduce,
          distribute, or create derivative works without our written permission.
        </p>

        <h2>User Submissions</h2>
        <p>
          Information you submit through our contact form must be accurate and
          must not violate any third party&apos;s rights. We may use your
          submissions to respond to your inquiries as described in our{" "}
          <Link href="/privacy">Privacy Policy</Link>.
        </p>

        <h2>SMS / Text Messaging — Description of Use Cases</h2>
        <p>
          If you opt in to receive text messages from {site.legalName}, you may
          receive:
        </p>
        <ul>
          <li>
            <strong>Marketing messages:</strong> Recurring automated promotional
            and personalized marketing text messages (e.g., SMS/MMS), including
            offers, promotions, and updates about our trailers, inventory, and
            services.
          </li>
          <li>
            <strong>Transactional messages:</strong> Non-marketing text messages
            related to your account, order and delivery updates, appointment
            reminders, and service alerts.
          </li>
        </ul>
        <p>
          You may opt in to either or both message types independently via
          separate checkboxes on our contact form. Consent to receive text
          messages is not a condition of any purchase. Full program details are
          also in our <Link href="/sms-terms">SMS Terms &amp; Conditions</Link>.
        </p>

        <h2>Message Frequency</h2>
        <p>
          Message frequency varies based on your interactions with us and the
          programs you have joined.
        </p>

        <h2>Message and Data Rate Disclosure</h2>
        <p>
          Message and data rates may apply. Charges are billed by your mobile
          carrier according to your mobile plan. Please contact your carrier for
          details.
        </p>

        <h2>Opt-Out Instructions</h2>
        <p>
          You can cancel the SMS service at any time by texting{" "}
          <strong>STOP</strong> to any message you receive from us. After you
          send STOP, we will send a final message confirming that you have been
          unsubscribed. After this, you will no longer receive SMS messages from
          us for that program. To rejoin, sign up again through our website form
          or reply START.
        </p>

        <h2>Customer Support Contact</h2>
        <p>
          For help with our website, products, or text messaging program, reply{" "}
          <strong>HELP</strong> to any SMS message, call {site.phone}, or email{" "}
          {site.email}. You may also write to us at the address below.
        </p>

        <h2>Carrier Liability Disclaimer</h2>
        <p>
          Mobile carriers are not liable for delayed or undelivered messages.
          Delivery of SMS/MMS is subject to effective transmission by your
          carrier and is outside our control.
        </p>

        <h2>Link to Privacy Policy</h2>
        <p>
          How we collect, use, and protect personal information — including
          mobile numbers and SMS opt-in data — is described in our{" "}
          <Link href="/privacy">Privacy Policy</Link>. No mobile information
          will be shared with third parties or affiliates for marketing or
          promotional purposes.
        </p>

        <h2>Disclaimers</h2>
        <p>
          This website and its content are provided &quot;as is&quot; without
          warranties of any kind, express or implied. We do not warrant that the
          website will be uninterrupted, error-free, or free of harmful
          components.
        </p>

        <h2>Limitation of Liability</h2>
        <p>
          To the fullest extent permitted by law, {site.legalName} shall not be
          liable for any indirect, incidental, special, or consequential damages
          arising from your use of this website.
        </p>

        <h2>Indemnification</h2>
        <p>
          You agree to indemnify and hold harmless {site.legalName} and its
          officers, employees, and agents from any claims arising out of your
          use of the website or violation of these Terms.
        </p>

        <h2>Third-Party Links</h2>
        <p>
          Our website may contain links to third-party websites. We are not
          responsible for the content or privacy practices of those sites.
        </p>

        <h2>Governing Law</h2>
        <p>
          These Terms are governed by the laws of the State of Georgia, without
          regard to conflict of law principles.
        </p>

        <h2>Changes to These Terms</h2>
        <p>
          We may update these Terms from time to time. Continued use of the
          website after changes constitutes acceptance of the revised Terms.
        </p>

        <h2>Contact Us</h2>
        <p>
          {site.legalName}
          <br />
          {formatAddress()}
          <br />
          Phone: {site.phone}
          <br />
          Email: {site.email}
        </p>
      </article>
    </div>
  );
}
