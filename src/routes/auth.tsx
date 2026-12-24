
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Leaf,
  LockKeyhole,
  LogIn,
  Mail,
  ShieldCheck,
  UserPlus,
} from 'lucide-react';
import { Button } from '@/components/ui';
import { supabase } from '@/integrations/supabase/client';
import { useAccount } from '@/state/account';
import { sendWelcomeEmail } from '@/lib/account/support.functions';

const REFERRAL_STORAGE_KEY = 'mindreliever_referral_code';
const REFERRAL_SESSION_PREFIX = 'mindreliever_referral_click_';

const GOOGLE_CLIENT_ID =
  '552182990409-pb6hf7duh4lju1greh42uqaa7e1j18hu.apps.googleusercontent.com';

type GoogleCredentialResponse = {
  credential?: string;
};

type GoogleIdentity = {
  initialize: (options: {
    client_id: string;
    nonce: string;
    callback: (response: GoogleCredentialResponse) => void;
  }) => void;
  renderButton: (
    element: HTMLElement,
    options: {
      theme: 'outline';
      size: 'large';
      text: 'continue_with';
      shape: 'rectangular';
      width: number;
      logo_alignment: 'left';
    },
  ) => void;
};

declare global {
  interface Window {
    google?: {
      accounts: {
        id: GoogleIdentity;
      };
    };
  }
}

export const Route = createFileRoute('/auth')({
  head: () => ({
    meta: [
      { title: 'Sign in · Mind Reliever' },
      {
        name: 'description',
        content:
          'Sign in or create a private Mind Reliever account for your name and preferences.',
      },
      { property: 'og:title', content: 'Sign in · Mind Reliever' },
      { property: 'og:description', content: 'Your private Mind Reliever account.' },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary' },
    ],
  }),
  component: AuthPage,
});

function createNonce(): string {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);

  return Array.from(bytes)
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
}

async function hashNonce(nonce: string): Promise<string> {
  const encoded = new TextEncoder().encode(nonce);
  const digest = await crypto.subtle.digest('SHA-256', encoded);

  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
}

function AuthPage() {
  const { user, loading } = useAccount();
  const navigate = useNavigate();
  const googleButtonRef = useRef<HTMLDivElement>(null);

  const [mode, setMode] = useState<'signin' | 'signup' | 'forgot'>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // Capture a creator referral code from the URL.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const code = params.get('ref')?.trim().toUpperCase();

    if (!code || !/^[A-Z0-9]{10}$/.test(code)) return;

    try {
      localStorage.setItem(REFERRAL_STORAGE_KEY, code);

      const sessionKey = `${REFERRAL_SESSION_PREFIX}${code}`;

      if (!sessionStorage.getItem(sessionKey)) {
        void supabase.rpc('record_creator_referral_click', {
          p_code: code,
        }).then(({ error }) => {
          if (error) {
            console.error('[Referral] Click recording failed:', error);
            return;
          }

          sessionStorage.setItem(sessionKey, '1');
        });
      }
    } catch (cause) {
      console.error('[Referral] Could not save referral:', cause);
    }
  }, []);

  // Load Google's official sign-in button.
  useEffect(() => {
    if (mode !== 'signin') return;

    let cancelled = false;
    let script: HTMLScriptElement | null = null;
    let scriptWasCreated = false;

    async function renderGoogleButton() {
      if (!window.google?.accounts?.id || !googleButtonRef.current) return;

      try {
        const rawNonce = createNonce();
        const hashedNonce = await hashNonce(rawNonce);

        if (cancelled || !googleButtonRef.current) return;

        window.google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          nonce: hashedNonce,
          callback: async (response) => {
            if (!response.credential) {
              setError('Google did not return a sign-in credential. Please try again.');
              return;
            }

            setBusy(true);
            setError('');
            setMessage('');

            try {
              const { error: signInError } =
                await supabase.auth.signInWithIdToken({
                  provider: 'google',
                  token: response.credential,
                  nonce: rawNonce,
                });

              if (signInError) throw signInError;
            } catch (cause) {
              console.error('[Google Sign-In] Failed:', cause);

              setError(
                cause instanceof Error
                  ? cause.message
                  : 'Google sign-in could not be completed. Please try again.',
              );

              // Prepare a fresh nonce for another attempt.
              await renderGoogleButton();
            } finally {
              setBusy(false);
            }
          },
        });

        googleButtonRef.current.replaceChildren();

        window.google.accounts.id.renderButton(
          googleButtonRef.current,
          {
            theme: 'outline',
            size: 'large',
            text: 'continue_with',
            shape: 'rectangular',
            width: Math.min(
              googleButtonRef.current.clientWidth || 360,
              400,
            ),
            logo_alignment: 'left',
          },
        );
      } catch (cause) {
        console.error('[Google Sign-In] Button setup failed:', cause);
        setError('Google sign-in could not be loaded. Please refresh and try again.');
      }
    }

    function onScriptLoad() {
      void renderGoogleButton();
    }

    function onScriptError() {
      if (!cancelled) {
        setError('Google sign-in could not be loaded. Please check your connection.');
      }
    }

    if (window.google?.accounts?.id) {
      void renderGoogleButton();
    } else {
      script = document.querySelector<HTMLScriptElement>(
        'script[src="https://accounts.google.com/gsi/client"]',
      );

      if (!script) {
        script = document.createElement('script');
        script.src = 'https://accounts.google.com/gsi/client';
        script.async = true;
        script.defer = true;
        scriptWasCreated = true;
      }

      script.addEventListener('load', onScriptLoad);
      script.addEventListener('error', onScriptError);

      if (scriptWasCreated) {
        document.head.appendChild(script);
      }
    }

    return () => {
      cancelled = true;

      script?.removeEventListener('load', onScriptLoad);
      script?.removeEventListener('error', onScriptError);
    };
  }, [mode]);

  // Attribute the authenticated account before navigating.
  useEffect(() => {
    if (!user || loading) return;

    let cancelled = false;

    async function completeReferralAttribution() {
      try {
        const code = localStorage.getItem(REFERRAL_STORAGE_KEY);

        if (code) {
          const { data, error } = await supabase.rpc(
            'attribute_creator_referral',
            { p_code: code },
          );

          if (error) {
            console.error('[Referral] Attribution failed:', error);
          } else {
            console.info('[Referral] Attribution result:', data);

            if (data === true || data === false) {
              localStorage.removeItem(REFERRAL_STORAGE_KEY);
            }
          }
        }
      } catch (cause) {
        console.error('[Referral] Attribution could not complete:', cause);
      }

      if (cancelled) return;

      void sendWelcomeEmail().catch((cause) => {
        console.error('[Welcome Email] Could not complete request:', cause);
      });

      await navigate({ to: '/app', replace: true });
    }

    void completeReferralAttribution();

    return () => {
      cancelled = true;
    };
  }, [user, loading, navigate]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError('');
    setMessage('');

    try {
      if (mode === 'forgot') {
        const result = await supabase.auth.resetPasswordForEmail(
          email.trim(),
          {
            redirectTo: `${window.location.origin}/reset-password`,
          },
        );

        if (result.error) throw result.error;

        setMessage(
          'If an account exists for this email, a password reset link has been sent.',
        );
      } else if (mode === 'signup') {
        const result = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth`,
            data: { display_name: name.trim() },
          },
        });

        if (result.error) throw result.error;

        setMessage(
          'Check your email to confirm your account, then return to sign in.',
        );
      } else {
        const result = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

        if (result.error) throw result.error;
      }
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : 'Unable to continue. Please retry.',
      );
    } finally {
      setBusy(false);
    }
  }

  const heading =
    mode === 'signup'
      ? 'Create your account'
      : mode === 'forgot'
        ? 'Reset your password'
        : 'Welcome back';

  const description =
    mode === 'signup'
      ? 'Create your private space and make Mind Reliever yours.'
      : mode === 'forgot'
        ? 'Enter your email address and we’ll send you a link to reset your password.'
        : 'Take a moment for yourself. Your space is ready when you are.';

  return (
    <main className="min-h-screen bg-[#F5F3EA] px-5 py-6 text-[#263B30] sm:px-8 sm:py-10">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-6xl flex-col">
        <header className="flex items-center justify-between">
          <Link to="/" className="group flex items-center gap-3">
            <img
              src="/images/mind-reliever-symbol.png"
              alt=""
              className="size-10 object-contain"
            />
            <span className="font-display text-xl font-semibold tracking-tight text-[#284536]">
              Mind Reliever
            </span>
          </Link>

          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#68776A] transition hover:text-[#284536]"
          >
            <ArrowLeft size={15} />
            <span className="hidden sm:inline">Back to home</span>
          </Link>
        </header>

        <div className="my-auto grid items-stretch gap-8 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-16">
          <section className="relative hidden min-h-[590px] overflow-hidden rounded-[2rem] bg-[#294B39] p-10 text-[#F7F5EC] shadow-[0_24px_70px_rgba(39,66,48,0.12)] sm:flex sm:flex-col sm:justify-between lg:p-12">
            <div className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -right-12 -top-12 size-56 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -bottom-32 -left-20 size-80 rounded-full bg-[#9BAE91]/10 blur-2xl" />

            <div className="relative">
              <div className="mb-12 flex size-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10">
                <Leaf size={27} strokeWidth={1.5} />
              </div>

              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-[#C5D1BD]">
                A little space for you
              </p>

              <h2 className="max-w-md font-display text-4xl font-medium leading-[1.15] tracking-tight lg:text-5xl">
                Make room for a calmer mind.
              </h2>

              <p className="mt-6 max-w-sm text-base leading-8 text-[#D7E0D3]">
                Small steps, thoughtful moments and a little more breathing
                space in your everyday life.
              </p>
            </div>

            <div className="relative space-y-5">
              <div className="h-px w-full bg-white/15" />

              <div className="flex items-center gap-3 text-sm text-[#E0E7DC]">
                <span className="flex size-8 items-center justify-center rounded-full bg-white/10">
                  <Check size={16} />
                </span>
                Your progress, at your own pace
              </div>

              <div className="flex items-center gap-3 text-sm text-[#E0E7DC]">
                <span className="flex size-8 items-center justify-center rounded-full bg-white/10">
                  <ShieldCheck size={16} />
                </span>
                A private account for your preferences
              </div>

              <p className="pt-4 text-xs text-[#B9C9B6]">
                A gentler way forward starts with one small step.
              </p>
            </div>
          </section>

          <section className="flex items-center justify-center">
            <div className="w-full max-w-md">
              <div className="mb-8 flex items-center gap-2 text-sm font-medium text-[#71806F] sm:hidden">
                <Leaf size={17} />
                A little space for you
              </div>

              <div className="mb-9">
                <div className="mb-5 inline-flex items-center rounded-full border border-[#DCE3D6] bg-[#EAEFE5] px-3 py-1.5 text-xs font-semibold tracking-wide text-[#49664F]">
                  YOUR PERSONAL SPACE
                </div>

                <h1 className="font-display text-4xl font-medium tracking-tight text-[#294536] sm:text-[2.8rem]">
                  {heading}
                </h1>

                <p className="mt-4 text-[15px] leading-7 text-[#718071]">
                  {description}
                </p>
              </div>

              <form onSubmit={submit} className="space-y-5">
                {mode === 'signup' && (
                  <div>
                    <label
                      htmlFor="account-name"
                      className="mb-2 block text-sm font-semibold text-[#354C3B]"
                    >
                      Display name
                    </label>

                    <input
                      id="account-name"
                      className="h-13 w-full rounded-xl border border-[#DDE2D7] bg-[#FBFAF6] px-4 py-3 text-sm text-[#294536] outline-none transition placeholder:text-[#A0A99C] hover:border-[#B9C8B7] focus:border-[#54765B] focus:ring-4 focus:ring-[#54765B]/10"
                      placeholder="How should we address you?"
                      required
                      maxLength={60}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      autoComplete="nickname"
                    />
                  </div>
                )}

                <div>
                  <label
                    htmlFor="account-email"
                    className="mb-2 block text-sm font-semibold text-[#354C3B]"
                  >
                    Email address
                  </label>

                  <div className="relative">
                    <Mail
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#879486]"
                    />

                    <input
                      id="account-email"
                      className="h-13 w-full rounded-xl border border-[#DDE2D7] bg-[#FBFAF6] py-3 pl-11 pr-4 text-sm text-[#294536] outline-none transition placeholder:text-[#A0A99C] hover:border-[#B9C8B7] focus:border-[#54765B] focus:ring-4 focus:ring-[#54765B]/10"
                      type="email"
                      placeholder="you@example.com"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      autoComplete="email"
                    />
                  </div>
                </div>

                {mode !== 'forgot' && (
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <label
                        htmlFor="account-password"
                        className="text-sm font-semibold text-[#354C3B]"
                      >
                        Password
                      </label>

                      {mode === 'signin' && (
                        <button
                          type="button"
                          onClick={() => {
                            setMode('forgot');
                            setMessage('');
                            setError('');
                          }}
                          className="text-xs font-semibold text-[#527257] transition hover:text-[#294536]"
                        >
                          Forgot password?
                        </button>
                      )}
                    </div>

                    <div className="relative">
                      <LockKeyhole
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#879486]"
                      />

                      <input
                        id="account-password"
                        className="h-13 w-full rounded-xl border border-[#DDE2D7] bg-[#FBFAF6] py-3 pl-11 pr-12 text-sm text-[#294536] outline-none transition placeholder:text-[#A0A99C] hover:border-[#B9C8B7] focus:border-[#54765B] focus:ring-4 focus:ring-[#54765B]/10"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Enter your password"
                        required
                        minLength={8}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete={
                          mode === 'signup' ? 'new-password' : 'current-password'
                        }
                      />

                      <button
                        type="button"
                        onClick={() => setShowPassword((current) => !current)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#879486] transition hover:text-[#294536]"
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>

                    {mode === 'signup' && (
                      <p className="mt-2 text-xs text-[#899486]">
                        Use at least 8 characters.
                      </p>
                    )}
                  </div>
                )}

                {error && (
                  <p
                    role="alert"
                    className="rounded-xl border border-[#E9C9C0] bg-[#FBEEEA] px-4 py-3 text-sm leading-6 text-[#984C3F]"
                  >
                    {error}
                  </p>
                )}

                {message && (
                  <p
                    role="status"
                    className="rounded-xl border border-[#D3E2D0] bg-[#EDF4E9] px-4 py-3 text-sm leading-6 text-[#456747]"
                  >
                    {message}
                  </p>
                )}

                <Button
                  type="submit"
                  disabled={busy || loading}
                  className="h-13 w-full rounded-xl bg-[#315840] text-sm font-semibold text-white shadow-[0_5px_15px_rgba(49,88,64,0.16)] transition hover:bg-[#254831] disabled:opacity-60"
                >
                  {busy ? (
                    'Please wait…'
                  ) : (
                    <>
                      {mode === 'forgot' ? (
                        <Mail size={17} />
                      ) : mode === 'signup' ? (
                        <UserPlus size={17} />
                      ) : (
                        <LogIn size={17} />
                      )}

                      {mode === 'signup'
                        ? 'Create account'
                        : mode === 'forgot'
                          ? 'Send reset link'
                          : 'Sign in'}

                      <ArrowRight size={17} className="ml-auto" />
                    </>
                  )}
                </Button>
              </form>

              {mode === 'signin' && (
                <div className="mt-7">
                  <div className="relative mb-5 flex items-center">
                    <div className="h-px flex-1 bg-[#E1E3D9]" />
                    <span className="px-4 text-xs font-medium text-[#92998D]">
                      OR CONTINUE WITH
                    </span>
                    <div className="h-px flex-1 bg-[#E1E3D9]" />
                  </div>

                  <div
                    ref={googleButtonRef}
                    className={`flex min-h-12 w-full justify-center transition-opacity ${
                      busy ? 'pointer-events-none opacity-50' : ''
                    }`}
                    aria-label="Continue with Google"
                  >
                    <span className="sr-only">Loading Google sign-in</span>
                  </div>
                </div>
              )}

              <div className="mt-8 border-t border-[#E3E4DA] pt-6 text-center">
                {mode === 'signin' ? (
                  <p className="text-sm text-[#7C8779]">
                    New to Mind Reliever?{' '}
                    <button
                      type="button"
                      onClick={() => {
                        setMode('signup');
                        setMessage('');
                        setError('');
                      }}
                      className="font-semibold text-[#41654A] transition hover:text-[#294536]"
                    >
                      Create an account
                    </button>
                  </p>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setMode('signin');
                      setMessage('');
                      setError('');
                    }}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#41654A] transition hover:text-[#294536]"
                  >
                    <ArrowLeft size={15} />
                    Back to sign in
                  </button>
                )}
              </div>

              <div className="mt-7 flex items-center justify-center gap-2 text-center text-xs leading-5 text-[#92998D]">
                <ShieldCheck size={15} />
                Your account details are kept private.
              </div>
            </div>
          </section>
        </div>

        <footer className="pb-2 text-center text-xs text-[#92998D]">
          Mind Reliever · Take things one step at a time.
        </footer>
      </div>
    </main>
  );
}
