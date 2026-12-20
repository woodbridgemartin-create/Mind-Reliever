
import { createFileRoute, redirect, useNavigate } from '@tanstack/react-router';
import { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock3,
  Inbox,
  LoaderCircle,
  RefreshCw,
  ShieldCheck,
  MessageSquare,
  Send,
  ChevronDown,
  ChevronUp,
  Mail,
  LogOut,
} from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import {
  getSupportReplies,
  sendSupportReply,
  getSupportUnreadCounts,
  markSupportRepliesRead,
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

export const Route = createFileRoute('/_authenticated/admin/support')({
  beforeLoad: async () => {
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      throw redirect({
        to: '/auth',
        replace: true,
      });
    }

    const { data: admin, error: adminError } = await supabase
      .from('admin_users')
      .select('user_id')
      .eq('user_id', user.id)
      .maybeSingle();

    if (adminError || !admin) {
      throw redirect({
        to: '/app',
        replace: true,
      });
    }
  },
  component: AdminSupportPage,
});

function AdminSupportPage() {
  const navigate = useNavigate();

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
  const [unreadCounts, setUnreadCounts] = useState<Record<string, number>>({});

  async function handleLogout() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      setNotice('Unable to log out. Please try again.');
      return;
    }

    await navigate({ to: '/auth', replace: true });
  }

  const loadUnreadCounts = useCallback(async () => {
    try {
      const counts = await getSupportUnreadCounts();
      setUnreadCounts(counts ?? {});
    } catch (error) {
      console.error('[Support Admin] Could not load unread counts:', error);
    }
  }, []);

  const loadTickets = useCallback(async () => {
    setLoading(true);
    setLoadError('');

    try {
      const { data: authData, error: authError } =
        await supabase.auth.getUser();

      if (authError || !authData.user) {
        throw new Error('Please sign in to access the support inbox.');
      }

      const { data: admin, error: adminError } = await supabase
        .from('admin_users')
        .select('user_id')
        .eq('user_id', authData.user.id)
        .maybeSingle();

      if (adminError || !admin) {
        throw new Error('You are not authorised to access the support inbox.');
      }

      const { data, error } = await supabase
        .from('support_requests')
        .select(
          'id, user_id, email, topic, subject, message, status, created_at',
        )
        .order('created_at', { ascending: false });

      if (error) {
        throw error;
      }

      setTickets((data ?? []) as SupportTicket[]);
      await loadUnreadCounts();
    } catch (error) {
      console.error('[Support Admin] Could not load tickets:', error);
      setLoadError(
        error instanceof Error
          ? error.message
          : 'Unable to load support requests.',
      );
    } finally {
      setLoading(false);
    }
  }, [loadUnreadCounts]);

  useEffect(() => {
    void loadTickets();
  }, [loadTickets]);

  async function changeStatus(
    ticketId: string,
    status: SupportStatus,
  ) {
    setUpdating(ticketId);
    setNotice('');

    try {
      const { error } = await supabase
        .from('support_requests')
        .update({ status })
        .eq('id', ticketId);

      if (error) {
        throw error;
      }

      setTickets((current) =>
        current.map((ticket) =>
          ticket.id === ticketId ? { ...ticket, status } : ticket,
        ),
      );

      setNotice('Support request status updated.');
    } catch (error) {
      console.error('[Support Admin] Status update failed:', error);
      setNotice('Unable to update the support request status.');
    } finally {
      setUpdating(null);
    }
  }

  async function refreshConversation(ticketId: string) {
    setRepliesLoading(ticketId);

    try {
      const result = await getSupportReplies({
        data: { ticketId },
      });

      setReplies((current) => ({
        ...current,
        [ticketId]: result as SupportReply[],
      }));

      await loadUnreadCounts();
    } catch (error) {
      console.error('[Support Admin] Could not load replies:', error);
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

  async function openConversation(ticketId: string) {
    if (openTicket === ticketId) {
      setOpenTicket(null);
      return;
    }

    setOpenTicket(ticketId);
    setReplyErrors((current) => ({
      ...current,
      [ticketId]: '',
    }));
    setRepliesLoading(ticketId);

    try {
      await markSupportRepliesRead({
        data: { ticketId },
      });

      const result = await getSupportReplies({
        data: { ticketId },
      });

      setReplies((current) => ({
        ...current,
        [ticketId]: result as SupportReply[],
      }));

      await loadUnreadCounts();
    } catch (error) {
      console.error('[Support Admin] Could not open conversation:', error);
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

  async function submitReply(ticketId: string) {
    const message = (replyDrafts[ticketId] ?? '').trim();

    if (!message) {
      return;
    }

    setSendingReply(ticketId);
    setReplyErrors((current) => ({
      ...current,
      [ticketId]: '',
    }));

    try {
      await sendSupportReply({
        data: { ticketId, message },
      });

      setReplyDrafts((current) => ({
        ...current,
        [ticketId]: '',
      }));

      await refreshConversation(ticketId);
      setNotice('Your reply has been sent.');
    } catch (error) {
      console.error('[Support Admin] Could not send reply:', error);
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

  const newCount = tickets.filter((ticket) => ticket.status === 'new').length;
  const inProgressCount = tickets.filter(
    (ticket) => ticket.status === 'in_progress',
  ).length;
  const resolvedCount = tickets.filter(
    (ticket) => ticket.status === 'resolved',
  ).length;
  const closedCount = tickets.filter(
    (ticket) => ticket.status === 'closed',
  ).length;

  const totalUnread = Object.values(unreadCounts).reduce(
    (total, count) => total + count,
    0,
  );

  function formatDate(value: string) {
    return new Date(value).toLocaleString('en-GB', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  }

  function statusLabel(status: SupportStatus) {
    switch (status) {
      case 'new':
        return 'New';
      case 'in_progress':
        return 'In progress';
      case 'resolved':
        return 'Resolved';
      case 'closed':
        return 'Closed';
    }
  }

  function statusStyle(status: SupportStatus) {
    switch (status) {
      case 'new':
        return 'bg-amber-50 text-amber-800 border-amber-200';
      case 'in_progress':
        return 'bg-emerald-50 text-emerald-800 border-emerald-200';
      case 'resolved':
        return 'bg-stone-100 text-stone-700 border-stone-200';
      case 'closed':
        return 'bg-stone-100 text-stone-500 border-stone-200';
    }
  }

  return (
    <main className="min-h-screen bg-[#f7f6f1] px-4 py-8 text-[#263b32] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-[#718477]">
              <ShieldCheck size={16} />
              Private administration
            </div>
            <h1 className="text-3xl font-semibold tracking-tight">
              Support inbox
            </h1>
            <p className="mt-2 text-sm text-[#718477]">
              Manage customer requests and conversations.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => void loadTickets()}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#dce4dc] bg-white px-4 py-2.5 text-sm font-medium text-[#355746] transition hover:bg-[#f0f4ef] disabled:opacity-50"
            >
              <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
              Refresh inbox
            </button>

            <button
              type="button"
              onClick={() => void handleLogout()}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#e5d8d4] bg-white px-4 py-2.5 text-sm font-medium text-[#8b4940] transition hover:bg-[#fbf1ee]"
            >
              <LogOut size={16} />
              Log out
            </button>
          </div>
        </header>

        {notice && (
          <div className="rounded-xl border border-[#d7e5d9] bg-[#edf5ed] px-4 py-3 text-sm text-[#355746]">
            {notice}
          </div>
        )}

        {loadError && (
          <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            {loadError}
          </div>
        )}

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <div className="rounded-2xl border border-[#e5e7df] bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#718477]">Total requests</span>
              <Inbox size={19} className="text-[#718477]" />
            </div>
            <p className="mt-3 text-3xl font-semibold">{tickets.length}</p>
          </div>

          <div className="rounded-2xl border border-[#e5e7df] bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#718477]">New</span>
              <AlertCircle size={19} className="text-amber-600" />
            </div>
            <p className="mt-3 text-3xl font-semibold">{newCount}</p>
          </div>

          <div className="rounded-2xl border border-[#e5e7df] bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#718477]">In progress</span>
              <Clock3 size={19} className="text-[#52765f]" />
            </div>
            <p className="mt-3 text-3xl font-semibold">{inProgressCount}</p>
          </div>

          <div className="rounded-2xl border border-[#e5e7df] bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#718477]">Resolved</span>
              <CheckCircle2 size={19} className="text-[#52765f]" />
            </div>
            <p className="mt-3 text-3xl font-semibold">{resolvedCount}</p>
          </div>

          <div className="rounded-2xl border border-[#dce8dc] bg-[#edf5ed] p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#355746]">Unread replies</span>
              <Mail size={19} className="text-[#355746]" />
            </div>
            <p className="mt-3 text-3xl font-semibold text-[#355746]">
              {totalUnread}
            </p>
          </div>
        </section>

        <section className="overflow-hidden rounded-2xl border border-[#e5e7df] bg-white">
          <div className="flex items-center justify-between border-b border-[#edf0e9] px-5 py-4">
            <div>
              <h2 className="font-semibold">Customer requests</h2>
              <p className="mt-1 text-xs text-[#829084]">
                Select a request to view its conversation.
              </p>
            </div>
            <span className="rounded-full bg-[#f0f4ef] px-3 py-1 text-xs font-medium text-[#52765f]">
              {tickets.length} requests
            </span>
          </div>

          {loading ? (
            <div className="flex items-center justify-center gap-3 px-6 py-16 text-sm text-[#718477]">
              <LoaderCircle size={20} className="animate-spin" />
              Loading support requests...
            </div>
          ) : tickets.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <Inbox size={32} className="mx-auto text-[#a3b0a4]" />
              <p className="mt-3 font-medium">No support requests yet</p>
              <p className="mt-1 text-sm text-[#829084]">
                Customer requests will appear here.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#edf0e9]">
              {tickets.map((ticket) => {
                const unread = unreadCounts[ticket.id] ?? 0;
                const isOpen = openTicket === ticket.id;

                return (
                  <article key={ticket.id} className="p-5 sm:p-6">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                      <div className="min-w-0 flex-1">
                        <div className="mb-2 flex flex-wrap items-center gap-2">
                          <span
                            className={`rounded-full border px-2.5 py-1 text-xs font-medium ${statusStyle(ticket.status)}`}
                          >
                            {statusLabel(ticket.status)}
                          </span>

                          {unread > 0 && (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#355746] px-2.5 py-1 text-xs font-semibold text-white">
                              <Mail size={12} />
                              {unread} unread
                            </span>
                          )}

                          <span className="text-xs text-[#829084]">
                            {ticket.topic}
                          </span>
                        </div>

                        <h3 className="text-lg font-semibold text-[#263b32]">
                          {ticket.subject}
                        </h3>

                        <p className="mt-1 text-sm text-[#718477]">
                          {ticket.email}
                        </p>

                        <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-[#526459]">
                          {ticket.message}
                        </p>

                        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#829084]">
                          <span>Reference: {ticket.id}</span>
                          <span>{formatDate(ticket.created_at)}</span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-3 sm:flex-row lg:w-52 lg:flex-col">
                        <label className="flex flex-1 flex-col gap-1.5 text-xs font-medium text-[#718477]">
                          Request status
                          <select
                            value={ticket.status}
                            onChange={(event) =>
                              void changeStatus(
                                ticket.id,
                                event.target.value as SupportStatus,
                              )
                            }
                            disabled={updating === ticket.id}
                            className="rounded-xl border border-[#dce4dc] bg-white px-3 py-2.5 text-sm text-[#355746] outline-none focus:border-[#789780] disabled:opacity-50"
                          >
                            <option value="new">New</option>
                            <option value="in_progress">In progress</option>
                            <option value="resolved">Resolved</option>
                            <option value="closed">Closed</option>
                          </select>
                        </label>

                        <button
                          type="button"
                          onClick={() => void openConversation(ticket.id)}
                          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#355746] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#294536]"
                        >
                          <MessageSquare size={16} />
                          {isOpen ? 'Hide conversation' : 'View conversation'}
                          {isOpen ? (
                            <ChevronUp size={15} />
                          ) : (
                            <ChevronDown size={15} />
                          )}
                        </button>
                      </div>
                    </div>

                    {isOpen && (
                      <div className="mt-6 rounded-2xl border border-[#e5eae2] bg-[#f8f9f5] p-4 sm:p-5">
                        <div className="mb-4 flex items-center justify-between gap-3">
                          <h4 className="font-semibold text-[#355746]">
                            Conversation
                          </h4>
                          <button
                            type="button"
                            onClick={() => void refreshConversation(ticket.id)}
                            disabled={repliesLoading === ticket.id}
                            className="inline-flex items-center gap-2 text-xs font-medium text-[#52765f] hover:text-[#263b32] disabled:opacity-50"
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

                        <div className="space-y-3">
                          <div className="rounded-xl border border-[#e5e7df] bg-white p-4">
                            <div className="mb-2 flex items-center justify-between gap-3">
                              <span className="text-xs font-semibold text-[#355746]">
                                Original customer request
                              </span>
                              <span className="text-xs text-[#829084]">
                                {formatDate(ticket.created_at)}
                              </span>
                            </div>
                            <p className="whitespace-pre-wrap text-sm leading-6 text-[#526459]">
                              {ticket.message}
                            </p>
                          </div>

                          {repliesLoading === ticket.id &&
                          !replies[ticket.id] ? (
                            <div className="flex items-center gap-2 py-5 text-sm text-[#718477]">
                              <LoaderCircle
                                size={17}
                                className="animate-spin"
                              />
                              Loading conversation...
                            </div>
                          ) : (
                            (replies[ticket.id] ?? []).map((reply) => (
                              <div
                                key={reply.id}
                                className={`rounded-xl border p-4 ${
                                  reply.sender_role === 'admin'
                                    ? 'ml-0 border-[#dce8dc] bg-[#edf5ed] sm:ml-10'
                                    : 'mr-0 border-[#e5e7df] bg-white sm:mr-10'
                                }`}
                              >
                                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                                  <span className="text-xs font-semibold text-[#355746]">
                                    {reply.sender_role === 'admin'
                                      ? 'Mind Reliever support'
                                      : 'Customer'}
                                  </span>
                                  <span className="text-xs text-[#829084]">
                                    {formatDate(reply.created_at)}
                                  </span>
                                </div>
                                <p className="whitespace-pre-wrap text-sm leading-6 text-[#526459]">
                                  {reply.message}
                                </p>
                              </div>
                            ))
                          )}
                        </div>

                        {replyErrors[ticket.id] && (
                          <p className="mt-3 text-sm text-red-700">
                            {replyErrors[ticket.id]}
                          </p>
                        )}

                        <div className="mt-5 border-t border-[#e5eae2] pt-5">
                          <label
                            htmlFor={`reply-${ticket.id}`}
                            className="mb-2 block text-sm font-semibold text-[#355746]"
                          >
                            Reply to customer
                          </label>
                          <textarea
                            id={`reply-${ticket.id}`}
                            rows={4}
                            value={replyDrafts[ticket.id] ?? ''}
                            onChange={(event) =>
                              setReplyDrafts((current) => ({
                                ...current,
                                [ticket.id]: event.target.value,
                              }))
                            }
                            placeholder="Write your reply..."
                            className="w-full resize-y rounded-xl border border-[#dce4dc] bg-white px-4 py-3 text-sm text-[#263b32] outline-none placeholder:text-[#a1ada3] focus:border-[#789780]"
                          />
                          <div className="mt-3 flex justify-end">
                            <button
                              type="button"
                              onClick={() => void submitReply(ticket.id)}
                              disabled={
                                sendingReply === ticket.id ||
                                !(replyDrafts[ticket.id] ?? '').trim()
                              }
                              className="inline-flex items-center gap-2 rounded-xl bg-[#355746] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#294536] disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              {sendingReply === ticket.id ? (
                                <LoaderCircle
                                  size={16}
                                  className="animate-spin"
                                />
                              ) : (
                                <Send size={16} />
                              )}
                              Send reply
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <div className="flex items-start gap-3 rounded-xl border border-[#e2e8df] bg-[#f0f4ef] p-4 text-xs leading-5 text-[#627669]">
          <ShieldCheck size={17} className="mt-0.5 shrink-0" />
          Support conversations are private. Only authorised administrators
          and the customer who submitted each request can access its messages.
        </div>
      </div>
    </main>
  );
}
