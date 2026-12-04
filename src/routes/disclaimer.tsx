
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, HeartHandshake } from "lucide-react";
import { Card, PageHeader } from "@/components/ui";

export const Route = createFileRoute("/disclaimer")({
  head: () => ({
    meta: [
      { title: "Wellbeing Disclaimer · Mind Reliever" },
      {
        name: "description",
        content:
          "Important information about Mind Reliever, self-guided wellbeing activities and professional support.",
      },
      { property: "og:title", content: "Wellbeing Disclaimer · Mind Reliever" },
      {
        property: "og:description",
        content: "Understand the purpose and limitations of Mind Reliever.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: DisclaimerPage,
});

function DisclaimerPage() {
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
        eyebrow="Your wellbeing comes first"
        title="A little clarity matters."
        description="Please understand what Mind Reliever can and cannot provide before using its wellbeing tools."
        action={
          <div className="flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-semibold">
            <HeartHandshake className="size-4 text-primary" />
            Wellbeing disclaimer
          </div>
        }
      />

      <p className="mb-6 text-xs text-muted-foreground">
        Last updated: 4 December 2026
      </p>

      <div className="space-y-5">
        <Card className="p-6">
          <h2 className="font-display text-2xl">1. What Mind Reliever is</h2>
          <div className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
            <p>
              Mind Reliever is a self-guided wellbeing resource designed to
              help adults explore everyday stress, develop helpful routines
              and practise relaxation techniques.
            </p>
            <p>
              Its content may include educational material, breathing
              exercises, relaxation activities, reflections, wellbeing
              check-ins and progress tracking.
            </p>
            <p>
              The service is intended to support personal reflection and
              everyday wellbeing. It is not a clinical or medical service.
            </p>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-display text-2xl">
            2. Not medical advice or treatment
          </h2>
          <div className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
            <p>
              Mind Reliever does not provide medical advice, psychological
              assessment, diagnosis, therapy or treatment.
            </p>
            <p>
              Nothing in the app is intended to diagnose, treat, cure or
              prevent anxiety, depression, stress-related disorders or any
              other medical or mental health condition.
            </p>
            <p>
              The information and activities are general in nature. They
              should not replace advice, assessment or treatment from a
              qualified healthcare professional.
            </p>
            <p>
              Do not delay seeking professional help because of something
              you have read or completed in Mind Reliever.
            </p>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-display text-2xl">
            3. Your experience may be different
          </h2>
          <div className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
            <p>
              People respond differently to wellbeing information and
              self-guided activities. We cannot guarantee that using
              Mind Reliever will improve your mood, reduce stress or produce
              a particular outcome.
            </p>
            <p>
              Your progress is personal. Assessment scores, check-ins and
              activity records are tools for reflection, not clinical
              measurements or professional assessments.
            </p>
            <p>
              Completing a programme or exercise does not mean that a
              health condition has been assessed, resolved or treated.
            </p>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-display text-2xl">
            4. Using exercises safely
          </h2>
          <div className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
            <p>
              All exercises are optional. You should decide whether an
              activity feels appropriate for you.
            </p>
            <p>
              Breathing and relaxation exercises may not feel comfortable
              for everyone. If you experience dizziness, discomfort,
              increased distress or any other unwanted reaction, stop the
              activity and return to your normal breathing.
            </p>
            <p>
              Do not force your breathing, hold your breath beyond what
              feels comfortable or push yourself to complete an exercise.
            </p>
            <p>
              If an activity consistently makes you feel worse, stop using
              it and consider speaking with a qualified professional.
            </p>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-display text-2xl">
            5. When to seek professional support
          </h2>
          <div className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
            <p>
              If stress, anxiety, low mood or other difficulties persist,
              become more severe or begin affecting your everyday life,
              consider speaking with your GP or another qualified
              healthcare professional.
            </p>
            <p>
              A professional can help you understand your circumstances
              and discuss appropriate support or treatment.
            </p>
            <p>
              Mind Reliever is not monitored by healthcare professionals
              and cannot provide individual clinical guidance.
            </p>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-display text-2xl">
            6. Urgent help and crisis support
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-7 text-muted-foreground">
            <p>
              Mind Reliever is not an emergency or crisis support service.
              It is not monitored for urgent messages and cannot provide
              emergency assistance.
            </p>
            <div>
              <p className="font-semibold text-foreground">
                If you are in England and need urgent mental health help:
              </p>
              <p>
                Call NHS 111 and select the mental health option, or use
                the NHS 111 online service.
              </p>
              <a
                href="https://111.nhs.uk/"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-primary underline-offset-4 hover:underline"
              >
                NHS 111 online
              </a>
            </div>
            <div>
              <p className="font-semibold text-foreground">
                If you or someone else is in immediate danger:
              </p>
              <p>
                Call 999 or go to your nearest Accident and Emergency
                department (A&E).
              </p>
            </div>
            <div>
              <p className="font-semibold text-foreground">
                If you need someone to listen:
              </p>
              <p>
                Samaritans offer free telephone support at any time of
                day or night.
              </p>
              <p>
                Call <strong className="text-foreground">116 123</strong>.
              </p>
              <a
                href="https://www.samaritans.org/"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-primary underline-offset-4 hover:underline"
              >
                Visit Samaritans
              </a>
            </div>
            <p className="text-xs">
              These services are independent of Mind Reliever. If you are
              outside the UK, contact the appropriate emergency or crisis
              service in your location.
            </p>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-display text-2xl">
            7. Personal responsibility
          </h2>
          <div className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
            <p>
              You remain responsible for deciding whether to use the
              information and activities provided by Mind Reliever.
            </p>
            <p>
              You should consider your own circumstances, needs and
              professional advice when deciding what support is right
              for you.
            </p>
            <p>
              If you are already receiving care or treatment, do not
              change or stop it because of information or activities
              within this app without discussing it with your healthcare
              professional.
            </p>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-display text-2xl">8. Contact and other policies</h2>
          <div className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
            <p>
              Mind Reliever is a trading name of Leadsopedia Limited,
              company number 13145058.
            </p>
            <p>
              Registered office: Suite 9, 2 Bicycle Mews, London SW4 6FE.
            </p>
            <p>
              For information about how personal information is handled,
              please read our{" "}
              <Link
                to="/privacy"
                className="font-semibold text-primary underline-offset-4 hover:underline"
              >
                Privacy Policy
              </Link>.
            </p>
            <p>
              You can also read our{" "}
              <Link
                to="/terms"
                className="font-semibold text-primary underline-offset-4 hover:underline"
              >
                Terms and Conditions
              </Link>.
            </p>
            <p>General enquiries: support@mindreliever.com</p>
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

