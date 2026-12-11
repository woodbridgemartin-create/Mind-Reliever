
import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';

const SUPPORT_EMAIL = 'support@mindreliever.com';
const EMAIL_FROM = 'Mind Reliever <support@mindreliever.com>';

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };

    return entities[character];
  });
}

async function sendSupportEmail(options: {
  to: string;
  subject: string;
  html: string;
  text: string;
  idempotencyKey: string;
}) {
  const apiKey = process.env['RESEND_API_KEY'];

  if (!apiKey) {
    console.error('[Support Email] RESEND_API_KEY is not configured.');
    return;
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': options.idempotencyKey,
      },
      body: JSON.stringify({
        from: EMAIL_FROM,
        to: [options.to],
        reply_to: SUPPORT_EMAIL,
        subject: options.subject,
        html: options.html,
        text: options.text,
      }),
    });

    if (!response.ok) {
      const errorDetails = await response.text();

      console.error(
        '[Support Email] Resend rejected an email:',
        response.status,
        errorDetails,
      );

      return;
    }

    const result = await response.json();

    console.info('[Support Email] Email accepted by Resend:', result);
  } catch (error) {
    console.error('[Support Email] Email delivery request failed:', error);
  }
}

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

const supportTicketIdSchema = z.object({
  ticketId: z.string().uuid(),
});

// Verify administrator access on the server.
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

// Check that the signed-in user is either the ticket owner or an admin.
async function getAuthorisedSupportTicket(
  context: {
    userId: string;
    supabase: unknown;
  },
  ticketId: string,
) {
  const db = context.supabase as any;

  const { data: ticket, error: ticketError } = await db
    .from('support_requests')
    .select('id, user_id')
    .eq('id', ticketId)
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

  if (!admin && ticket.user_id !== context.userId) {
    throw new Error('You are not authorised to access this conversation.');
  }

  return {
    db,
    ticket,
    isAdmin: Boolean(admin),
  };
}

// Customer: submit a support request.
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

    const ticketReference = ticket.id;
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(data.subject);
    const safeMessage = escapeHtml(data.message).replace(/\n/g, '<br />');
    const safeTopic = escapeHtml(data.topic);

    const customerHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #263329; line-height: 1.6;">
        <h1 style="color: #345d4b;">We've received your message</h1>
        <p>Hello,</p>
        <p>Thank you for contacting Mind Reliever. Your support request has been received successfully.</p>
        <p><strong>Your ticket reference:</strong><br />${ticketReference}</p>
        <p><strong>Subject:</strong> ${safeSubject}</p>
        <p>Our team will review your message and respond through your Mind Reliever support conversation.</p>
        <p>You can reply to this email if you need to contact us further.</p>
        <p>Kind regards,<br /><strong>Mind Reliever Support</strong></p>
        <hr style="border: 0; border-top: 1px solid #e5e7eb; margin: 24px 0;" />
        <p style="font-size: 12px; color: #777;">Mind Reliever is a trading name of Leadsopedia Limited.</p>
      </div>
    `;

    const adminHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #263329; line-height: 1.6;">
        <h1 style="color: #345d4b;">New support ticket received</h1>
        <p>A customer has submitted a new support request through Mind Reliever.</p>
        <p><strong>Ticket reference:</strong><br />${ticketReference}</p>
        <p><strong>Customer email:</strong> ${safeEmail}</p>
        <p><strong>Topic:</strong> ${safeTopic}</p>
        <p><strong>Subject:</strong> ${safeSubject}</p>
        <p><strong>Message:</strong></p>
        <div style="background: #f5f3ea; padding: 16px; border-radius: 8px;">
          ${safeMessage}
        </div>
        <p>Sign in to the Mind Reliever support dashboard to manage this ticket and reply to the customer.</p>
      </div>
    `;

    const customerText = [
      'Hello,',
      '',
      'Thank you for contacting Mind Reliever.',
      'Your support request has been received successfully.',
      '',
      `Ticket reference: ${ticketReference}`,
      `Subject: ${data.subject}`,
      '',
      'Our team will review your message and respond through your Mind Reliever support conversation.',
      '',
      'Kind regards,',
      'Mind Reliever Support',
    ].join('\n');

    const adminText = [
      'New Mind Reliever support ticket',
      '',
      `Ticket reference: ${ticketReference}`,
      `Customer email: ${email}`,
      `Topic: ${data.topic}`,
      `Subject: ${data.subject}`,
      '',
      'Message:',
      data.message,
      '',
      'Sign in to the Mind Reliever support dashboard to manage this ticket.',
    ].join('\n');

    // Send both emails independently. Email failures must not undo
    // a support ticket that has already been saved successfully.
    await Promise.all([
      sendSupportEmail({
        to: SUPPORT_EMAIL,
        subject: `New support ticket: ${data.subject}`,
        html: adminHtml,
        text: adminText,
        idempotencyKey: `support-admin-${ticketReference}`,
      }),
      sendSupportEmail({
        to: email,
        subject: 'We've received your Mind Reliever support request',
        html: customerHtml,
        text: customerText,
        idempotencyKey: `support-customer-${ticketReference}`,
      }),
    ]);

    return {
      reference: ticket.id,
      createdAt: ticket.created_at,
      status: ticket.status,
    };
  });

// Administrator: retrieve all support tickets.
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

// Administrator: update a ticket's status.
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
  .inputValidator(supportTicketIdSchema)
  .middleware([requireSupabaseAuth])
  .handler(async ({ context, data }) => {
    const { db } = await getAuthorisedSupportTicket(
      context,
      data.ticketId,
    );

    const { data: replies, error } = await db
      .from('support_replies')
      .select(
        'id, ticket_id, sender_id, sender_role, message, created_at',
      )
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
    const { db, ticket, isAdmin } =
      await getAuthorisedSupportTicket(context, data.ticketId);

    const senderRole = isAdmin ? 'admin' : 'customer';

    const { data: reply, error } = await db
      .from('support_replies')
      .insert({
        ticket_id: data.ticketId,
        sender_id: context.userId,
        sender_role: senderRole,
        message: data.message,
      })
      .select(
        'id, ticket_id, sender_id, sender_role, message, created_at',
      )
      .single();

    if (error || !reply) {
      console.error('[Support] Could not send reply:', error);
      throw new Error('Your reply could not be sent. Please try again.');
    }

    return reply;
  });

// Mark the other participant's messages as read by this user.
export const markSupportRepliesRead = createServerFn({
  method: 'POST',
})
  .inputValidator(supportTicketIdSchema)
  .middleware([requireSupabaseAuth])
  .handler(async ({ context, data }) => {
    const { db, isAdmin } = await getAuthorisedSupportTicket(
      context,
      data.ticketId,
    );

    const { data: existingRead, error: readError } = await db
      .from('support_conversation_reads')
      .select('ticket_id')
      .eq('ticket_id', data.ticketId)
      .eq('user_id', context.userId)
      .maybeSingle();

    if (readError) {
      console.error('[Support] Could not check read status:', readError);
      throw new Error('Unable to update conversation read status.');
    }

    const readAt = new Date().toISOString();

    if (existingRead) {
      const { error } = await db
        .from('support_conversation_reads')
        .update({ last_read_at: readAt })
        .eq('ticket_id', data.ticketId)
        .eq('user_id', context.userId);

      if (error) {
        console.error('[Support] Could not update read status:', error);
        throw new Error('Unable to update conversation read status.');
      }
    } else {
      const { error } = await db
        .from('support_conversation_reads')
        .insert({
          ticket_id: data.ticketId,
          user_id: context.userId,
          last_read_at: readAt,
        });

      if (error) {
        console.error('[Support] Could not create read status:', error);
        throw new Error('Unable to update conversation read status.');
      }
    }

    return {
      ticketId: data.ticketId,
      lastReadAt: readAt,
      readerRole: isAdmin ? 'admin' : 'customer',
    };
  });

// Return unread message counts for the signed-in participant.
// Admins receive customer-reply counts; customers receive admin-reply counts.
export const getSupportUnreadCounts = createServerFn({
  method: 'POST',
})
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const db = context.supabase as any;

    const { data: admin, error: adminError } = await db
      .from('admin_users')
      .select('user_id')
      .eq('user_id', context.userId)
      .maybeSingle();

    if (adminError) {
      throw new Error('Unable to verify support permissions.');
    }

    let ticketQuery = db
      .from('support_requests')
      .select('id');

    if (!admin) {
      ticketQuery = ticketQuery.eq('user_id', context.userId);
    }

    const { data: tickets, error: ticketError } = await ticketQuery;

    if (ticketError) {
      console.error('[Support Admin] Could not load ticket list:', ticketError);
      throw new Error('Unable to load unread support messages.');
    }

    const ticketIds = (tickets ?? []).map(
      (ticket: { id: string }) => ticket.id,
    );

    if (ticketIds.length === 0) {
      return {};
    }

    const { data: reads, error: readsError } = await db
      .from('support_conversation_reads')
      .select('ticket_id, last_read_at')
      .eq('user_id', context.userId)
      .in('ticket_id', ticketIds);

    if (readsError) {
      console.error('[Support Admin] Could not load read status:', readsError);
      throw new Error('Unable to load unread support messages.');
    }

    const readAtByTicket = new Map(
      (reads ?? []).map(
        (read: { ticket_id: string; last_read_at: string }) => [
          read.ticket_id,
          read.last_read_at,
        ],
      ),
    );

    const senderRole = admin ? 'customer' : 'admin';

    const { data: replies, error: repliesError } = await db
      .from('support_replies')
      .select('ticket_id, created_at')
      .in('ticket_id', ticketIds)
      .eq('sender_role', senderRole);

    if (repliesError) {
      console.error('[Support Admin] Could not load unread replies:', repliesError);
      throw new Error('Unable to load unread support messages.');
    }

    const unreadCounts: Record<string, number> = {};

    for (const reply of replies ?? []) {
      const lastReadAt = readAtByTicket.get(reply.ticket_id);

      if (
        !lastReadAt ||
        new Date(reply.created_at).getTime() >
          new Date(lastReadAt).getTime()
      ) {
        unreadCounts[reply.ticket_id] =
          (unreadCounts[reply.ticket_id] ?? 0) + 1;
      }
    }

    return unreadCounts;
  });
