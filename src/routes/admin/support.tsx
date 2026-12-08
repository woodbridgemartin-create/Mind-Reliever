
import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Clock3,
  Inbox,
  LoaderCircle,
  RefreshCw,
  ShieldCheck,
  XCircle,
  MessageSquare,
  Send,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import {
  getSupportReplies,
  sendSupportReply,
} from '@/lib/account/support.functions';

type SupportStatus = 'new' | 'in_progress' | 'resolved' | 'closed';

type SupportTicket = {
  id: string;
  user_id: string;
  email: string;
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
  sender_role: 'admin' | 'customer';
  message: string;
  created_at: string;
};

export const Route = createFileRoute('/admin/support')({
  component: AdminSupportPage,
});

function AdminSupportPage() {
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [updating, setUpdating] = useState<string | null>(null);
  const [notice, setNotice] = useState('');

  const [openTicket, setOpenTicket] = useState<string | null>(null);
  const [replies, setReplies] = useState<Record<string, SupportReply[]>>({});
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});
  const [repliesLoading, setRepliesLoading] = useState<string | null>(null);
  const [sendingReply, setSendingReply] = useState<string | null>(null);
  const [replyErrors, setReplyErrors] = useState<Record<string, string>>({});

  async function loadTickets() {
    setLoading(true);
    setLoadError('');
    setNotice('');

    try {
      const { data: userData, error: userError } =
        await supabase.auth.getUser();

      if (userError || !userData.user) {
        throw new Error('Please sign in to access the support inbox.');
      }

      const db = supabase as any;

      const { data: admin, error: adminError } = await db
        .from('admin_users')
        .select('user_id')
        .eq('user_id', userData.user.id)
        .maybeSingle();

      if (adminError || !admin) {
        throw new Error(
          'You are not authorised to access the support inbox.',
        );
      }

      const { data, error } = await db
        .from('support_requests')
        .select(
          'id, user_id, email, topic, subject, message, status, created_at',
        )
        .order('created_at', { ascending: false });

      if (error) {
        console.error('[Support Admin] Could not load tickets:', error);
        throw new Error('Unable to load support requests. Please try again.');
      }

      setTickets((data ?? []) as SupportTicket[]);
    } catch (error) {
      setLoadError(
        error instanceof Error
          ? error.message
          : 'Unable to load support requests.',
      );
    } finally {
      setLoading(false);
    }
  }

  async function changeStatus(
    ticketId: string,
    status: SupportStatus,
  ) {
    setUpdating(ticketId);
    setNotice('');
    setLoadError('');

    try {
      const db = supabase as any;

      const { data, error } = await db
        .from('support_requests')
        .update({ status })
        .eq('id', ticketId)
        .select('id, status')
        .single();

      if (error || !data) {
        console.error('[Support Admin] Could not update ticket:', error);
        throw new Error('Unable to update this support request.');
      }

      setTickets((current) =>
        current.map((ticket) =>
          ticket.id === ticketId
            ? { ...ticket, status: data.status as SupportStatus }
            : ticket,
        ),
      );

      setNotice('Ticket status updated successfully.');
    } catch (error) {
      setLoadError(
        error instanceof Error
          ? error.message
          : 'Unable to update ticket status.',
      );
    } finally {
      setUpdating(null);
    }
  }

  async function openConversation(ticketId: string) {
    if (openTicket === ticketId) {
      setOpenTicket(null);
      return;
    }

    setOpenTicket(ticketId);
    setRepliesLoading(ticketId);
    setReplyErrors((current) => ({ ...current, [ticketId]: '' }));

    try {
      const result = await getSupportReplies({
        data: { ticketId },
      });

      setReplies((current) => ({
        ...current,
        [ticketId]: result as SupportReply[],
      }));
    } catch (error) {
      setReplyErrors((current) => ({
        ...current,
        [ticketId]:
          error instanceof Error
            ? error.message
            : 'Unable to load this conversation.',
      }));
    } finally {
      setRepliesLoading(null);
    }
  }

  async function refreshConversation(ticketId: string) {
    setRepliesLoading(ticketId);
    setReplyErrors((current) => ({ ...current, [ticketId]: '' }));

    try {
      const result = await getSupportReplies({
        data: { ticketId },
      });

      setReplies((current) => ({
        ...current,
        [ticketId]: result as SupportReply[],
      }));
    } catch (error) {
      setReplyErrors((current) => ({
        ...current,
        [ticketId]:
          error instanceof Error
            ? error.message
            : 'Unable to refresh this conversation.',
      }));
    } finally {
      setRepliesLoading(null);
    }
  }

  async function submitReply(ticketId: string) {
    const message = (replyDrafts[ticketId] ?? '').trim();

    if (!message || sendingReply === ticketId) return;

    setSendingReply(ticketId);
    setReplyErrors((current) => ({ ...current, [ticketId]: '' }));

    try {
      await sendSupportReply({
        data: { ticketId, message },
      });

      setReplyDrafts((current) => ({
        ...current,
        [ticketId]: '',
      }));

      await refreshConversation(ticketId);
      setNotice('Your reply has been sent successfully.');
    } catch (error) {
      setReplyErrors((current) => ({
        ...current,
        [ticketId]:
          error instanceof Error
            ? error.message
            : 'Your reply could not be sent.',
      }));
    } finally {
      setSendingReply(null);
    }
  }

  useEffect(() => {
    void loadTickets();
  }, []);

  const counts = {
    new: tickets.filter((ticket) => ticket.status === 'new').length,
    in_progress: tickets.filter(
      (ticket) => ticket.status === 'in_progress',
    ).length,
    resolved: tickets.filter(
      (ticket) => ticket.status === 'resolved',
    ).length,
    closed: tickets.filter((ticket) => ticket.status === 'closed').length,
  };

  const dateFormat = (date: string) =>
    new Date(date).toLocaleString('en-GB', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });

  return (
    <main className="min-h-screen bg-[#f7f5ef] px-4 py-8 text-[#263c32] sm:px-8">
      <div className="mx-auto max-w-6xl">
        <a
          href="/profile"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#60766a] hover:text-[#294b3b]"
        >
          <ArrowLeft size={17} />
          Back to profile
        </a>

        <header className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#e6eee7] px-3 py-1.5 text-xs font-semibold text-[#456b53]">
              <ShieldCheck size={14} />
              Private administrator area
            </div>

            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Support inbox
            </h1>

            <p className="mt-2 text-sm text-[#718077]">
              Manage customer questions and support requests.
            </p>
          </div>

          <button
            type="button"
            onClick={() => void loadTickets()}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#dce4dc] bg-white px-4 py-3 text-sm font-semibold text-[#365544] shadow-sm hover:bg-[#f1f5f0] disabled:opacity-50"
          >
            <RefreshCw size={16} />
            Refresh inbox
          </button>
        </header>

        <section className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: 'New', value: counts.new, icon: Inbox },
            { label: 'In progress', value: counts.in_progress, icon: Clock3 },
            { label: 'Resolved', value: counts.resolved, icon: CheckCircle2 },
            { label: 'Closed', value: counts.closed, icon: XCircle },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-[#e5e7df] bg-white p-5 shadow-sm"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm text-[#77847b]">
                  {item.label}
                </span>
                <item.icon size={18} className="text-[#76927c]" />
              </div>
              <p className="text-3xl font-semibold tabular-nums">
                {item.value}
              </p>
            </div>
          ))}
        </section>

        {notice && (
          <div className="mb-5 flex items-center gap-2 rounded-xl border border-[#cfe2d1] bg-[#edf5ed] p-4 text-sm text-[#3f6848]">
            <CheckCircle2 size={17} />
            {notice}
          </div>
        )}

        {loadError && (
          <div className="mb-5 flex items-start gap-2 rounded-xl border border-[#ecd4cc] bg-[#fff2ed] p-4 text-sm text-[#94543e]">
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            <div>
              <p>{loadError}</p>
              <button
                type="button"
                onClick={() => void loadTickets()}
                className="mt-2 font-semibold underline"
              >
                Try again
              </button>
            </div>
          </div>
        )}

        <section className="overflow-hidden rounded-2xl border border-[#e5e7df] bg-white shadow-sm">
          <div className="border-b border-[#edf0e9] px-5 py-4 sm:px-6">
            <h2 className="font-semibold">Customer requests</h2>
            <p className="mt-1 text-xs text-[#849087]">
              {tickets.length} total{' '}
              {tickets.length === 1 ? 'request' : 'requests'}
            </p>
          </div>

          {loading ? (
            <div className="flex items-center justify-center gap-3 p-14 text-sm text-[#718077]">
              <LoaderCircle className="animate-spin" size={20} />
              Loading support requests…
            </div>
          ) : tickets.length === 0 && !loadError ? (
            <div className="p-14 text-center">
              <Inbox size={32} className="mx-auto mb-3 text-[#91a395]" />
              <h3 className="font-semibold">No support requests yet</h3>
              <p className="mt-1 text-sm text-[#849087]">
                New customer messages will appear here.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#edf0e9]">
              {tickets.map((ticket) => (
                <article key={ticket.id} className="p-5 sm:p-6">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row">
                    <div className="min-w-0">
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-[#edf3ed] px-2.5 py-1 text-xs font-semibold capitalize text-[#52745a]">
                          {ticket.topic}
                        </span>
                        <span className="text-xs text-[#89938b]">
                          {dateFormat(ticket.created_at)}
                        </span>
                      </div>

                      <h3 className="text-lg font-semibold">
                        {ticket.subject}
                      </h3>

                      <a
                        href={`mailto:${ticket.email}`}
                        className="mt-1 inline-block text-sm text-[#52745a] underline underline-offset-2"
                      >
                        {ticket.email}
                      </a>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <label
                        htmlFor={`status-${ticket.id}`}
                        className="sr-only"
                      >
                        Ticket status
                      </label>

                      <select
                        id={`status-${ticket.id}`}
                        value={ticket.status}
                        disabled={updating === ticket.id}
                        onChange={(event) =>
                          void changeStatus(
                            ticket.id,
                            event.target.value as SupportStatus,
                          )
                        }
                        className="rounded-xl border border-[#dce4dc] bg-[#fbfcfa] px-3 py-2.5 text-sm font-medium text-[#365544] outline-none focus:border-[#78967d] disabled:opacity-50"
                      >
                        <option value="new">New</option>
                        <option value="in_progress">In progress</option>
                        <option value="resolved">Resolved</option>
                        <option value="closed">Closed</option>
                      </select>

                      {updating === ticket.id && (
                        <LoaderCircle
                          size={17}
                          className="animate-spin text-[#76927c]"
                        />
                      )}
                    </div>
                  </div>

                  <div className="mt-4 whitespace-pre-wrap rounded-xl bg-[#f8f8f4] p-4 text-sm leading-6 text-[#526258]">
                    {ticket.message}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <p className="break-all text-[11px] text-[#a0a99f]">
                      Reference: {ticket.id}
                    </p>

                    <button
                      type="button"
                      onClick={() => void openConversation(ticket.id)}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#dce4dc] bg-white px-4 py-2.5 text-sm font-semibold text-[#365544] hover:bg-[#f1f5f0]"
                    >
                      <MessageSquare size={16} />
                      {openTicket === ticket.id
                        ? 'Close conversation'
                        : 'View conversation'}
                      {openTicket === ticket.id ? (
                        <ChevronUp size={16} />
                      ) : (
                        <ChevronDown size={16} />
                      )}
                    </button>
                  </div>

                  {openTicket === ticket.id && (
                    <div className="mt-5 rounded-2xl border border-[#e3e9e1] bg-[#fafbf8] p-4 sm:p-5">
                      <div className="mb-4 flex items-center justify-between gap-3">
                        <div>
                          <h4 className="font-semibold">
                            Ticket conversation
                          </h4>
                          <p className="mt-1 text-xs text-[#849087]">
                            Replies are visible to the customer.
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            void refreshConversation(ticket.id)
                          }
                          disabled={repliesLoading === ticket.id}
                          className="inline-flex items-center gap-2 rounded-lg border border-[#dce4dc] bg-white px-3 py-2 text-xs font-semibold text-[#365544] disabled:opacity-50"
                        >
                          <RefreshCw
                            size={14}
                            className={
                              repliesLoading === ticket.id
                                ? 'animate-spin'
                                : ''
                            }
                          />
                          Refresh
                        </button>
                      </div>

                      {repliesLoading === ticket.id ? (
                        <div className="flex items-center gap-2 py-6 text-sm text-[#718077]">
                          <LoaderCircle
                            size={17}
                            className="animate-spin"
                          />
                          Loading conversation…
                        </div>
                      ) : (
                        <div className="space-y-3">
                          <div className="rounded-xl border border-[#e5e7df] bg-white p-4">
                            <div className="mb-2 flex flex-wrap justify-between gap-2">
                              <span className="text-xs font-semibold text-[#52745a]">
                                Original customer message
                              </span>
                              <span className="text-xs text-[#929b93]">
                                {dateFormat(ticket.created_at)}
                              </span>
                            </div>
                            <p className="whitespace-pre-wrap text-sm leading-6 text-[#526258]">
                              {ticket.message}
                            </p>
                          </div>

                          {(replies[ticket.id] ?? []).map((reply) => (
                            <div
                              key={reply.id}
                              className={`rounded-xl border p-4 ${
                                reply.sender_role === 'admin'
                                  ? 'border-[#d5e4d5] bg-[#edf5ed]'
                                  : 'border-[#e5e7df] bg-white'
                              }`}
                            >
                              <div className="mb-2 flex flex-wrap justify-between gap-2">
                                <span className="text-xs font-semibold text-[#52745a]">
                                  {reply.sender_role === 'admin'
                                    ? 'Mind Reliever support'
                                    : 'Customer'}
                                </span>
                                <span className="text-xs text-[#929b93]">
                                  {dateFormat(reply.created_at)}
                                </span>
                              </div>
                              <p className="whitespace-pre-wrap text-sm leading-6 text-[#526258]">
                                {reply.message}
                              </p>
                            </div>
                          ))}

                          {(replies[ticket.id] ?? []).length === 0 && (
                            <p className="rounded-xl border border-dashed border-[#dce4dc] p-4 text-center text-sm text-[#849087]">
                              No replies yet. Send the first response below.
                            </p>
                          )}
                        </div>
                      )}

                      {replyErrors[ticket.id] && (
                        <div
                          role="alert"
                          className="mt-4 rounded-lg border border-[#ecd4cc] bg-[#fff2ed] p-3 text-sm text-[#94543e]"
                        >
                          {replyErrors[ticket.id]}
                        </div>
                      )}

                      <div className="mt-5">
                        <label
                          htmlFor={`reply-${ticket.id}`}
                          className="mb-2 block text-sm font-semibold"
                        >
                          Write a reply
                        </label>

                        <textarea
                          id={`reply-${ticket.id}`}
                          value={replyDrafts[ticket.id] ?? ''}
                          onChange={(event) =>
                            setReplyDrafts((current) => ({
                              ...current,
                              [ticket.id]: event.target.value,
                            }))
                          }
                          placeholder="Write your response to the customer..."
                          maxLength={5000}
                          rows={4}
                          className="w-full rounded-xl border border-[#dce4dc] bg-white p-3 text-sm leading-6 text-[#263c32] outline-none placeholder:text-[#a0aaa1] focus:border-[#78967d]"
                        />

                        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                          <span className="text-xs text-[#929b93]">
                            {(
                              replyDrafts[ticket.id] ?? ''
                            ).length}{' '}
                            / 5000 characters
                          </span>

                          <button
                            type="button"
                            onClick={() => void submitReply(ticket.id)}
                            disabled={
                              !(replyDrafts[ticket.id] ?? '').trim() ||
                              sendingReply === ticket.id
                            }
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#456b53] px-5 py-3 text-sm font-semibold text-white hover:bg-[#365544] disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {sendingReply === ticket.id ? (
                              <>
                                <LoaderCircle
                                  size={16}
                                  className="animate-spin"
                                />
                                Sending…
                              </>
                            ) : (
                              <>
                                <Send size={16} />
                                Send reply
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>

        <p className="mt-6 text-center text-xs text-[#9aa49b]">
          Mind Reliever · Private support administration
        </p>
      </div>
    </main>
  );
}
