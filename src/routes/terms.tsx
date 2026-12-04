
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, FileText } from "lucide-react";
import { Card, PageHeader } from "@/components/ui";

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

function TermsPage() {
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
        eyebrow="Using Mind Reliever"
        title="Clear, thoughtful terms."
        description="Please read these terms before using Mind Reliever."
        action={
          <div className="flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-semibold">
            <FileText className="size-4 text-primary" />
            Terms and conditions
          </div>
        }
      />

      <p className="mb-6 text-xs text-muted-foreground">
        Last updated: 4 December 2026
      </p>

      <div className="space-y-5">
        <Card className="p-6">
          <h2 className="font-display text-2xl">1. About these terms</h2>
          <div className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
            <p>
              These terms govern your use of the Mind Reliever website and
              application.
            </p>
            <p>
              Mind Reliever is a trading name of Leadsopedia Limited, a company
              registered in England and Wales.
            </p>
            <p>Company number: 13145058.</p>
            <p>
              Registered office: Suite 9, 2 Bicycle Mews, London SW4 6FE.
            </p>
            <p>
              In these terms, "we", "us" and "our" refer to Leadsopedia Limited
              trading as Mind Reliever. "You" means the person using the
              service.
            </p>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-display text-2xl">2. What Mind Reliever provides</h2>
          <div className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
            <p>
              Mind Reliever is a self-guided wellbeing resource designed to
              help adults explore everyday stress, develop helpful routines
              and practise relaxation techniques.
            </p>
            <p>
              Depending on the features available, the service may include
              educational programme content, breathing exercises, relaxation
              activities, wellbeing check-ins, reflections and progress
              tracking.
            </p>
            <p>
              We may update, improve, change or withdraw features as the
              service develops.
            </p>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-display text-2xl">3. Wellbeing information and limitations</h2>
          <div className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
            <p>
              Mind Reliever provides general wellbeing information and
              self-guided activities. It is not a medical service.
            </p>
            <p>
              The content is not intended to diagnose, treat, cure or prevent
              any mental or physical health condition. It is not a substitute
              for medical advice, diagnosis, therapy or other professional
              care.
            </p>
            <p>
              Your use of the exercises and information is voluntary. You
              should decide whether an activity is suitable for you and stop
              if it causes discomfort or makes you feel unwell.
            </p>
            <p>
              If you have concerns about your health or wellbeing, seek
              appropriate advice from a qualified healthcare professional.
              If you are in immediate danger or need urgent help, contact the
              appropriate emergency or crisis service where you are.
            </p>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-display text-2xl">4. Who may use the service</h2>
          <div className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
            <p>
              Mind Reliever is designed as a general wellbeing resource for
              adults. It is not intended for use by children.
            </p>
            <p>
              By using the service, you confirm that you are legally able to
              agree to these terms.
            </p>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-display text-2xl">5. Your responsibilities</h2>
          <div className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
            <p>You agree to use Mind Reliever responsibly and lawfully.</p>
            <p>You must not:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>Use the service for unlawful purposes.</li>
              <li>Attempt to disrupt, damage or compromise the service.</li>
              <li>Attempt to gain unauthorised access to systems or data.</li>
              <li>Copy, redistribute or commercially exploit content without permission, except where permitted by law.</li>
              <li>Use the service in a way that infringes another person's rights.</li>
            </ul>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-display text-2xl">6. Your information and saved data</h2>
          <div className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
            <p>
              The current version of Mind Reliever stores profile information,
              wellbeing entries and progress in your browser's local storage.
              It does not currently provide a connected online user account or
              automatic synchronisation between devices.
            </p>
            <p>
              You are responsible for keeping your own copy of any information
              you wish to retain. Browser settings, clearing stored data,
              changing devices or other technical issues may affect access to
              locally saved information.
            </p>
            <p>
              You can find more information about personal information,
              storage and privacy in our{" "}
              <Link to="/privacy" className="font-semibold text-primary underline-offset-4 hover:underline">
                Privacy Policy
              </Link>.
            </p>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-display text-2xl">7. Availability and changes</h2>
          <div className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
            <p>
              We aim to make Mind Reliever available and reliable, but we
              cannot guarantee uninterrupted or error-free access.
            </p>
            <p>
              Maintenance, updates, technical problems or circumstances
              outside our reasonable control may affect availability.
            </p>
            <p>
              We may change, suspend or discontinue parts of the service as
              reasonably necessary.
            </p>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-display text-2xl">8. Subscriptions and payments</h2>
          <div className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
            <p>
              The current version of Mind Reliever does not have an active
              subscription checkout or connected payment service.
            </p>
            <p>
              Any prices, plans or subscription descriptions displayed as
              previews are for information only and do not create a payment
              obligation.
            </p>
            <p>
              If paid services are introduced, the applicable prices,
              billing arrangements, renewal terms and cancellation rights
              will be presented before you make a purchase. Additional terms
              may apply.
            </p>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-display text-2xl">9. Intellectual property</h2>
          <div className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
            <p>
              Unless otherwise stated, the Mind Reliever name, branding,
              design, text, programme materials and other content are owned
              by or licensed to Leadsopedia Limited.
            </p>
            <p>
              You may use the service and its content for your own personal,
              non-commercial wellbeing purposes.
            </p>
            <p>
              You must not reproduce, distribute, sell, publish or create
              commercial products from our content without our prior written
              permission, except where permitted by law.
            </p>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-display text-2xl">10. Liability</h2>
          <div className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
            <p>
              Nothing in these terms excludes or limits liability where it
              would be unlawful to do so, including liability for death or
              personal injury caused by negligence, fraud or fraudulent
              misrepresentation, or any other liability that cannot legally
              be excluded.
            </p>
            <p>
              To the extent permitted by law, we exclude implied warranties
              and conditions that may otherwise apply to the service.
            </p>
            <p>
              We are not responsible for losses arising from your reliance
              on general wellbeing information as a substitute for
              professional advice, or from interruptions and events outside
              our reasonable control.
            </p>
            <p>
              Nothing in these terms affects your statutory rights as a
              consumer.
            </p>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-display text-2xl">11. Privacy</h2>
          <p className="mt-4 text-sm leading-7 text-muted-foreground">
            Our handling of personal information is explained in the{" "}
            <Link to="/privacy" className="font-semibold text-primary underline-offset-4 hover:underline">
              Privacy Policy
            </Link>
            . Please read it alongside these terms.
          </p>
        </Card>

        <Card className="p-6">
          <h2 className="font-display text-2xl">12. Changes to these terms</h2>
          <p className="mt-4 text-sm leading-7 text-muted-foreground">
            We may update these terms as the service develops or where changes
            are needed for legal, operational or security reasons. The latest
            version will be published on this page with its updated date.
          </p>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            Your continued use of the service after updated terms are
            published does not remove any rights you have under applicable
            law.
          </p>
        </Card>

        <Card className="p-6">
          <h2 className="font-display text-2xl">13. Governing law</h2>
          <p className="mt-4 text-sm leading-7 text-muted-foreground">
            These terms are governed by the laws of England and Wales.
            The courts of England and Wales will have jurisdiction, subject
            to any mandatory consumer protections that apply where you live.
          </p>
        </Card>

        <Card className="p-6">
          <h2 className="font-display text-2xl">14. Contact us</h2>
          <div className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
            <p>For questions about these terms, contact:</p>
            <p className="font-semibold text-foreground">
              Leadsopedia Limited trading as Mind Reliever
            </p>
            <p>Suite 9, 2 Bicycle Mews, London SW4 6FE</p>
            <p>Email: support@mindreliever.com</p>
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
