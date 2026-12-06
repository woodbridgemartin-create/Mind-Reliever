
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Card, PageHeader } from "@/components/ui";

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

function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <Link
        to="/"
        className="mb-5 inline-flex min-h-10 items-center gap-2 text-xs font-bold text-muted-foreground transition-colors hover:text-primary"
      >
        <ArrowLeft className="size-4" />
        Back to home
      </Link>

      <PageHeader
        eyebrow="Your information"
        title="Privacy matters."
        description="This policy explains how Mind Reliever handles information when you use the app."
        action={
          <div className="flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-semibold">
            <ShieldCheck className="size-4 text-primary" />
            Privacy policy
          </div>
        }
      />

      <p className="mb-6 text-xs text-muted-foreground">
        Last updated: 6 December 2026
      </p>

      <div className="space-y-5">
        <Card className="p-6">
          <h2 className="font-display text-2xl">1. Who we are</h2>
          <div className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
            <p>
              Mind Reliever is a trading name of Leadsopedia Limited, a company
              registered in England and Wales.
            </p>
            <p>Company number: 13145058.</p>
            <p>
              Registered office: Suite 9, 2 Bicycle Mews, London SW4 6FE.
            </p>
            <p>
              In this policy, references to "we", "us" and "our" mean
              Leadsopedia Limited trading as Mind Reliever.
            </p>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-display text-2xl">2. Information stored by the app</h2>
          <div className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
            <p>
              Mind Reliever is designed to let you use its wellbeing tools
              without creating an online account.
            </p>
            <p>If you create an account, Lovable Cloud stores your sign-in email and a private profile containing your display name and preferences. Only your signed-in account can access or edit that profile.</p>
            <p>Depending on how you use the app, information stored by it may include:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>Your display name and optional email address.</li>
              <li>Wellbeing assessment answers and results.</li>
              <li>Mood and stress check-ins.</li>
              <li>Personal reflections and notes you choose to save.</li>
              <li>Programme progress, completed activities and history.</li>
              <li>Your app preferences and reminder settings.</li>
            </ul>
            <p>
              Some of this information may reveal details about your mental
              wellbeing. We therefore treat it as sensitive personal
              information and aim to handle it carefully.
            </p>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-display text-2xl">3. Where your information is stored</h2>
          <div className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
            <p>
              The current app stores its wellbeing profile and activity data
              using local storage in your web browser.
            </p>
            <p>Account names and preferences are stored separately in Lovable Cloud. Signing in does not upload or import your existing assessments, check-ins, reflections or programme history. These wellbeing records remain in this browser for now.</p>
            <p>
              This means information can remain on the device and browser you
              used, rather than being available automatically across your
              devices. Clearing browser data, changing browsers or using a
              different device may affect access to saved information.
            </p>
            <p>
              The app is hosted using Cloudflare Pages. Hosting and delivery
              infrastructure may process technical information such as
              connection details and request information when you access the
              service.
            </p>
            <p>
              We are reviewing the app's external services and error-reporting
              integrations. We do not make a blanket guarantee that all
              information or technical data remains exclusively on your
              device.
            </p>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-display text-2xl">4. Why information is used</h2>
          <div className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
            <p>Information stored by the app is used to:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>Display your profile and saved preferences.</li>
              <li>Remember your programme progress and activity.</li>
              <li>Save your assessment results and reflections.</li>
              <li>Provide the features you choose to use.</li>
              <li>Support the operation, security and reliability of the service.</li>
            </ul>
            <p>
              We do not currently operate a connected subscription or payment
              service within this version of the app.
            </p>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-display text-2xl">5. Cookies and similar technologies</h2>
          <div className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
            <p>
              The app uses browser storage to remember your local profile,
              wellbeing information and preferences.
            </p>
            <p>
              The app also loads fonts from Google Fonts. Your browser may
              communicate with Google's services to retrieve those fonts.
            </p>
            <p>
              We are not currently describing this version as using
              advertising cookies or behavioural advertising. Any additional
              analytics or third-party technologies will need to be reflected
              in this policy before they are introduced.
            </p>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-display text-2xl">6. Sharing information</h2>
          <div className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
            <p>We do not sell your personal information.</p>
            <p>
              Service providers may process technical information where
              necessary to host, deliver, secure or maintain the app. These
              providers may include hosting and infrastructure services.
            </p>
            <p>
              We may also disclose information where required by law or where
              necessary to protect the rights, safety or security of users and
              the service.
            </p>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-display text-2xl">7. How long information is kept</h2>
          <div className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
            <p>
              Information saved in your browser generally remains there until
              you delete it, clear the relevant browser storage or remove the
              app's stored data.
            </p>
            <p>
              Technical information held by service providers may be retained
              for different periods under their own retention arrangements.
            </p>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-display text-2xl">8. Exporting and deleting your data</h2>
          <div className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
            <p>
              You can use the Data Management section in Profile and Settings
              to export a JSON copy of the information held by the app.
            </p>
            <p>
              You can also use Clear Wellbeing Data to remove saved wellbeing
              activity from the current browser while keeping your display
              name and email.
            </p>
            <p>
              These controls affect the data stored by the app in that browser.
              They do not automatically delete technical records that may be
              held separately by hosting or other service providers.
            </p>
            <p>The local export and clearing controls do not delete your online account profile. Self-service account deletion and account-profile export are not available yet; use the privacy request contact below.</p>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-display text-2xl">9. Your privacy rights</h2>
          <div className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
            <p>
              Depending on your circumstances and applicable data protection
              law, you may have rights to:
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>Request access to your personal information.</li>
              <li>Request correction of inaccurate information.</li>
              <li>Request deletion of personal information.</li>
              <li>Object to or request restriction of certain processing.</li>
              <li>Withdraw consent where processing relies on consent.</li>
              <li>Complain to the Information Commissioner's Office (ICO).</li>
            </ul>
            <p>
              To exercise a privacy right, contact us using the details below.
              We may need to verify your identity before responding.
            </p>
            <p>
              You can find information about the ICO at{" "}
              <a
                href="https://ico.org.uk/"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-primary underline-offset-4 hover:underline"
              >
                ico.org.uk
              </a>.
            </p>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-display text-2xl">10. Children's privacy</h2>
          <p className="mt-4 text-sm leading-7 text-muted-foreground">
            Mind Reliever is designed as a general wellbeing resource for
            adults. It is not intended to collect personal information from
            children. If you believe a child has provided personal information
            through the service, please contact us.
          </p>
        </Card>

        <Card className="p-6">
          <h2 className="font-display text-2xl">11. Changes to this policy</h2>
          <p className="mt-4 text-sm leading-7 text-muted-foreground">
            We may update this policy as the app develops or our data
            practices change. The latest version will be made available on
            this page, with the updated date shown at the top.
          </p>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            Please review this page periodically to understand how your
            information is handled.
          </p>
        </Card>

        <Card className="p-6">
          <h2 className="font-display text-2xl">12. Contact us</h2>
          <div className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
            <p>For privacy questions or requests, contact:</p>
            <p className="font-semibold text-foreground">
              Leadsopedia Limited trading as Mind Reliever
            </p>
            <p>Suite 9, 2 Bicycle Mews, London SW4 6FE</p>
            <p>Email: support@mindreliever.com</p>
            <p>
              Please do not include detailed health or wellbeing information
              in an email unless it is necessary for your enquiry.
            </p>
          </div>
        </Card>
      </div>

      <div className="mt-8 text-center">
        <Link
          to="/"
          className="inline-flex min-h-11 items-center gap-2 text-xs font-bold text-primary transition-colors hover:opacity-80"
        >
          <ArrowLeft className="size-4" />
          Return to Mind Reliever home
        </Link>
      </div>
    </div>
  );
}

