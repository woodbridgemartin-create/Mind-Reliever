CREATE TABLE public.membership_trials (
 user_id uuid PRIMARY KEY REFERENCES public.profiles(id),
 email_hash text NOT NULL UNIQUE,
 activated_at timestamptz NOT NULL DEFAULT now(),
 expires_at timestamptz NOT NULL DEFAULT (now() + interval '72 hours')
);
GRANT SELECT ON public.membership_trials TO authenticated;
GRANT ALL ON public.membership_trials TO service_role;
ALTER TABLE public.membership_trials ENABLE ROW LEVEL SECURITY;
CREATE POLICY trials_read_own ON public.membership_trials FOR SELECT TO authenticated USING (user_id = (select auth.uid()));
CREATE TABLE public.memberships (
 user_id uuid PRIMARY KEY REFERENCES public.profiles(id),
 provider text NOT NULL,
 provider_subscription_id text NOT NULL UNIQUE,
 plan text NOT NULL,
 status text NOT NULL,
 access_until timestamptz,
 cancel_at_period_end boolean NOT NULL DEFAULT false,
 updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.memberships TO authenticated;
GRANT ALL ON public.memberships TO service_role;
ALTER TABLE public.memberships ENABLE ROW LEVEL SECURITY;
CREATE POLICY memberships_read_own ON public.memberships FOR SELECT TO authenticated USING (user_id = (select auth.uid()));
CREATE TABLE public.trial_activation_requests (
 user_id uuid PRIMARY KEY REFERENCES public.profiles(id),
 last_requested_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.trial_activation_requests TO service_role;
ALTER TABLE public.trial_activation_requests ENABLE ROW LEVEL SECURITY;
CREATE FUNCTION public.activate_membership_trial()
RETURNS SETOF public.membership_trials LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE owner_id uuid := auth.uid(); email_value text; email_key text; existing public.membership_trials; recent_request timestamptz;
BEGIN
 IF owner_id IS NULL THEN RAISE EXCEPTION 'Sign in to activate your trial.'; END IF;
 SELECT lower(trim(email)) INTO email_value FROM auth.users WHERE id=owner_id AND email_confirmed_at IS NOT NULL;
 IF email_value IS NULL OR email_value='' THEN RAISE EXCEPTION 'Confirm your email before activating a trial.'; END IF;
 PERFORM pg_advisory_xact_lock(hashtextextended(owner_id::text,0));
 SELECT * INTO existing FROM public.membership_trials WHERE user_id=owner_id;
 IF FOUND THEN RETURN NEXT existing; RETURN; END IF;
 SELECT last_requested_at INTO recent_request FROM public.trial_activation_requests WHERE user_id=owner_id;
 IF recent_request > now()-interval '1 minute' THEN RAISE EXCEPTION 'Please wait a minute before trying again.'; END IF;
 INSERT INTO public.trial_activation_requests(user_id) VALUES(owner_id) ON CONFLICT(user_id) DO UPDATE SET last_requested_at=now();
 email_key := encode(sha256(convert_to(email_value,'UTF8')),'hex');
 IF EXISTS(SELECT 1 FROM public.membership_trials WHERE email_hash=email_key) THEN RAISE EXCEPTION 'A trial has already been used for this verified email.'; END IF;
 IF EXISTS(SELECT 1 FROM public.memberships WHERE user_id=owner_id AND status IN ('active','trialing') AND access_until>now()) THEN RAISE EXCEPTION 'Your membership already provides access.'; END IF;
 INSERT INTO public.membership_trials(user_id,email_hash) VALUES(owner_id,email_key) RETURNING * INTO existing;
 RETURN NEXT existing;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.activate_membership_trial() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.activate_membership_trial() TO authenticated;
CREATE FUNCTION public.has_membership_access()
RETURNS boolean LANGUAGE sql STABLE SECURITY INVOKER SET search_path=public AS $$
 SELECT EXISTS(SELECT 1 FROM public.membership_trials WHERE user_id=(select auth.uid()) AND expires_at>now()) OR EXISTS(SELECT 1 FROM public.memberships WHERE user_id=(select auth.uid()) AND status IN ('active','trialing') AND access_until>now());
$$;
REVOKE EXECUTE ON FUNCTION public.has_membership_access() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_membership_access() TO authenticated, service_role;