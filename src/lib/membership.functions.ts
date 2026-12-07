import { createServerFn } from '@tanstack/react-start';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';

export const readMembership = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
  const [trial, membership, access] = await Promise.all([
    context.supabase.from('membership_trials').select('activated_at, expires_at').eq('user_id', context.userId).maybeSingle(),
    context.supabase.from('memberships').select('plan, status, access_until, cancel_at_period_end').eq('user_id', context.userId).maybeSingle(),
    context.supabase.rpc('has_membership_access'),
  ]);
  if (trial.error || membership.error || access.error) throw new Error('Membership could not be checked. Please retry.');
  return { trial: trial.data, membership: membership.data, access: access.data === true, serverNow: new Date().toISOString() };
});

export const activateTrial = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
  const { data: identity, error: identityError } = await context.supabase.auth.getUser();
  if (identityError || !identity.user?.email_confirmed_at) throw new Error('Confirm your account email before starting the trial.');
  const { error } = await context.supabase.rpc('activate_membership_trial');
  if (error) throw new Error(error.message.includes('verified email') ? 'A trial has already been used for this verified email.' : 'Your trial could not be activated. Please retry.');
  return { activated: true };
});