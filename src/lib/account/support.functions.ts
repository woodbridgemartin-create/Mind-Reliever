
import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';

const supportRequestSchema = z.object({
  topic: z.enum([
    'account',
    'programme',
    'membership',
    'technical',
    'other',
  ]),
  subject: z.string().trim().min(3).max(150),
  message: z.string().trim().min(10).max(5000),
});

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
