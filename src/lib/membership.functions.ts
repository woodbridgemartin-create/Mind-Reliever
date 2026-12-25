
import { createServerFn } from '@tanstack/react-start';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';

const sendTrialConfirmationEmail = async (
  email: string,
  name: string,
  expiresAt: string | null,
): Promise<boolean> => {
  const apiKey = process.env['RESEND_API_KEY'];

  if (!apiKey) {
    console.error('Trial confirmation email not sent: RESEND_API_KEY is missing.');
    return false;
  }

  const expiryText = expiresAt
    ? new Date(expiresAt).toLocaleString('en-GB', {
        dateStyle: 'long',
        timeStyle: 'short',
        timeZone: 'Europe/London',
      })
    : 'three days after activation';

  const safeName = name.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };
    return entities[character];
  });

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Mind Reliever <support@mindreliever.com>',
        to: [email],
        reply_to: 'support@mindreliever.com',
        subject: 'Your Mind Reliever 3-day free trial has started',
        text: [
          `Hello ${name},`,
          '',
          'Your Mind Reliever 3-day free trial is now active.',
          '',
          `Your trial is due to end: ${expiryText}.`,
          '',
          'You can now enjoy your available Mind Reliever programme and audio content.',
          '',
          'There is no rush. Take things at your own pace.',
          '',
          'Mind Reliever Support',
          'support@mindreliever.com',
          'https://mindreliever.com/contact',
        ].join('\n'),
        html: `
          <div style="font-family: Arial, sans-serif; color: #294B32; line-height: 1.6; max-width: 600px; margin: 0 auto;">
            <h2>Your free trial has started</h2>
            <p>Hello ${safeName},</p>
            <p>Your Mind Reliever <strong>3-day free trial</strong> is now active.</p>
            <p>Your trial is due to end: <strong>${expiryText}</strong>.</p>
            <p>You can now enjoy your available Mind Reliever programme and audio content.</p>
            <p>There is no rush. Take things at your own pace.</p>
            <hr style="border: 0; border-top: 1px solid #e5e5e5; margin: 24px 0;" />
            <p><strong>Mind Reliever Support</strong><br />
            <a href="mailto:support@mindreliever.com">support@mindreliever.com</a><br />
            <a href="https://mindreliever.com/contact">Contact us</a></p>
          </div>
        `,
      }),
    });

    if (!response.ok) {
      console.error(
        'Trial confirmation email failed:',
        response.status,
        await response.text(),
      );
      return false;
    }

    console.info('Trial confirmation email accepted by Resend.');
    return true;
  } catch (error) {
    console.error('Trial confirmation email error:', error);
    return false;
  }
};

export const readMembership = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const [trial, membership, access] = await Promise.all([
      context.supabase
        .from('membership_trials')
        .select('activated_at, expires_at')
        .eq('user_id', context.userId)
        .maybeSingle(),
      context.supabase
        .from('memberships')
        .select('plan, status, access_until, cancel_at_period_end')
        .eq('user_id', context.userId)
        .maybeSingle(),
      context.supabase.rpc('has_membership_access'),
    ]);

    if (trial.error || membership.error || access.error) {
      throw new Error('Membership could not be checked. Please retry.');
    }

    return {
      trial: trial.data,
      membership: membership.data,
      access: access.data === true,
      serverNow: new Date().toISOString(),
    };
  });

export const activateTrial = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: identity, error: identityError } =
      await context.supabase.auth.getUser();

    if (identityError || !identity.user?.email_confirmed_at) {
      throw new Error('Confirm your account email before starting the trial.');
    }

    const { error } = await context.supabase.rpc('activate_membership_trial');

    if (error) {
      throw new Error(
        error.message.includes('verified email')
          ? 'A trial has already been used for this verified email.'
          : 'Your trial could not be activated. Please retry.',
      );
    }

    const { data: trial } = await context.supabase
      .from('membership_trials')
      .select('expires_at')
      .eq('user_id', context.userId)
      .maybeSingle();

    const email = identity.user.email;

    let emailSent = false;

    if (email) {
      const metadata = identity.user.user_metadata ?? {};
      const name =
        metadata['display_name'] ??
        metadata['full_name'] ??
        'there';

      emailSent = await sendTrialConfirmationEmail(
        email,
        String(name),
        trial?.expires_at ?? null,
      );
    }

    return { activated: true, emailSent };
  });
