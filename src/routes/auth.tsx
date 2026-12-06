import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useEffect, useState, type FormEvent } from 'react';
import { LogIn, Mail, UserPlus } from 'lucide-react';
import { Button } from '@/components/ui';
import { supabase } from '@/integrations/supabase/client';
import { lovable } from '@/integrations/lovable';
import { useAccount } from '@/state/account';

export const Route = createFileRoute('/auth')({
  head: () => ({ meta: [{ title: 'Sign in · Mind Reliever' }, { name: 'description', content: 'Sign in or create a private Mind Reliever account for your name and preferences.' }, { property: 'og:title', content: 'Sign in · Mind Reliever' }, { property: 'og:description', content: 'Your private Mind Reliever account.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }] }),
  component: AuthPage,
});
function AuthPage() {
  const { user, loading } = useAccount();
  const navigate = useNavigate();
  const [mode, setMode] = useState<'signin' | 'signup' | 'forgot'>('signin');
  const [name, setName] = useState(''); const [email, setEmail] = useState(''); const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false); const [message, setMessage] = useState(''); const [error, setError] = useState('');
  useEffect(() => { if (user && !loading) void navigate({ to: '/profile', replace: true }); }, [user, loading, navigate]);
  async function submit(event: FormEvent) {
    event.preventDefault(); setBusy(true); setError(''); setMessage('');
    try {
      if (mode === 'forgot') {
        const result = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/reset-password` });
        if (result.error) throw result.error;
        setMessage('If an account exists for this email, a password reset link has been sent.');
      } else if (mode === 'signup') {
        const result = await supabase.auth.signUp({ email: email.trim(), password, options: { emailRedirectTo: window.location.origin, data: { display_name: name.trim() } } });
        if (result.error) throw result.error;
        setMessage('Check your email to confirm your account, then return to sign in.');
      } else {
        const result = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (result.error) throw result.error;
        await navigate({ to: '/profile', replace: true });
      }
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Unable to continue. Please retry.'); }
    finally { setBusy(false); }
  }
  async function social(provider: 'google' | 'lovable') {
    setBusy(true); setError('');
    try { const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: `${window.location.origin}/auth` }); if (result.error) throw result.error; }
    catch { setError('Sign-in could not be completed. Please retry.'); }
    finally { setBusy(false); }
  }
  return <main className="internal-theme min-h-screen bg-background px-5 py-10 text-foreground"><div className="mx-auto max-w-md">
    <Link to="/" className="flex items-center gap-3 text-xl font-bold"><img src="/images/mind-reliever-symbol.png" alt="" className="size-11" />Mind Reliever</Link>
    <h1 className="mt-10 font-display text-4xl">{mode === 'signup' ? 'Create your account' : mode === 'forgot' ? 'Reset your password' : 'Welcome back'}</h1>
    <p className="mt-3 text-sm leading-6 text-muted-foreground">Your account stores your name and preferences. Reflections and programme history remain on this device for now.</p>
    <form onSubmit={submit} className="mt-7 space-y-5">
      {mode === 'signup' && <div><label htmlFor="account-name" className="text-sm font-semibold">Display name</label><input id="account-name" className="input-calm mt-2" required maxLength={60} value={name} onChange={(e) => setName(e.target.value)} autoComplete="nickname" /></div>}
      <div><label htmlFor="account-email" className="text-sm font-semibold">Email address</label><input id="account-email" className="input-calm mt-2" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" /></div>
      {mode !== 'forgot' && <div><label htmlFor="account-password" className="text-sm font-semibold">Password</label><input id="account-password" className="input-calm mt-2" type="password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} /></div>}
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}{message && <p role="status" className="text-sm text-primary">{message}</p>}
      <Button type="submit" disabled={busy || loading} className="w-full">{mode === 'forgot' ? <Mail /> : mode === 'signup' ? <UserPlus /> : <LogIn />}{busy ? 'Please wait…' : mode === 'signup' ? 'Create account' : mode === 'forgot' ? 'Send reset link' : 'Sign in'}</Button>
    </form>
    {mode === 'signin' && <div className="mt-4 space-y-3"><Button variant="outline" disabled={busy} className="w-full" onClick={() => void social('google')}>Continue with Google</Button><Button variant="outline" disabled={busy} className="w-full" onClick={() => void social('lovable')}>Sign in with Lovable</Button></div>}
    <div className="mt-5 flex flex-wrap justify-center gap-2"><Button variant="ghost" onClick={() => { setMode(mode === 'signin' ? 'signup' : 'signin'); setMessage(''); setError(''); }}>{mode === 'signin' ? 'Create an account' : 'Back to sign in'}</Button>{mode === 'signin' && <Button variant="ghost" onClick={() => { setMode('forgot'); setMessage(''); setError(''); }}>Forgot password?</Button>}</div>
  </div></main>;
}
