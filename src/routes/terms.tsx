
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, FileText, Leaf } from "lucide-react";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms and Conditions · Mind Reliever" },
      {
        name: "description",
        content:
          "Read the terms and conditions governing your use of Mind Reliever.",
      },
      { property: "og:title", content: "Terms and Conditions · Mind Reliever" },
      {
        property: "og:description",
        content: "Terms governing the use of Mind Reliever.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: TermsPage,
});

function TermsSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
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

function TermsPage() {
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
            <FileText className="size-4" />
            Terms and conditions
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
                Clear, thoughtful terms.
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-[#657268] sm:text-base">
                Please read these terms before using Mind Reliever. They
                explain the conditions that apply when you access and use
                our website and application.
              </p>
            </div>
          </div>

          <p className="mt-7 text-xs text-[#879187]">
            Last updated: 6 December 2026
          </p>
        </header>

        <div className="space-y-5">
          <TermsSection title="1. About these terms">
            <p>
              These terms govern your use of the Mind Reliever website and
              application.
            </p>
            <p>
              Mind Reliever is a trading name of Leadsopedia Limited, a
              company registered in England and Wales.
            </p>
            <p>Company number: 13145058.</p>
            <p>
              Company address: Suite 9, Bicycle Mews, London SW4 6FE,
              United Kingdom.
            </p>
            <p>
              In these terms, "we", "us" and "our" refer to Leadsopedia
              Limited trading as Mind Reliever. "You" means the person
              accessing or using the service.
            </p>
          </TermsSection>

          <TermsSection title="2. What Mind Reliever provides">
            <p>
              Mind Reliever is a self-guided wellbeing resource designed to
              help adults explore everyday stress, develop helpful routines
              and practise relaxation techniques.
            </p>
            <p>
              Depending on the features available, the service may include
              educational programme content, breathing exercises,
              relaxation activities, wellbeing check-ins, reflections and
              progress tracking.
            </p>
            <p>
              We may update, improve, change or withdraw features as the
              service develops.
            </p>
          </TermsSection>

          <TermsSection title="3. Wellbeing information and limitations">
            <p>
              Mind Reliever provides general wellbeing information and
              self-guided activities. It is not a medical service.
            </p>
            <p>
              The content is not intended to diagnose, treat, cure or
              prevent any mental or physical health condition. It is not
              a substitute for medical advice, diagnosis, therapy or
              other professional care.
            </p>
            <p>
              Your use of the exercises and information is voluntary.
              You should decide whether an activity is suitable for you
              and stop if it causes discomfort or makes you feel unwell.
            </p>
            <p>
              If you have concerns about your health or wellbeing, seek
              appropriate advice from a qualified healthcare professional.
              If you are in immediate danger or need urgent help, contact
              the appropriate emergency or crisis service where you are.
            </p>
          </TermsSection>

          <TermsSection title="4. Who may use the service">
            <p>
              Mind Reliever is designed as a general wellbeing resource
              for adults. It is not intended for use by children.
            </p>
            <p>
              By using the service, you confirm that you are legally able
              to agree to these terms.
            </p>
          </TermsSection>

          <TermsSection title="5. Your responsibilities">
            <p>
              You agree to use Mind Reliever responsibly and lawfully.
            </p>
            <p>You must not:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>Use the service for unlawful purposes.</li>
              <li>Attempt to disrupt, damage or compromise the service.</li>
              <li>Attempt to gain unauthorised access to systems or data.</li>
              <li>
                Copy, redistribute or commercially exploit content without
                permission, except where permitted by law.
              </li>
              <li>
                Use the service in a way that infringes another person's
                rights.
              </li>
            </ul>
            <p>
              You are responsible for keeping your account sign-in details
              secure and for activity carried out through your account.
              Please contact us if you believe someone has accessed your
              account without permission.
            </p>
          </TermsSection>

          <TermsSection title="6. Your account and saved information">
            <p>
              Some features may be available without an online account.
              Other features may require you to create an account and sign
              in.
            </p>
            <p>
              When signed in, your account information and certain
              preferences are stored using our account infrastructure.
              Wellbeing information may be saved in your browser and
              synchronised with a private, account-linked cloud record.
            </p>
            <p>
              The availability of saved information may depend on your
              device, browser, account and the features you use. Clearing
              browser data, changing devices or experiencing technical
              problems may affect access to locally stored information.
            </p>
            <p>
              You should not assume that information saved in one browser
              is automatically available everywhere unless the relevant
              account and synchronisation features are working.
            </p>
            <p>
              You can find more information about personal information,
              storage and privacy in our{" "}
              <Link
                to="/privacy"
                className="font-semibold text-[#315B42] underline decoration-[#A8BBA8] underline-offset-4 hover:text-[#244B38]"
              >
                Privacy Policy
              </Link>.
            </p>
          </TermsSection>

          <TermsSection title="7. Availability and changes">
            <p>
              We aim to make Mind Reliever available and reliable, but
              we cannot guarantee uninterrupted or error-free access.
            </p>
            <p>
              Maintenance, updates, technical problems or circumstances
              outside our reasonable control may affect availability.
            </p>
            <p>
              We may change, suspend or discontinue parts of the service
              where reasonably necessary, taking account of applicable
              legal obligations and your statutory rights.
            </p>
          </TermsSection>

          <TermsSection title="8. Memberships, trials and payments">
            <p>
              Mind Reliever offers membership options designed to provide access
              to its wellbeing programmes. These include 90-day and annual
              membership options. The 30-day programme is available as a
              programme choice and does not require a separate membership.
            </p>
            <p>
              Eligible users may be offered a three-day free trial. The trial
              provides access to the relevant membership features for the
              stated trial period.
            </p>
            <p>
              Membership access and trial activation may be available before
              paid subscription checkout is enabled. At present, payment
              processing is not connected, and paid subscriptions cannot
              be purchased or charged through the service.
            </p>
            <p>
              Any prices or plan descriptions displayed before paid checkout
              becomes available are for information only and do not create
              a payment obligation.
            </p>
            <p>
              Before paid subscriptions are introduced, we will clearly
              present the applicable prices, billing periods, renewal
              arrangements, trial conditions, cancellation process and
              any applicable refund information before you make a purchase.
            </p>
            <p>
              Nothing in these terms removes any cancellation or other
              statutory rights you may have as a consumer.
            </p>
          </TermsSection>

          <TermsSection title="9. Intellectual property">
            <p>
              Unless otherwise stated, the Mind Reliever name, branding,
              design, text, programme materials and other content are
              owned by or licensed to Leadsopedia Limited.
            </p>
            <p>
              You may use the service and its content for your own
              personal, non-commercial wellbeing purposes.
            </p>
            <p>
              You must not reproduce, distribute, sell, publish or create
              commercial products from our content without our prior
              written permission, except where permitted by law.
            </p>
          </TermsSection>

          <TermsSection title="10. Liability">
            <p>
              Nothing in these terms excludes or limits liability where
              it would be unlawful to do so, including liability for
              death or personal injury caused by negligence, fraud or
              fraudulent misrepresentation, or any other liability that
              cannot legally be excluded.
            </p>
            <p>
              To the extent permitted by law, we exclude implied
              warranties and conditions that may otherwise apply to
              the service.
            </p>
            <p>
              We are not responsible for losses arising from your
              reliance on general wellbeing information as a substitute
              for professional advice, or from interruptions and events
              outside our reasonable control.
            </p>
            <p>
              Nothing in these terms affects your statutory rights as
              a consumer.
            </p>
          </TermsSection>

          <TermsSection title="11. Privacy">
            <p>
              Our handling of personal information is explained in the{" "}
              <Link
                to="/privacy"
                className="font-semibold text-[#315B42] underline decoration-[#A8BBA8] underline-offset-4 hover:text-[#244B38]"
              >
                Privacy Policy
              </Link>.
              Please read it alongside these terms.
            </p>
            <p>
              Where you are asked to provide consent for the processing
              of wellbeing information, that consent is separate from
              your agreement to these terms.
            </p>
          </TermsSection>

          <TermsSection title="12. Changes to these terms">
            <p>
              We may update these terms as the service develops or where
              changes are needed for legal, operational or security
              reasons.
            </p>
            <p>
              The latest version will be published on this page with
              its updated date. Where a change materially affects your
              rights or use of the service, we will take reasonable
              steps to bring it to your attention.
            </p>
            <p>
              Your continued use of the service after updated terms are
              published does not remove any rights you have under
              applicable law.
            </p>
          </TermsSection>

          <TermsSection title="13. Governing law">
            <p>
              These terms are governed by the laws of England and Wales.
            </p>
            <p>
              The courts of England and Wales will have jurisdiction,
              subject to any mandatory consumer protections that apply
              where you live.
            </p>
          </TermsSection>

          <TermsSection title="14. Contact us">
            <p>For questions about these terms, contact:</p>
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
          </TermsSection>
        </div>

        <div className="mt-10 rounded-2xl border border-[#DDE6D9] bg-[#EDF2E9] p-6 text-center">
          <p className="text-sm leading-6 text-[#657268]">
            Thank you for taking the time to understand how Mind Reliever
            works.
          </p>
          <Link
            to="/privacy"
            className="mt-4 inline-flex min-h-11 items-center justify-center rounded-full bg-[#315B42] px-6 text-xs font-semibold text-white transition-colors hover:bg-[#244B38]"
          >
            Read our Privacy Policy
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

        <p className="mt-10 text-center text-[10px] leading-6 text-[#929B91]">
          © 2026 Mind Reliever. All rights reserved. | Mind Reliever is a
          trading name of Leadsopedia Limited. | Company No. 13145058.
        </p>
      </div>
    </main>
  );
}

