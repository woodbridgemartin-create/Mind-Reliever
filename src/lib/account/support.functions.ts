
import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { createClient } from '@supabase/supabase-js';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';

const SUPPORT_EMAIL = 'support@mindreliever.com';
const EMAIL_FROM = 'Mind Reliever <support@mindreliever.com>';

const EMAIL_SIGNATURE_TEXT = [
  'Mind Reliever Support',
  'Mindreliever',
  'support@mindreliever.com | mindreliever.com',
  '',
  'Mind Reliever is a trading name of Leadsopedia Limited.',
  '',
  'Registered in England and Wales. Company No. 13145058.',
  'Registered office: Suite 9, 2 Bicycle Mews, London SW4 6FE.',
].join('\n');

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
  status: z.enum(['new', 'in_progress', 'resolved', 'closed']),
});

const supportReplySchema = z.object({
  ticketId: z.string().uuid(),
  message: z.string().trim().min(1).max(5000),
});

const supportTicketIdSchema = z.object({
  ticketId: z.string().uuid(),
});

function escapeHtml(value: string) {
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

function emailSignatureHtml() {
  return `
    <table role="presentation" cellpadding="0" cellspacing="0"
      style="margin-top:32px;border-collapse:collapse;font-family:Arial,sans-serif;color:#111827;">
      <tr>
        <td style="padding-right:18px;vertical-align:top;">
          <div style="width:52px;height:52px;border-radius:50%;background:#111827;
            color:#ffffff;text-align:center;line-height:52px;font-size:18px;
            font-weight:bold;">MR</div>
        </td>
        <td style="vertical-align:top;">
          <div style="font-size:14px;font-weight:bold;">Mind Reliever Support</div>
          <div style="font-size:13px;margin-top:3px;">Mindreliever</div>
          <div style="font-size:13px;margin-top:7px;">
            <a href="mailto:support@mindreliever.com"
              style="color:#173b68;text-decoration:none;">support@mindreliever.com</a>
            &nbsp;|&nbsp;
            <a href="https://mindreliever.com"
              style="color:#173b68;text-decoration:none;">mindreliever.com</a>
          </div>
        </td>
      </tr>
    </table>
    <div style="margin-top:34px;font-size:13px;line-height:1.7;color:#173b68;">
      Mind Reliever is a trading name of <strong>Leadsopedia Limited.</strong>
      <br><br>
      Registered in England and Wales. Company No. 13145058.
      <br>
      Registered office: Suite 9, 2 Bicycle Mews, London SW4 6FE.
    </div>
  `;
}

function emailLayoutHtml(content: string) {
  return `
    <!DOCTYPE html>
    <html>
      <body style="margin:0;padding:30px 15px;background:#f5f3ea;
        font-family:Arial,sans-serif;color:#294536;">
        <div style="max-width:600px;margin:0 auto;padding:36px 32px;
          background:#ffffff;border-radius:14px;">
          <div style="font-size:22px;font-weight:bold;color:#294536;
            margin-bottom:28px;">Mind Reliever</div>
          <div style="font-size:15px;line-height:1.8;color:#425447;">
            ${content}
          </div>
          ${emailSignatureHtml()}
        </div>
      </body>
    </html>
  `;
}

// All application emails are sent through Resend.
async function sendSupportEmail(options: {
  to: string;
  subject: string;
  text: string;
  html?: string;
}): Promise<boolean> {
  const apiKey = process.env['RESEND_API_KEY'];

  if (!apiKey) {
    console.error('[Resend] RESEND_API_KEY is missing.');
    return false;
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: EMAIL_FROM,
        to: [options.to],
        reply_to: SUPPORT_EMAIL,
        subject: options.subject,
        text: `${options.text.trim()}\n\n${EMAIL_SIGNATURE_TEXT}`,
        ...(options.html
          ? { html: emailLayoutHtml(options.html) }
          : {}),
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      console.error('[Resend] Email sending failed:', result);
      return false;
    }

    console.info('[Resend] Email accepted by Resend.');
    return true;
  } catch (error) {
    console.error('[Resend] Email request failed:', error);
    return false;
  }
}

// Create a separate Supabase client for public partner submissions.
// Row Level Security restricts this client to inserting applications.
function createPartnerApplicationClient() {
  const supabaseUrl = process.env['SUPABASE_URL'];
  const supabaseKey = process.env['SUPABASE_PUBLISHABLE_KEY'];

  if (!supabaseUrl || !supabaseKey) {
    throw new Error('Supabase configuration is missing.');
  }

  const customFetch: typeof fetch = (input, init) => {
    const headers = new Headers(
      typeof Request !== 'undefined' && input instanceof Request
        ? input.headers
        : undefined,
    );

    if (init?.headers) {
      new Headers(init.headers).forEach((value, key) =>
        headers.set(key, value),
      );
    }

    if (
      (supabaseKey.startsWith('sb_publishable_') ||
        supabaseKey.startsWith('sb_secret_')) &&
      headers.get('Authorization') === `Bearer ${supabaseKey}`
    ) {
      headers.delete('Authorization');
    }

    headers.set('apikey', supabaseKey);

    return fetch(input, { ...init, headers });
  };

  return createClient(supabaseUrl, supabaseKey, {
    global: { fetch: customFetch },
    auth: {
      storage: undefined,
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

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
    .select('id, user_id, email, subject')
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
    throw new Error(
      'You are not authorised to access this conversation.',
    );
  }

  return {
    db,
    ticket,
    isAdmin: Boolean(admin),
  };
}

// Send a welcome email once, after the customer's first successful sign-in.
export const sendWelcomeEmail = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const email =
      typeof context.claims.email === 'string'
        ? context.claims.email.trim().toLowerCase()
        : '';

    if (!email) {
      return { sent: false, reason: 'missing_email' };
    }

    const db = context.supabase as any;

    const { data: profile, error: profileError } = await db
      .from('profiles')
      .select('display_name, welcome_email_sent_at')
      .eq('id', context.userId)
      .maybeSingle();

    if (profileError || !profile) {
      console.error(
        '[Welcome Email] Could not load profile:',
        profileError,
      );
      return { sent: false, reason: 'profile_unavailable' };
    }

    if (profile.welcome_email_sent_at) {
      return { sent: false, reason: 'already_sent' };
    }

    const sentAt = new Date().toISOString();

    const { data: claimed, error: claimError } = await db
      .from('profiles')
      .update({ welcome_email_sent_at: sentAt })
      .eq('id', context.userId)
      .is('welcome_email_sent_at', null)
      .select('id')
      .maybeSingle();

    if (claimError || !claimed) {
      if (claimError) {
        console.error(
          '[Welcome Email] Could not claim email:',
          claimError,
        );
      }

      return { sent: false, reason: 'already_claimed' };
    }

    const displayName =
      typeof profile.display_name === 'string'
        ? profile.display_name.trim()
        : '';

    const greeting = displayName
      ? `Hello ${escapeHtml(displayName)},`
      : 'Hello,';

    const sent = await sendSupportEmail({
      to: email,
      subject: 'Welcome to Mind Reliever',
      text: [
        displayName ? `Hello ${displayName},` : 'Hello,',
        '',
        'Welcome to Mind Reliever. We are pleased to have you with us.',
        '',
        'Your personal space is ready. You can sign in whenever you are ready to explore your programme and wellbeing tools.',
        '',
        'There is no rush. Take things one step at a time.',
        '',
        'Visit https://mindreliever.com to access your account.',
      ].join('\n'),
      html: `
        <p>${greeting}</p>
        <p>Welcome to Mind Reliever. We're pleased to have you with us.</p>
        <p>Your personal space is ready. You can sign in whenever you're ready to explore your programme and wellbeing tools.</p>
        <p>There is no rush. Take things one step at a time.</p>
        <p style="margin-top:26px;">
          <a href="https://mindreliever.com"
            style="display:inline-block;padding:13px 22px;background:#315840;
            color:#ffffff;text-decoration:none;border-radius:8px;font-weight:bold;">
            Visit Mind Reliever
          </a>
        </p>
      `,
    });

    if (!sent) {
      const { error: resetError } = await db
        .from('profiles')
        .update({ welcome_email_sent_at: null })
        .eq('id', context.userId)
        .eq('welcome_email_sent_at', sentAt);

      if (resetError) {
        console.error(
          '[Welcome Email] Could not reset send status:',
          resetError,
        );
      }

      return { sent: false, reason: 'email_failed' };
    }

    return { sent: true };
  });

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

    await sendSupportEmail({
      to: SUPPORT_EMAIL,
      subject: `New support request: ${data.subject}`,
      text: [
        'A new support request has been submitted.',
        '',
        `Reference: ${ticket.id}`,
        `Customer: ${email}`,
        `Topic: ${data.topic}`,
        `Subject: ${data.subject}`,
        '',
        'Message:',
        data.message,
        '',
        'Please sign in to the Mind Reliever support dashboard to respond.',
      ].join('\n'),
      html: `
        <h2 style="color:#294536;">New support request</h2>
        <p><strong>Reference:</strong> ${escapeHtml(ticket.id)}</p>
        <p><strong>Customer:</strong> ${escapeHtml(email)}</p>
        <p><strong>Topic:</strong> ${escapeHtml(data.topic)}</p>
        <p><strong>Subject:</strong> ${escapeHtml(data.subject)}</p>
        <p><strong>Message:</strong></p>
        <div style="padding:16px;background:#f5f3ea;border-radius:8px;white-space:pre-wrap;">${escapeHtml(data.message)}</div>
        <p>Please sign in to the Mind Reliever support dashboard to respond.</p>
      `,
    });

    await sendSupportEmail({
      to: email,
      subject: 'We have received your support request',
      text: [
        'Hello,',
        '',
        'Thank you for contacting Mind Reliever.',
        'We have received your support request and our team will review it.',
        '',
        `Your reference number is: ${ticket.id}`,
        '',
        `Subject: ${data.subject}`,
        '',
        'You can follow the conversation through the Support area in your account.',
      ].join('\n'),
      html: `
        <p>Hello,</p>
        <p>Thank you for contacting Mind Reliever. We have received your support request and our team will review it.</p>
        <p><strong>Your reference number:</strong> ${escapeHtml(ticket.id)}</p>
        <p><strong>Subject:</strong> ${escapeHtml(data.subject)}</p>
        <p>You can follow the conversation through the Support area in your account.</p>
      `,
    });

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

    // Notify the customer when an administrator replies.
    if (isAdmin && ticket.email) {
      await sendSupportEmail({
        to: ticket.email,
        subject: `New reply to your support request: ${ticket.subject}`,
        text: [
          'Hello,',
          '',
          'There is a new reply to your Mind Reliever support request.',
          '',
          `Subject: ${ticket.subject}`,
          '',
          'Reply:',
          data.message,
          '',
          'Please sign in to your Mind Reliever account to view the conversation.',
        ].join('\n'),
        html: `
          <p>Hello,</p>
          <p>There is a new reply to your Mind Reliever support request.</p>
          <p><strong>Subject:</strong> ${escapeHtml(ticket.subject ?? '')}</p>
          <div style="padding:16px;background:#f5f3ea;border-radius:8px;white-space:pre-wrap;">${escapeHtml(data.message)}</div>
          <p>Please sign in to your Mind Reliever account to view the conversation.</p>
          <p><a href="https://mindreliever.com"
            style="color:#315840;font-weight:bold;">Open Mind Reliever</a></p>
        `,
      });
    }

    // Notify the support inbox when a customer replies.
    if (!isAdmin) {
      const customerEmail =
        typeof context.claims.email === 'string'
          ? context.claims.email.trim().toLowerCase()
          : 'Not available';

      await sendSupportEmail({
        to: SUPPORT_EMAIL,
        subject: `Customer reply: ${ticket.subject}`,
        text: [
          'A customer has replied to a support request.',
          '',
          `Reference: ${ticket.id}`,
          `Customer: ${customerEmail}`,
          `Subject: ${ticket.subject}`,
          '',
          'Reply:',
          data.message,
          '',
          'Please sign in to the Mind Reliever support dashboard to respond.',
        ].join('\n'),
        html: `
          <h2 style="color:#294536;">Customer support reply</h2>
          <p><strong>Reference:</strong> ${escapeHtml(ticket.id)}</p>
          <p><strong>Customer:</strong> ${escapeHtml(customerEmail)}</p>
          <p><strong>Subject:</strong> ${escapeHtml(ticket.subject ?? '')}</p>
          <p><strong>Reply:</strong></p>
          <div style="padding:16px;background:#f5f3ea;border-radius:8px;white-space:pre-wrap;">${escapeHtml(data.message)}</div>
          <p>Please sign in to the Mind Reliever support dashboard to respond.</p>
        `,
      });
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
      console.error('[Support] Could not load ticket list:', ticketError);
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
      console.error('[Support] Could not load read status:', readsError);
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
      console.error('[Support] Could not load unread replies:', repliesError);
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

// Public creator partner application.
// No sign-in is required.
const partnerApplicationSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  platforms: z.string().trim().min(2).max(300),
  profiles: z.string().trim().max(1000).optional().default(''),
  location: z.string().trim().max(150).optional().default(''),
  partnershipType: z.enum([
    'content_only',
    'app_creator',
    'both',
  ]),
  wantsAppAccess: z.boolean().default(false),
  audienceSize: z.string().trim().max(100).optional().default(''),
  message: z.string().trim().min(10).max(3000),
  website: z.string().max(200).optional().default(''),
});

const partnershipTypeLabels: Record<string, string> = {
  content_only: 'Promotional content creator',
  app_creator: 'App experience creator',
  both: 'Both promotional content and app experience creator',
};

export const submitPartnerApplication = createServerFn({
  method: 'POST',
})
  .inputValidator(partnerApplicationSchema)
  .handler(async ({ data }) => {
    // Honeypot field: silently ignore automated spam submissions.
    if (data.website.trim()) {
      return {
        success: true,
        acknowledgementSent: false,
      };
    }

    const email = data.email.trim().toLowerCase();
    const profiles = data.profiles || 'Not provided';
    const location = data.location || 'Not provided';
    const audienceSize = data.audienceSize || 'Not provided';
    const partnershipType =
      partnershipTypeLabels[data.partnershipType];

    // Complimentary access is only relevant to creators using the app.
    const wantsAppAccess =
      data.partnershipType !== 'content_only' &&
      data.wantsAppAccess;

    // Save the application before sending emails.
    // Generate the ID locally so we do not need public SELECT permission.
    const db = createPartnerApplicationClient();
    const applicationId = crypto.randomUUID();

    const { error: databaseError } = await db
      .from('partner_applications')
      .insert({
        id: applicationId,
        name: data.name,
        email,
        platforms: data.platforms,
        profiles: data.profiles || null,
        location: data.location || null,
        partnership_type: data.partnershipType,
        wants_app_access: wantsAppAccess,
        audience_size: audienceSize,
        message: data.message,
        status: 'pending',
      });

    if (databaseError) {
      console.error(
        '[Partner Application] Database submission failed:',
        databaseError,
      );

      throw new Error(
        'Your application could not be saved just now. Please try again later.',
      );
    }

    // Use the locally generated ID and known status.
    // No database SELECT is needed.
    const application = {
      id: applicationId,
      status: 'pending',
    };

    const applicationText = [
      'A new Mind Reliever Creator Partner application has been received.',
      '',
      `Application reference: ${application.id}`,
      `Name: ${data.name}`,
      `Email: ${email}`,
      `Social platforms: ${data.platforms}`,
      `Profile links: ${profiles}`,
      `Partnership type: ${partnershipType}`,
      `Complimentary app access requested: ${wantsAppAccess ? 'Yes' : 'No'}`,
      `Location / main audience: ${location}`,
      `Approximate audience size: ${audienceSize}`,
      `Status: ${application.status}`,
      '',
      'Why they want to partner with Mind Reliever:',
      data.message,
      '',
      'Please review this application in the partner applications database.',
    ].join('\n');

    const applicationHtml = `
      <h2 style="color:#294536;">New Creator Partner Application</h2>
      <p><strong>Application reference:</strong> ${escapeHtml(application.id)}</p>
      <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Social platforms:</strong> ${escapeHtml(data.platforms)}</p>
      <p><strong>Profile links:</strong></p>
      <div style="white-space:pre-wrap;">${escapeHtml(profiles)}</div>
      <p><strong>Partnership type:</strong> ${escapeHtml(partnershipType)}</p>
      <p><strong>Complimentary app access requested:</strong> ${wantsAppAccess ? 'Yes' : 'No'}</p>
      <p><strong>Location / main audience:</strong> ${escapeHtml(location)}</p>
      <p><strong>Approximate audience size:</strong> ${escapeHtml(audienceSize)}</p>
      <p><strong>Status:</strong> Pending</p>
      <p><strong>Why they want to partner with Mind Reliever:</strong></p>
      <div style="padding:16px;background:#f5f3ea;border-radius:8px;white-space:pre-wrap;">${escapeHtml(data.message)}</div>
    `;

    // Notify Mind Reliever Support.
    const applicationSent = await sendSupportEmail({
      to: SUPPORT_EMAIL,
      subject: `Creator Partner Application: ${data.name}`,
      text: applicationText,
      html: applicationHtml,
    });

    // Send an acknowledgement to the applicant.
    const acknowledgementSent = await sendSupportEmail({
      to: email,
      subject: 'We have received your Mind Reliever partner application',
      text: [
        `Hello ${data.name},`,
        '',
        'Thank you for your interest in becoming a Mind Reliever Creator Partner.',
        '',
        'We have successfully received your application.',
        `Your application reference is: ${application.id}`,
        '',
        'Our team will review your details and contact you if we would like to discuss the partnership further.',
        '',
        'Please note that submitting an application does not guarantee acceptance, commission or complimentary app access.',
        '',
        'Thank you for your interest in Mind Reliever.',
      ].join('\n'),
      html: `
        <p>Hello ${escapeHtml(data.name)},</p>
        <p>Thank you for your interest in becoming a Mind Reliever Creator Partner.</p>
        <p>We have successfully received your application.</p>
        <p><strong>Your application reference:</strong> ${escapeHtml(application.id)}</p>
        <p>Our team will review your details and contact you if we would like to discuss the partnership further.</p>
        <p>Submitting an application does not guarantee acceptance, commission or complimentary app access.</p>
        <p>Thank you for your interest in Mind Reliever.</p>
      `,
    });

    return {
      success: true,
      applicationId: application.id,
      status: application.status,
      notificationSent: applicationSent,
      acknowledgementSent,
    };
  });

const approvePartnerApplicationSchema = z.object({
  applicationId: z.string().uuid(),
});

export const approvePartnerApplication = createServerFn({ method: 'POST' })
  .inputValidator(approvePartnerApplicationSchema)
  .middleware([requireSupabaseAuth])
  .handler(async ({ context, data }) => {
    const db = await requireSupportAdmin(context);

    // Find the application
    const { data: application, error: applicationError } = await db
      .from('partner_applications')
      .select('id, name, email, status')
      .eq('id', data.applicationId)
      .maybeSingle();

    if (applicationError || !application) {
      console.error(
        '[Partner Admin] Could not load application:',
        applicationError,
      );

      throw new Error('Unable to find this partner application.');
    }

    // Prevent duplicate approval emails
    if (application.status === 'approved') {
      return {
        approved: true,
        emailSent: false,
        alreadyApproved: true,
      };
    }

    // Update the application status
    const { error: updateError } = await db
      .from('partner_applications')
      .update({ status: 'approved' })
      .eq('id', data.applicationId);

    if (updateError) {
      console.error(
        '[Partner Admin] Approval update failed:',
        updateError,
      );

      throw new Error('Unable to approve this application.');
    }

    const name =
      typeof application.name === 'string'
        ? application.name
        : 'there';

    // Send the acceptance email
    const emailSent = await sendSupportEmail({
      to: application.email,
      subject:
        'Your Mind Reliever Creator Partner application has been approved',

      text: [
        `Hello ${name},`,
        '',
        'Good news — your application to become a Mind Reliever Creator Partner has been approved.',
        '',
        'To get started, visit https://mindreliever.com and create your account using the same email address you used for your application.',
        '',
        'If you requested complimentary app access, we will activate it after your account has been created.',
        '',
        'We will be in touch with the next steps for your partnership.',
        '',
        'Thank you,',
        'Mind Reliever Support',
      ].join('\n'),

      html: `
        <p>Hello ${escapeHtml(name)},</p>

        <p>
          Good news — your application to become a
          Mind Reliever Creator Partner has been approved.
        </p>

        <p>
          To get started, visit
          <a
            href="https://mindreliever.com"
            style="color:#315840;font-weight:bold;"
          >
            mindreliever.com
          </a>
          and create your account using the same email address
          you used for your application.
        </p>

        <p>
          If you requested complimentary app access,
          we will activate it after your account has been created.
        </p>

        <p>
          We will be in touch with the next steps for your partnership.
        </p>

        <p>
          Thank you,<br />
          Mind Reliever Support
        </p>
      `,
    });

    return {
      approved: true,
      emailSent,
    };
  });

// Administrator: resend the approval email to an already-approved creator.
export const resendPartnerApprovalEmail = createServerFn({
  method: 'POST',
})
  .inputValidator(approvePartnerApplicationSchema)
  .middleware([requireSupabaseAuth])
  .handler(async ({ context, data }) => {
    const db = await requireSupportAdmin(context);

    const { data: application, error } = await db
      .from('partner_applications')
      .select('id, name, email, status')
      .eq('id', data.applicationId)
      .maybeSingle();

    if (error || !application) {
      throw new Error('Unable to find this partner application.');
    }

    if (application.status !== 'approved') {
      throw new Error(
        'This application must be approved before sending an acceptance email.',
      );
    }

    const name =
      typeof application.name === 'string'
        ? application.name
        : 'there';

    const emailSent = await sendSupportEmail({
      to: application.email,
      subject:
        'Your Mind Reliever Creator Partner application has been approved',
      text: [
        `Hello ${name},`,
        '',
        'Good news — your application to become a Mind Reliever Creator Partner has been approved.',
        '',
        'To get started, visit https://mindreliever.com and create your account using the same email address you used for your application.',
        '',
        'If you requested complimentary app access, we will activate it after your account has been created.',
        '',
        'We will be in touch with the next steps for your partnership.',
        '',
        'Thank you,',
        'Mind Reliever Support',
      ].join('\n'),
      html: `
        <p>Hello ${escapeHtml(name)},</p>
        <p>Good news — your application to become a Mind Reliever Creator Partner has been approved.</p>
        <p>
          To get started, visit
          <a href="https://mindreliever.com"
            style="color:#315840;font-weight:bold;">
            mindreliever.com
          </a>
          and create your account using the same email address you used for your application.
        </p>
        <p>If you requested complimentary app access, we will activate it after your account has been created.</p>
        <p>We will be in touch with the next steps for your partnership.</p>
        <p>Thank you,<br />Mind Reliever Support</p>
      `,
    });

    if (!emailSent) {
      throw new Error(
        'Resend could not accept the approval email. Please check the Resend logs.',
      );
    }

    return { emailSent: true };
  });

