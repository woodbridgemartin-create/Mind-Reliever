

import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { ArrowLeft, ShieldCheck, Leaf } from "lucide-react";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy · Mind Reliever" },
      {
        name: "description",
        content:
          "Learn how Mind Reliever handles personal information, wellbeing data, privacy and your rights.",
      },
      { property: "og:title", content: "Privacy Policy · Mind Reliever" },
      {
        property: "og:description",
        content: "Mind Reliever privacy policy and information about your data.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PrivacyPage,
});

function PolicySection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-[#E5E9DF] bg-white/85 p-6 shadow-[0_8px_30px_rgba(35,65,48,0.035)] sm:p-8">
      <h2 className="font-display text-xl font-semibold tracking-tight text-[#244B38] sm:text-2xl">
        {title}
      </h2>
      <div className="mt-4 space-y-3 text-sm leading-7 text-[#657268]">
        {children}
      </div>
    </section>
  );
}

function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#F7F7F0] px-4 py-10 text-[#263B30] sm:px-6 sm:py-16">
      <div className="mx-auto max-w-4xl">
        <Link
          to="/"
          className="mb-8 inline-flex min-h-10 items-center gap-2 text-xs font-semibold text-[#66776A] transition-colors hover:text-[#244B38]"
        >
          <ArrowLeft className="size-4" />
          Back to home
        </Link>

        <header className="mb-10">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#DCE6DA] bg-[#EDF3EA] px-4 py-2 text-xs font-semibold text-[#315B42]">
            <ShieldCheck className="size-4" />
            Your privacy and information
          </div>

          <div className="flex items-start gap-4">
            <div className="hidden size-14 shrink-0 items-center justify-center rounded-2xl bg-[#E8EFE5] sm:flex">
              <Leaf className="size-7 text-[#315B42]" />
            </div>
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#788A78]">
                Mind Reliever
              </p>
              <h1 className="font-display text-4xl font-semibold tracking-tight text-[#244B38] sm:text-5xl">
                Privacy matters.
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-[#657268] sm:text-base">
                This policy explains what information Mind Reliever handles,
                why it is used, where it is stored and the choices and rights
                available to you.
              </p>
            </div>
          </div>

          <p className="mt-7 text-xs text-[#879187]">
            Last updated: 6 December 2026
          </p>
        </header>

        <div className="space-y-5">
          <PolicySection title="1. Who we are">
            <p>
              Mind Reliever is a trading name of Leadsopedia Limited, a
              company registered in England and Wales.
            </p>
            <p>Company number: 13145058.</p>
            <p>
              Company address: Suite 9, Bicycle Mews, London SW4 6FE, United
              Kingdom.
            </p>
            <p>
              In this policy, references to "we", "us" and "our" mean
              Leadsopedia Limited trading as Mind Reliever.
            </p>
            <p>
              Leadsopedia Limited is responsible for deciding how and why
              personal information is processed through Mind Reliever. In
              data protection terms, we act as the data controller.
            </p>
          </PolicySection>

          <PolicySection title="2. Information we may collect or store">
            <p>
              You can use some Mind Reliever features without creating an
              online account. If you create an account, additional information
              is used to provide your account and save your preferences.
            </p>
            <p>Depending on the features you choose to use, information may include:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>Your sign-in email address and display name.</li>
              <li>App preferences and reminder settings.</li>
              <li>Wellbeing assessment answers and results.</li>
              <li>Mood and stress check-ins.</li>
              <li>Personal reflections and notes you choose to save.</li>
              <li>Programme progress, completed activities and history.</li>
            </ul>
            <p>
              Wellbeing assessments, mood information, stress information and
              personal reflections may reveal information about your mental
              health or wellbeing. Depending on their content, they may
              constitute special category health data under data protection
              law.
            </p>
            <p>
              We treat this information with particular care and do not ask
              you to provide more personal information than is needed for the
              features you choose to use.
            </p>
          </PolicySection>

          <PolicySection title="3. Consent and sensitive wellbeing information">
            <p>
              Before processing wellbeing information that may constitute
              special category data, Mind Reliever asks you to provide
              explicit consent.
            </p>
            <p>
              Where we rely on consent for this processing, our intended
              legal bases are Article 6(1)(a) and the separate special
              category condition in Article 9(2)(a) of the UK GDPR.
            </p>
            <p>
              Consent should be a clear, affirmative choice and separate
              from unrelated permissions or acceptance of general terms.
              You should be able to understand what information is involved
              and why it is being processed.
            </p>
            <p>
              You can withdraw consent by contacting us using the details in
              this policy. Withdrawal does not affect processing that took
              place lawfully before you withdrew it. If you withdraw consent,
              some features that depend on that information may no longer be
              available.
            </p>
            <p>
              Please do not enter information about other people into your
              personal reflections or notes unless you have a good reason
              and are entitled to do so.
            </p>
          </PolicySection>

          <PolicySection title="4. Why we use your information">
            <p>We use information where necessary to:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>Create and maintain your account.</li>
              <li>Display your profile and saved preferences.</li>
              <li>Provide the wellbeing tools and activities you choose to use.</li>
              <li>Save and display your assessments and progress.</li>
              <li>Maintain the security and reliability of the service.</li>
              <li>Respond to privacy requests and support enquiries.</li>
              <li>Meet applicable legal obligations.</li>
            </ul>
            <p>
              We do not use your personal wellbeing information to provide
              medical diagnoses or replace professional healthcare.
            </p>
            <p>
              We do not currently operate a connected subscription or payment
              service within this version of the app.
            </p>
          </PolicySection>

          <PolicySection title="5. Our legal bases for processing">
            <p>
              The UK GDPR requires us to identify a lawful basis for each
              purpose for which we process personal information.
            </p>
            <p>Depending on the information and purpose, these may include:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong className="text-[#385844]">Consent — Article 6(1)(a):</strong>{" "}
                where you choose to give consent for a particular use of
                personal information.
              </li>
              <li>
                <strong className="text-[#385844]">Contract — Article 6(1)(b):</strong>{" "}
                where processing is necessary to provide an account or a
                feature you have requested.
              </li>
              <li>
                <strong className="text-[#385844]">Legitimate interests — Article 6(1)(f):</strong>{" "}
                where necessary for legitimate operational, security or
                service-maintenance purposes, provided your rights and
                interests do not override those interests.
              </li>
            </ul>
            <p>
              For special category wellbeing information, an additional
              Article 9 condition is required. Where we rely on your explicit
              consent, this is Article 9(2)(a).
            </p>
            <p>
              The Data Protection Act 2018 supplements the UK GDPR. We will
              review the legal bases and conditions used if the app's
              features or data practices change.
            </p>
          </PolicySection>

          <PolicySection title="6. Where your information is stored">
            <p>
              Mind Reliever uses browser storage to keep information available
              on the device and browser you use.
            </p>
            <p>
              When you are signed in, wellbeing information may also be
              synchronised with a private, account-linked cloud record using
              Lovable Cloud. Account information, including your sign-in email
              and profile details, is also stored through the account
              infrastructure.
            </p>
            <p>
              Access to account-linked wellbeing records is restricted so
              that signed-in users can access their own records. This does
              not mean that technical service providers are unable to process
              information as necessary to operate the infrastructure.
            </p>
            <p>
              The website is hosted using Cloudflare Pages. Hosting and
              delivery infrastructure may process technical information,
              such as connection details, IP addresses and request
              information, when you access the service.
            </p>
            <p>
              Browser storage and cloud synchronisation mean that information
              may be held in more than one place. Clearing your browser data
              may remove local information but should not be assumed to
              delete every cloud or account record.
            </p>
          </PolicySection>

          <PolicySection title="7. Cookies and similar technologies">
            <p>
              The app uses browser storage to remember information and
              preferences and to support its wellbeing features.
            </p>
            <p>
              The website also loads fonts from Google Fonts. Your browser
              may communicate with Google's services to retrieve those fonts.
            </p>
            <p>
              We are not currently describing this version as using
              advertising cookies or behavioural advertising.
            </p>
            <p>
              If additional analytics, tracking or third-party technologies
              are introduced, this policy and any required consent
              arrangements will be reviewed and updated.
            </p>
          </PolicySection>

          <PolicySection title="8. Service providers and sharing">
            <p>We do not sell your personal information.</p>
            <p>
              We use external service providers where necessary to operate
              Mind Reliever. These currently include:
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong className="text-[#385844]">Cloudflare:</strong>{" "}
                website hosting and delivery infrastructure.
              </li>
              <li>
                <strong className="text-[#385844]">Lovable Cloud:</strong>{" "}
                account infrastructure and cloud data storage.
              </li>
              <li>
                <strong className="text-[#385844]">Google Fonts:</strong>{" "}
                delivery of website fonts.
              </li>
            </ul>
            <p>
              These providers may process technical or personal information
              as necessary to supply their services. Their own privacy and
              data protection terms may also apply.
            </p>
            <p>
              We may disclose information where required by law, to respond
              to lawful requests, or where reasonably necessary to protect
              users, our rights or the security of the service.
            </p>
            <p>
              We do not authorise service providers to use your personal
              wellbeing information for their own unrelated purposes.
            </p>
          </PolicySection>

          <PolicySection title="9. International transfers">
            <p>
              Some service providers may operate infrastructure or support
              services in countries outside the United Kingdom.
            </p>
            <p>
              Where personal information is transferred outside the UK and
              data protection law requires safeguards, we will take
              appropriate steps, such as relying on UK adequacy regulations
              or an appropriate contractual safeguard.
            </p>
            <p>
              You can contact us if you would like further information about
              international transfers relevant to your information.
            </p>
          </PolicySection>

          <PolicySection title="10. How long we keep information">
            <p>
              Information saved in your browser generally remains there until
              you delete it, clear the relevant browser storage or remove the
              app's stored data.
            </p>
            <p>
              Account-linked information and cloud-synchronised wellbeing
              records are retained for as long as needed to provide the
              service, subject to deletion requests, applicable legal
              requirements and legitimate security or record-keeping needs.
            </p>
            <p>
              Technical information held by service providers may be retained
              for different periods under their own retention arrangements.
            </p>
            <p>
              We will review retention periods as the service develops and
              will not keep personal information for longer than is
              reasonably necessary for its purpose.
            </p>
          </PolicySection>

          <PolicySection title="11. Exporting and deleting your information">
            <p>
              You can use the Data Management section in Profile and Settings
              to export a JSON copy of information made available by the app.
            </p>
            <p>
              You can also use Clear Wellbeing Data to remove saved wellbeing
              activity through the app's data-management controls.
            </p>
            <p>
              Please note that browser storage, cloud-synchronised records
              and account profile information may be managed separately.
              Clearing local browser data should not be treated as
              confirmation that your online account or every cloud record
              has been deleted.
            </p>
            <p>
              Self-service account deletion and account-profile export are
              not currently available. You can request account deletion,
              access or correction by contacting us.
            </p>
            <p>
              We may need to retain limited information where the law
              requires it or where it is necessary to establish, exercise
              or defend legal claims.
            </p>
          </PolicySection>

          <PolicySection title="12. Your data protection rights">
            <p>
              Under the UK GDPR and Data Protection Act 2018, you may have
              the right to:
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>Ask for a copy of your personal information.</li>
              <li>Ask us to correct inaccurate or incomplete information.</li>
              <li>Ask us to delete personal information in certain circumstances.</li>
              <li>Ask us to restrict how information is processed.</li>
              <li>Object to certain types of processing.</li>
              <li>
                Request the transfer of information where the right to data
                portability applies.
              </li>
              <li>Withdraw consent where processing relies on consent.</li>
              <li>Complain to the Information Commissioner's Office (ICO).</li>
            </ul>
            <p>
              These rights are subject to certain conditions and exemptions.
              They do not apply in exactly the same way in every situation.
            </p>
            <p>
              To make a request, contact us using the details below. We may
              need to verify your identity before responding.
            </p>
            <p>
              You can find further information about your rights and how to
              complain at{" "}
              <a
                href="https://ico.org.uk/"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-[#315B42] underline decoration-[#A8BBA8] underline-offset-4 hover:text-[#244B38]"
              >
                ico.org.uk
              </a>.
            </p>
          </PolicySection>

          <PolicySection title="13. Children's privacy">
            <p>
              Mind Reliever is designed as a general wellbeing resource for
              adults. It is not intended to collect personal information
              from children.
            </p>
            <p>
              If you believe a child has provided personal information
              through the service, please contact us so that we can review
              the matter.
            </p>
          </PolicySection>

          <PolicySection title="14. Security">
            <p>
              We take reasonable steps to protect information handled
              through Mind Reliever, including the use of account
              authentication and access restrictions for account-linked
              records.
            </p>
            <p>
              No website, application or method of electronic storage can be
              guaranteed to be completely secure. You should use a secure
              device, protect your sign-in details and avoid sharing
              information you do not want saved.
            </p>
          </PolicySection>

          <PolicySection title="15. Changes to this policy">
            <p>
              We may update this policy as Mind Reliever develops, as our
              service providers change or when our data practices change.
            </p>
            <p>
              The latest version will be published on this page with its
              updated date. We encourage you to review it periodically.
            </p>
          </PolicySection>

          <PolicySection title="16. Contact us">
            <p>
              For privacy questions, data requests or concerns about how your
              information is handled, contact:
            </p>
            <p className="font-semibold text-[#315B42]">
              Leadsopedia Limited trading as Mind Reliever
            </p>
            <p>
              Suite 9, Bicycle Mews, London SW4 6FE, United Kingdom.
            </p>
            <p>
              Email:{" "}
              <a
                href="mailto:support@mindreliever.com"
                className="font-semibold text-[#315B42] underline decoration-[#A8BBA8] underline-offset-4 hover:text-[#244B38]"
              >
                support@mindreliever.com
              </a>
            </p>
            <p>
              Please avoid including detailed health or wellbeing information
              in an email unless it is necessary for your enquiry.
            </p>
          </PolicySection>
        </div>

        <div className="mt-10 rounded-2xl border border-[#DDE6D9] bg-[#EDF2E9] p-6 text-center">
          <p className="text-sm leading-6 text-[#657268]">
            Your privacy is important. If you have a question about your
            information, please get in touch.
          </p>
          <Link
            to="/contact"
            className="mt-4 inline-flex min-h-11 items-center justify-center rounded-full bg-[#315B42] px-6 text-xs font-semibold text-white transition-colors hover:bg-[#244B38]"
          >
            Contact us
          </Link>
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/"
            className="inline-flex min-h-11 items-center gap-2 text-xs font-semibold text-[#315B42] transition-colors hover:text-[#244B38]"
          >
            <ArrowLeft className="size-4" />
            Return to Mind Reliever home
          </Link>
        </div>

        <footer className="mx-auto mt-10 max-w-3xl border-t border-[#E1E6DC] pt-6 text-center">
          <p className="text-[10px] leading-6 text-[#929B91]">
            © 2026 Mind Reliever. All rights reserved. | Mind Reliever is a
            trading name of Leadsopedia Limited. | Company No. 13145058.
          </p>
        </footer>
      </div>
    </main>
  );
}
