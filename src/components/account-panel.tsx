import { Link } from '@tanstack/react-router';
import { useState, type FormEvent } from 'react';
import { LogIn, LogOut, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui';
import { useAccount } from '@/state/account';
import { supabase } from '@/integrations/supabase/client';
export function AccountPanel() {
  const account = useAccount();
  const [current, setCurrent] = useState(''); const [password, setPassword] = useState(''); const [confirm, setConfirm] = useState(''); const [busy, setBusy] = useState(false);
  async function changePassword(e: FormEvent) {
    e.preventDefault();
    if (password !== confirm) { toast.error('Passwords do not match.'); return; }
    setBusy(true);
    try { const { error } = await supabase.auth.updateUser({ password, current_password: current }); if (error) throw error; setCurrent(''); setPassword(''); setConfirm(''); toast.success('Your password has been changed.'); }
    catch (cause) { toast.error(cause instanceof Error ? cause.message : 'Password change failed.'); }
    finally { setBusy(false); }
  }
  return <section aria-label="Your account" className="border-b border-border pb-6">
    <div className="flex flex-wrap items-center justify-between gap-4"><div><h2 className="flex items-center gap-2 text-lg font-semibold"><ShieldCheck className="size-5 text-primary" />Your account</h2><p className="mt-2 text-sm text-muted-foreground">{account.loading ? 'Loading your account…' : account.user ? `Signed in as ${account.user.email ?? 'your account'}` : 'No account signed in. Your existing device data stays separate.'}</p></div>{!account.loading && (account.user ? <Button variant="outline" onClick={() => void account.signOut().catch(() => toast.error('Sign-out failed. Please retry.'))}><LogOut />Sign out</Button> : <Button asChild><Link to="/auth"><LogIn />Sign in or create account</Link></Button>)}</div>
    {account.error && <div className="mt-4"><p role="alert" className="text-sm text-destructive">{account.error}</p><Button variant="outline" className="mt-2" onClick={account.retry}>Retry account profile</Button></div>}
    {account.user && <><p className="mt-4 text-sm leading-6 text-muted-foreground">Names and preferences are saved privately with your account. Assessments, check-ins and programme history remain on this device; they have not been imported into your account.</p><details className="mt-5"><summary className="cursor-pointer text-sm font-semibold">Change password</summary><form onSubmit={changePassword} className="mt-4 grid max-w-md gap-4"><div><label htmlFor="current-password">Current password</label><input id="current-password" type="password" className="input-calm mt-2" required value={current} onChange={(e) => setCurrent(e.target.value)} autoComplete="current-password" /></div><div><label htmlFor="changed-password">New password</label><input id="changed-password" type="password" className="input-calm mt-2" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" /></div><div><label htmlFor="changed-confirm">Confirm new password</label><input id="changed-confirm" type="password" className="input-calm mt-2" required minLength={8} value={confirm} onChange={(e) => setConfirm(e.target.value)} autoComplete="new-password" /></div><Button disabled={busy}>{busy ? 'Saving…' : 'Change password'}</Button></form></details></>}
  </section>;
}
