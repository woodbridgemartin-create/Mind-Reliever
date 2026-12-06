import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect, useState, type FormEvent } from 'react';
import { Button } from '@/components/ui';
import { supabase } from '@/integrations/supabase/client';
export const Route = createFileRoute('/reset-password')({
  head: () => ({ meta: [{ title: 'Reset password · Mind Reliever' }, { name: 'description', content: 'Set a new password for your Mind Reliever account using your recovery link.' }, { property: 'og:title', content: 'Reset password · Mind Reliever' }, { property: 'og:description', content: 'Secure account password recovery.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }] }),
  component: ResetPassword,
});
function ResetPassword() {
  const [valid, setValid] = useState(false); const [password, setPassword] = useState(''); const [confirm, setConfirm] = useState(''); const [busy, setBusy] = useState(false); const [error, setError] = useState(''); const [saved, setSaved] = useState(false);
  useEffect(() => { setValid(new URLSearchParams(window.location.hash.slice(1)).get('type') === 'recovery'); }, []);
  async function submit(e: FormEvent) {
    e.preventDefault(); setError('');
    if (password !== confirm) { setError('Passwords do not match.'); return; }
    setBusy(true);
    try { const { error: failure } = await supabase.auth.updateUser({ password }); if (failure) throw failure; setSaved(true); }
    catch { setError('Your password could not be updated. Request a new recovery link and try again.'); }
    finally { setBusy(false); }
  }
  return <main className="internal-theme min-h-screen bg-background px-5 py-12 text-foreground"><div className="mx-auto max-w-md"><h1 className="font-display text-4xl">Set a new password</h1>{saved ? <><p role="status" className="mt-5">Your password has been updated.</p><Button asChild className="mt-5"><Link to="/profile">Go to your profile</Link></Button></> : valid ? <form onSubmit={submit} className="mt-7 space-y-5"><div><label htmlFor="new-password">New password</label><input id="new-password" className="input-calm mt-2" type="password" required minLength={8} autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} /></div><div><label htmlFor="confirm-password">Confirm new password</label><input id="confirm-password" className="input-calm mt-2" type="password" required minLength={8} autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} /></div>{error && <p role="alert" className="text-sm text-destructive">{error}</p>}<Button disabled={busy}>{busy ? 'Saving…' : 'Save new password'}</Button></form> : <><p className="mt-5 text-muted-foreground">Open the password recovery link from your email to continue.</p><Button asChild className="mt-5"><Link to="/auth">Request a new link</Link></Button></>}</div></main>;
}
