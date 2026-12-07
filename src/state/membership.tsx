import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { activateTrial, readMembership } from '@/lib/membership.functions';
import { useAccount } from './account';

type Membership = Awaited<ReturnType<typeof readMembership>>;
type Value = { data: Membership | null; loading: boolean; error: string; access: boolean; now: number; refresh: () => void; startTrial: () => Promise<void> };
const Context = createContext<Value | null>(null);
export function MembershipProvider({ children }: { children: ReactNode }) {
  const account = useAccount(); const read = useServerFn(readMembership); const start = useServerFn(activateTrial);
  const [data, setData] = useState<Membership | null>(null); const [loading, setLoading] = useState(false); const [error, setError] = useState(''); const [revision, setRevision] = useState(0); const [now, setNow] = useState(0);
  useEffect(() => {
    let active = true; setData(null); setError('');
    if (!account.user || account.loading) { setLoading(false); return; }
    setLoading(true);
    void read().then(value => { if (active) { setData(value); setNow(Date.parse(value.serverNow)); } }).catch(() => { if (active) setError('Membership could not be checked. Please retry.'); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [account.user?.id, account.loading, read, revision]);
  useEffect(() => {
    if (!data) return;
    const serverStart = Date.parse(data.serverNow); const startAt = performance.now();
    const tick = window.setInterval(() => setNow(serverStart + performance.now() - startAt), 1000);
    const onFocus = () => setRevision(value => value + 1); window.addEventListener('focus', onFocus);
    return () => { clearInterval(tick); window.removeEventListener('focus', onFocus); };
  }, [data]);
  const access = Boolean(data?.access && ((data.trial && Date.parse(data.trial.expires_at) > now) || (data.membership && Date.parse(data.membership.access_until ?? '') > now && ['active', 'trialing'].includes(data.membership.status))));
  const startTrial = async () => { await start(); setRevision(value => value + 1); };
  return <Context.Provider value={{ data, loading, error, access, now, refresh: () => setRevision(value => value + 1), startTrial }}>{children}</Context.Provider>;
}
export function useMembership() { const value = useContext(Context); if (!value) throw new Error('MembershipProvider is required'); return value; }