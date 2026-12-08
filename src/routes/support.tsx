
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import {
  LifeBuoy,
  ArrowLeft,
  ShieldCheck,
  CreditCard,
  UserRound,
  MessageSquare,
  Mail,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { Card, PageHeader } from "@/components/ui";
import { submitSupportRequest } from "@/lib/account/support.functions";

export const Route = createFileRoute("/support")({
  head: () => ({
    meta: [
      { title: "Help and support · Mind Reliever" },
      {
        name: "description",
        content: "Account, membership and technical help for Mind Reliever.",
      },
      { property: "og:title", content: "Help and support · Mind Reliever" },
      {
        property: "og:description",
        content: "Find answers and contact the Mind Reliever support team.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SupportPage,
});

const SUPPORT_EMAIL = "support@mindreliever.com";

const faqs = [
  {
    question: "How do I continue my programme?",
    answer:
      "Open Programme and choose your next available lesson. Lessons unlock in order; completed lessons remain available for review.",
  },
  {
    question: "Can I update today's check-in?",
    answer:
      "Return to Home to review and update your check-in, where the option is available.",
  },
  {
    question: "What happens when I restart?",
    answer:
      "Restarting is voluntary. A new programme attempt begins and your previous completion history and reflections are retained.",
  },
  {
    question: "How do I protect my device data?",
    answer:
      "Open My profile and export your data before clearing browser storage or changing devices. Some information may be stored locally on your device.",
  },
  {
    question: "Can I buy a membership now?",
    answer:
      "No payments are currently being taken. Membership and payment availability will be confirmed when purchasing is enabled.",
  },
  {
    question: "Does Mind Reliever replace professional care?",
    answer:
      "No. It offers general wellbeing education, not diagnosis or treatment. For persistent distress, consult a qualified professional. If you are in immediate danger, contact local emergency services.",
  },
];

function SupportPage() {
  const [topic, setTopic] = useState("account");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [ticketReference, setTicketReference] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submitting) return;

    setSubmitting(true);
    setError("");

    try {
      const result = await submitSupportRequest({
        data: {
          topic,
          subject: subject.trim(),
          message: message.trim(),
        },
      });

      setTicketReference(result.reference);
      setSubject("");
      setMessage("");
    } catch (err) {
      console.error("[Support] Submission error:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Your support request could not be submitted. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl">
      <Link
        to="/profile"
        className="mb-5 inline-flex items-center gap-2 text-sm text-muted-foreground"
      >
        <ArrowLeft className="size-4" />
        Profile and settings
      </Link>

      <PageHeader
        eyebrow="Here to help"
        title="Help and support"
        description="Account questions, membership information and a little clarity when you need it."
      />

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          {
            icon: UserRound,
            title: "Account and login",
            body: "Need help accessing your account or updating your profile? Contact our support team.",
          },
          {
            icon: CreditCard,
            title: "Membership and billing",
            body: "Ask us about membership availability, trial information and payment queries.",
          },
          {
            icon: LifeBuoy,
            title: "Technical support",
            body: "If something does not load, tell us which page you were using and what device you are on.",
          },
        ].map(({ icon: Icon, title, body }) => (
          <Card key={title} className="p-5">
            <Icon className="size-5 text-primary" />
            <h2 className="mt-4 text-base font-bold">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {body}
            </p>
          </Card>
        ))}
      </div>

      <section className="mt-9">
        <h2 className="text-xl font-bold">Frequently asked questions</h2>

        <div className="mt-4 divide-y divide-border border-y border-border">
          {faqs.map(({ question, answer }) => (
            <details key={question} className="py-4">
              <summary className="cursor-pointer text-sm font-semibold">
                {question}
              </summary>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-9">
        <h2 className="flex items-center gap-2 text-xl font-bold">
          <MessageSquare className="size-5 text-primary" />
          Contact support
        </h2>

        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          Send your message directly to our support system. Your request will
          be securely associated with your Mind Reliever account.
        </p>

        <a
          href={`mailto:${SUPPORT_EMAIL}`}
          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary underline underline-offset-4"
        >
          <Mail className="size-4" />
          {SUPPORT_EMAIL}
        </a>

        {ticketReference ? (
          <Card className="mt-6 border border-primary/20 p-6">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 size-6 shrink-0 text-primary" />

              <div className="min-w-0">
                <h3 className="text-lg font-bold">
                  Your support request has been received
                </h3>

                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Your message has been saved. Keep your reference number if
                  you need to contact us about this request.
                </p>

                <p className="mt-4 break-all rounded-lg bg-muted p-3 font-mono text-sm">
                  {ticketReference}
                </p>

                <button
                  type="button"
                  onClick={() => setTicketReference("")}
                  className="mt-5 text-sm font-semibold text-primary underline underline-offset-4"
                >
                  Send another request
                </button>
              </div>
            </div>
          </Card>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label
                htmlFor="support-category"
                className="text-sm font-semibold"
              >
                Topic
              </label>

              <select
                id="support-category"
                name="topic"
                className="input-calm mt-2 w-full"
                value={topic}
                onChange={(event) => setTopic(event.target.value)}
                required
              >
                <option value="account">Account and login</option>
                <option value="membership">Membership and billing</option>
                <option value="technical">Technical issue</option>
                <option value="programme">Programme and wellbeing</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="support-subject"
                className="text-sm font-semibold"
              >
                Subject
              </label>

              <input
                id="support-subject"
                name="subject"
                className="input-calm mt-2 w-full"
                value={subject}
                onChange={(event) => setSubject(event.target.value)}
                placeholder="How can we help?"
                maxLength={150}
                minLength={3}
                required
              />
            </div>

            <div>
              <label
                htmlFor="support-message"
                className="text-sm font-semibold"
              >
                Message
              </label>

              <textarea
                id="support-message"
                name="message"
                className="input-calm mt-2 min-h-36 w-full"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Tell us what happened and how we can help..."
                maxLength={5000}
                minLength={10}
                required
              />
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
              >
                {error}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <MessageSquare className="size-4" />
                    Submit support request
                  </>
                )}
              </button>

              <p className="flex items-center gap-2 text-xs text-muted-foreground">
                <ShieldCheck className="size-4 shrink-0" />
                Do not include passwords or payment card details.
              </p>
            </div>

            <p className="text-xs leading-5 text-muted-foreground">
              Your request is saved to Mind Reliever. Email notifications are
              not yet enabled, so please keep your reference number.
            </p>
          </form>
        )}
      </section>
    </div>
  );
}

