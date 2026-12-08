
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
