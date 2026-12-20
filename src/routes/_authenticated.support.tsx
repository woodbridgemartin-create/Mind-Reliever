
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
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
  RefreshCw,
  Clock,
  FileText,
  ChevronDown,
  Send,
  Bell,
} from "lucide-react";
import { Card, PageHeader } from "@/components/ui";
import {
  submitSupportRequest,
  getSupportReplies,
  sendSupportReply,
  getSupportUnreadCounts,
  markSupportRepliesRead,
} from "@/lib/account/support.functions";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/support")({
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

type SupportStatus = "new" | "in_progress" | "resolved" | "closed";

type CustomerSupportTicket = {
  id: string;
  topic: string;
  subject: string;
  message: string;
  status: SupportStatus;
  created_at: string;
};

type SupportReply = {
  id: string;
  ticket_id: string;
  sender_id: string;
  sender_role: "admin" | "customer";
  message: string;
  created_at: string;
};

const statusLabels: Record<SupportStatus, string> = {
  new: "New",
  in_progress: "In progress",
  resolved: "Resolved",
  closed: "Closed",
};

const statusStyles: Record<SupportStatus, string> = {
  new: "bg-muted text-foreground",
  in_progress: "bg-[#f5f0df] text-[#806b32]",
  resolved: "bg-[#e8f2e8] text-[#456b53]",
  closed: "bg-muted text-muted-foreground",
};

const topicLabels: Record<string, string> = {
  account: "Account and login",
  membership: "Membership and billing",
  technical: "Technical issue",
  programme: "Programme and wellbeing",
  other: "Other",
};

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

function formatDate(date: string) {
  return new Date(date).toLocaleString("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function SupportPage() {
  const [topic, setTopic] = useState("account");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [ticketReference, setTicketReference] = useState("");

  const [tickets, setTickets] = useState<CustomerSupportTicket[]>([]);
  const [ticketsLoading, setTicketsLoading] = useState(true);
  const [ticketsError, setTicketsError] = useState("");

  const [expandedTicketId, setExpandedTicketId] = useState<string | null>(null);
  const [repliesByTicket, setRepliesByTicket] = useState<
    Record<string, SupportReply[]>
  >({});
  const [repliesLoading, setRepliesLoading] = useState<string | null>(null);
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});
  const [replySending, setReplySending] = useState<string | null>(null);
  const [replyErrors, setReplyErrors] = useState<Record<string, string>>({});
  const [unreadCounts, setUnreadCounts] = useState<Record<string, number>>({});
  const [unreadError, setUnreadError] = useState("");

  async function loadUnreadCounts() {
    try {
      const counts = await getSupportUnreadCounts();

      console.log("[Support] Unread counts received:", counts);

      setUnreadCounts(counts ?? {});
      setUnreadError("");
    } catch (err) {
      console.error("[Support] Could not load unread counts:", err);

      setUnreadCounts({});
      setUnreadError(
        err instanceof Error
          ? err.message
          : "Unread messages could not be loaded. Please refresh.",
      );
    }
  }

  async function loadMyTickets() {
    setTicketsLoading(true);
    setTicketsError("");

    try {
      const { data: userData, error: userError } =
        await supabase.auth.getUser();

      if (userError || !userData.user) {
        throw new Error("Please sign in to view your support requests.");
      }

      const db = supabase as any;

      const { data, error: queryError } = await db
        .from("support_requests")
        .select("id, topic, subject, message, status, created_at")
        .eq("user_id", userData.user.id)
        .order("created_at", { ascending: false });

      if (queryError) {
        console.error("[Support] Could not load customer tickets:", queryError);
        throw new Error(
          "Unable to load your support requests. Please try again.",
        );
      }

      setTickets((data ?? []) as CustomerSupportTicket[]);
      await loadUnreadCounts();
    } catch (err) {
      setTicketsError(
        err instanceof Error
          ? err.message
          : "Unable to load your support requests.",
      );
    } finally {
      setTicketsLoading(false);
    }
  }

  async function loadTicketReplies(ticketId: string) {
    setRepliesLoading(ticketId);
    setReplyErrors((current) => ({ ...current, [ticketId]: "" }));

    try {
      await markSupportRepliesRead({
        data: { ticketId },
      });

      const replies = await getSupportReplies({
        data: { ticketId },
      });

      setRepliesByTicket((current) => ({
        ...current,
        [ticketId]: replies as SupportReply[],
      }));

      await loadUnreadCounts();
    } catch (err) {
      console.error("[Support] Could not load conversation:", err);

      setReplyErrors((current) => ({
        ...current,
        [ticketId]:
          err instanceof Error
            ? err.message
            : "Unable to load this conversation. Please try again.",
      }));
    } finally {
      setRepliesLoading(null);
    }
  }

  async function toggleConversation(ticketId: string) {
    if (expandedTicketId === ticketId) {
      setExpandedTicketId(null);
      return;
    }

    setExpandedTicketId(ticketId);
    setRepliesLoading(ticketId);
    setReplyErrors((current) => ({ ...current, [ticketId]: "" }));

    try {
      await markSupportRepliesRead({
        data: { ticketId },
      });

      const replies = await getSupportReplies({
        data: { ticketId },
      });

      setRepliesByTicket((current) => ({
        ...current,
        [ticketId]: replies as SupportReply[],
      }));

      await loadUnreadCounts();
    } catch (err) {
      console.error("[Support] Could not open conversation:", err);

      setReplyErrors((current) => ({
        ...current,
        [ticketId]:
          err instanceof Error
            ? err.message
            : "Unable to load this conversation. Please try again.",
      }));
    } finally {
      setRepliesLoading(null);
    }
  }

  async function handleSendReply(
    event: FormEvent<HTMLFormElement>,
    ticketId: string,
  ) {
    event.preventDefault();

    const replyMessage = (replyDrafts[ticketId] ?? "").trim();

    if (!replyMessage || replySending) return;

    setReplySending(ticketId);
    setReplyErrors((current) => ({ ...current, [ticketId]: "" }));

    try {
      await sendSupportReply({
        data: {
          ticketId,
          message: replyMessage,
        },
      });

      setReplyDrafts((current) => ({
        ...current,
        [ticketId]: "",
      }));

      await loadTicketReplies(ticketId);
      await loadUnreadCounts();
    } catch (err) {
      console.error("[Support] Could not send reply:", err);

      setReplyErrors((current) => ({
        ...current,
        [ticketId]:
          err instanceof Error
            ? err.message
            : "Your reply could not be sent. Please try again.",
      }));
    } finally {
      setReplySending(null);
    }
  }

  useEffect(() => {
    void loadMyTickets();
  }, []);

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

      await loadMyTickets();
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

  const totalUnread = Object.values(unreadCounts).reduce(
    (total, count) => total + count,
    0,
  );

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
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold">Your support requests</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              View your previous messages, read replies and respond to our team.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {totalUnread > 0 && (
              <span className="inline-flex items-center gap-2 rounded-full bg-[#e8f2e8] px-3 py-2 text-xs font-semibold text-[#456b53]">
                <Bell className="size-3.5" />
                {totalUnread} unread {totalUnread === 1 ? "reply" : "replies"}
              </span>
            )}

            <button
              type="button"
              onClick={() => void loadMyTickets()}
              disabled={ticketsLoading}
              className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-semibold transition-colors hover:bg-muted disabled:opacity-60"
            >
              <RefreshCw
                className={`size-4 ${ticketsLoading ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
          </div>
        </div>

        {unreadError && (
          <div
            role="alert"
            className="mt-4 rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
          >
            Unread messages could not be loaded: {unreadError}
          </div>
        )}

        {ticketsLoading ? (
          <div className="mt-5 flex items-center gap-3 rounded-xl border border-border p-5 text-sm text-muted-foreground">
            <Loader2 className="size-4 animate-spin" />
            Loading your support requests...
          </div>
        ) : ticketsError ? (
          <div
            role="alert"
            className="mt-5 rounded-xl border border-destructive/30 bg-destructive/5 p-5 text-sm text-destructive"
          >
            {ticketsError}
            <button
              type="button"
              onClick={() => void loadMyTickets()}
              className="ml-2 font-semibold underline underline-offset-4"
            >
              Try again
            </button>
          </div>
        ) : tickets.length === 0 ? (
          <div className="mt-5 rounded-xl border border-dashed border-border p-6 text-center">
            <FileText className="mx-auto size-7 text-muted-foreground" />
            <h3 className="mt-3 text-sm font-semibold">
              No support requests yet
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Any messages you send to our support team will appear here.
            </p>
          </div>
        ) : (
          <div className="mt-5 space-y-3">
            {tickets.map((ticket) => {
              const isExpanded = expandedTicketId === ticket.id;
              const replies = repliesByTicket[ticket.id] ?? [];
              const unread = unreadCounts[ticket.id] ?? 0;

              return (
                <Card key={ticket.id} className="p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                          {topicLabels[ticket.topic] ?? "Support request"}
                        </p>

                        {unread > 0 && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#355746] px-2.5 py-1 text-xs font-semibold text-white">
                            <Bell className="size-3" />
                            {unread} unread
                          </span>
                        )}
                      </div>

                      <h3 className="mt-2 break-words text-base font-bold">
                        {ticket.subject}
                      </h3>

                      <p className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                        <Clock className="size-3.5" />
                        {formatDate(ticket.created_at)}
                      </p>
                    </div>

                    <span
                      className={`inline-flex shrink-0 items-center rounded-full px-3 py-1.5 text-xs font-semibold ${
                        statusStyles[ticket.status] ?? "bg-muted text-foreground"
                      }`}
                    >
                      {statusLabels[ticket.status] ?? "Unknown"}
                    </span>
                  </div>

                  <div className="mt-4 border-t border-border pt-3">
                    <p className="text-xs text-muted-foreground">
                      Reference number
                    </p>
                    <p className="mt-1 break-all font-mono text-xs text-foreground">
                      {ticket.id}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => void toggleConversation(ticket.id)}
                    className="mt-4 inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-muted"
                  >
                    <MessageSquare className="size-4" />
                    {isExpanded ? "Hide conversation" : "View conversation"}
                    <ChevronDown
                      className={`size-4 transition-transform ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isExpanded && (
                    <div className="mt-5 border-t border-border pt-5">
                      <h4 className="text-sm font-bold">Conversation</h4>

                      <div className="mt-4 space-y-4">
                        <div className="rounded-xl bg-muted/60 p-4">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="text-sm font-semibold">You</p>
                            <p className="text-xs text-muted-foreground">
                              {formatDate(ticket.created_at)}
                            </p>
                          </div>
                          <p className="mt-3 whitespace-pre-wrap text-sm leading-6">
                            {ticket.message}
                          </p>
                        </div>

                        {repliesLoading === ticket.id ? (
                          <div className="flex items-center gap-2 py-3 text-sm text-muted-foreground">
                            <Loader2 className="size-4 animate-spin" />
                            Loading conversation...
                          </div>
                        ) : replyErrors[ticket.id] &&
                          !repliesByTicket[ticket.id] ? (
                          <div
                            role="alert"
                            className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
                          >
                            {replyErrors[ticket.id]}
                            <button
                              type="button"
                              onClick={() => void toggleConversation(ticket.id)}
                              className="ml-2 font-semibold underline underline-offset-4"
                            >
                              Try again
                            </button>
                          </div>
                        ) : (
                          <>
                            {replies.map((reply) => (
                              <div
                                key={reply.id}
                                className={`rounded-xl p-4 ${
                                  reply.sender_role === "admin"
                                    ? "border border-primary/20 bg-primary/5"
                                    : "bg-muted/60"
                                }`}
                              >
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <p className="text-sm font-semibold">
                                    {reply.sender_role === "admin"
                                      ? "Mind Reliever support"
                                      : "You"}
                                  </p>
                                  <p className="text-xs text-muted-foreground">
                                    {formatDate(reply.created_at)}
                                  </p>
                                </div>
                                <p className="mt-3 whitespace-pre-wrap text-sm leading-6">
                                  {reply.message}
                                </p>
                              </div>
                            ))}

                            {replies.length === 0 && (
                              <p className="rounded-lg border border-dashed border-border p-4 text-sm text-muted-foreground">
                                No replies yet. When our support team responds,
                                their message will appear here.
                              </p>
                            )}
                          </>
                        )}
                      </div>

                      <form
                        onSubmit={(event) =>
                          void handleSendReply(event, ticket.id)
                        }
                        className="mt-5 space-y-3"
                      >
                        <label
                          htmlFor={`reply-${ticket.id}`}
                          className="block text-sm font-semibold"
                        >
                          Your reply
                        </label>

                        <textarea
                          id={`reply-${ticket.id}`}
                          value={replyDrafts[ticket.id] ?? ""}
                          onChange={(event) =>
                            setReplyDrafts((current) => ({
                              ...current,
                              [ticket.id]: event.target.value,
                            }))
                          }
                          className="input-calm min-h-28 w-full"
                          placeholder="Write a message to our support team..."
                          maxLength={5000}
                          required
                        />

                        {replyErrors[ticket.id] && (
                          <div
                            role="alert"
                            className="rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive"
                          >
                            {replyErrors[ticket.id]}
                          </div>
                        )}

                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={() => void loadTicketReplies(ticket.id)}
                            disabled={repliesLoading === ticket.id}
                            className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground disabled:opacity-60"
                          >
                            <RefreshCw
                              className={`size-4 ${
                                repliesLoading === ticket.id
                                  ? "animate-spin"
                                  : ""
                              }`}
                            />
                            Refresh conversation
                          </button>

                          <button
                            type="submit"
                            disabled={
                              replySending === ticket.id ||
                              !(replyDrafts[ticket.id] ?? "").trim()
                            }
                            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            {replySending === ticket.id ? (
                              <>
                                <Loader2 className="size-4 animate-spin" />
                                Sending...
                              </>
                            ) : (
                              <>
                                <Send className="size-4" />
                                Send reply
                              </>
                            )}
                          </button>
                        </div>
                      </form>
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        )}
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
