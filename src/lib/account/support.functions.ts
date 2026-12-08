

import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';

const supportRequestSchema = z.object({
  topic: z.enum([
    'account',
    'membership',
    'technical',
    'programme',
    'other',
  ]),
  subject: z.string().trim().min(3).max(150),
  message: z.string().trim().min(10).max(5000),
});

const supportStatusSchema = z.object({
  ticketId: z.string().uuid(),
  status: z.enum([
    'new',
    'in_progress',
    'resolved',
    'closed',
  ]),
});

const supportReplySchema = z.object({
  ticketId: z.string().uuid(),
  message: z.string().trim().min(1).max(5000),
});

// Verify administrator access on the server
async function requireSupportAdmin(context: {
  userId: string;
  supabase: unknown;
}) {
  const db = context.supabase as any;

  const { data: admin, error } = await db
    .from('admin_users')
    .select('user_id')
    .eq('user_id', context.userId)
    .maybeSingle();

  if (error || !admin) {
    console.error('[Support Admin] Administrator check failed:', error);
    throw new Error(
      'You are not authorised to access the support inbox.',
    );
  }

  return db;
}

// Customer: submit a support request
export const submitSupportRequest = createServerFn({ method: 'POST' })
  .inputValidator(supportRequestSchema)
  .middleware([requireSupabaseAuth])
  .handler(async ({ context, data }) => {
    const email =
      typeof context.claims.email === 'string'
        ? context.claims.email.trim().toLowerCase()
        : '';

    if (!email) {
      throw new Error(
        'We could not verify your account email address. Please sign in again.',
      );
    }

    const { data: ticket, error } = await context.supabase
      .from('support_requests')
      .insert({
        user_id: context.userId,
        email,
        topic: data.topic,
        subject: data.subject,
        message: data.message,
      })
      .select('id, created_at, status')
      .single();

    if (error || !ticket) {
      console.error('[Support] Ticket submission failed:', error);
      throw new Error(
        'Your support request could not be submitted. Please try again.',
      );
    }

    return {
      reference: ticket.id,
      createdAt: ticket.created_at,
      status: ticket.status,
    };
  });

// Administrator: retrieve all support tickets
export const getSupportRequests = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const db = await requireSupportAdmin(context);

    const { data: tickets, error } = await db
      .from('support_requests')
      .select(
        'id, user_id, email, topic, subject, message, status, created_at',
      )
      .order('created_at', { ascending: false });

    if (error) {
      console.error('[Support Admin] Could not load tickets:', error);
      throw new Error('Unable to load support requests. Please try again.');
    }

    return tickets ?? [];
  });

// Administrator: update a ticket's status
export const updateSupportRequestStatus = createServerFn({
  method: 'POST',
})
  .inputValidator(supportStatusSchema)
  .middleware([requireSupabaseAuth])
  .handler(async ({ context, data }) => {
    const db = await requireSupportAdmin(context);

    const { data: ticket, error } = await db
      .from('support_requests')
      .update({ status: data.status })
      .eq('id', data.ticketId)
      .select('id, status')
      .single();

    if (error || !ticket) {
      console.error('[Support Admin] Could not update ticket:', error);
      throw new Error('Unable to update this support request.');
    }

    return {
      id: ticket.id,
      status: ticket.status,
    };
  });

// Retrieve replies for a ticket.
// Customers can only access their own ticket; administrators can access all.
export const getSupportReplies = createServerFn({ method: 'POST' })
  .inputValidator(z.object({
    ticketId: z.string().uuid(),
  }))
  .middleware([requireSupabaseAuth])
  .handler(async ({ context, data }) => {
    const db = context.supabase as any;

    const { data: ticket, error: ticketError } = await db
      .from('support_requests')
      .select('id, user_id')
      .eq('id', data.ticketId)
      .maybeSingle();

    if (ticketError || !ticket) {
      throw new Error('Support request not found.');
    }

    const isAdmin = await db
      .from('admin_users')
      .select('user_id')
      .eq('user_id', context.userId)
      .maybeSingle();

    if (isAdmin.error) {
      throw new Error('Unable to verify support access.');
    }

    if (!isAdmin.data && ticket.user_id !== context.userId) {
      throw new Error('You are not authorised to view this conversation.');
    }

    const { data: replies, error } = await db
      .from('support_replies')
      .select('id, ticket_id, sender_id, sender_role, message, created_at')
      .eq('ticket_id', data.ticketId)
      .order('created_at', { ascending: true });

    if (error) {
      console.error('[Support] Could not load replies:', error);
      throw new Error('Unable to load this conversation.');
    }

    return replies ?? [];
  });

// Send a reply as an administrator or the owner of the ticket.
export const sendSupportReply = createServerFn({ method: 'POST' })
  .inputValidator(supportReplySchema)
  .middleware([requireSupabaseAuth])
  .handler(async ({ context, data }) => {
    const db = context.supabase as any;

    const { data: ticket, error: ticketError } = await db
      .from('support_requests')
      .select('id, user_id')
      .eq('id', data.ticketId)
      .maybeSingle();

    if (ticketError || !ticket) {
      throw new Error('Support request not found.');
    }

    const { data: admin, error: adminError } = await db
      .from('admin_users')
      .select('user_id')
      .eq('user_id', context.userId)
      .maybeSingle();

    if (adminError) {
      throw new Error('Unable to verify support permissions.');
    }

    const senderRole = admin ? 'admin' : 'customer';

    if (!admin && ticket.user_id !== context.userId) {
      throw new Error('You are not authorised to reply to this request.');
    }

    const { data: reply, error } = await db
      .from('support_replies')
      .insert({
        ticket_id: data.ticketId,
        sender_id: context.userId,
        sender_role: senderRole,
        message: data.message,
      })
      .select('id, ticket_id, sender_id, sender_role, message, created_at')
      .single();

    if (error || !reply) {
      console.error('[Support] Could not send reply:', error);
      throw new Error('Your reply could not be sent. Please try again.');
    }

    return reply;
  });
