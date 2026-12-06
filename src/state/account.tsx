import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { useRouter } from '@tanstack/react-router';
import { useQueryClient } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import type { User } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import { readAccountProfile, saveAccountProfile } from '@/lib/account/profile.functions';
import type { AccountProfile } from '@/lib/account/profile';
import type { z } from 'zod';
import type { profileUpdateSchema } from '@/lib/account/profile';

type AccountContextValue = { user: User | null; profile: AccountProfile | null; loading: boolean; error: string; retry: () => void; save: (updates: z.infer<typeof profileUpdateSchema>) => Promise<void>; signOut: () => Promise<void> };
const AccountContext = createContext<AccountContextValue | null>(null);
export function AccountProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const read = useServerFn(readAccountProfile);
  const write = useServerFn(saveAccountProfile);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<AccountProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [revision, setRevision] = useState(0);
  const identity = useRef<string | null>(null);
  const queue = useRef<Promise<void>>(Promise.resolve());
  useEffect(() => {
    let active = true;
    let generation = 0;
    const refresh = async () => {
      const current = ++generation;
      setLoading(true);
      setError('');
      try {
        const { data, error: authError } = await supabase.auth.getUser();
        if (!active || current !== generation) return;
        if (authError && data.user) throw authError;
        const nextUser = data.user;
        identity.current = nextUser?.id ?? null;
        setUser(nextUser);
        setProfile(null);
        if (nextUser) {
          const saved = await read();
          if (active && current === generation) setProfile(saved);
        }
      } catch {
        if (active && current === generation) setError('Your account profile could not be loaded. Please retry.');
      } finally {
        if (active && current === generation) setLoading(false);
      }
    };
    void refresh();
    const { data: listener } = supabase.auth.onAuthStateChange((event) => {
      if (!['SIGNED_IN', 'SIGNED_OUT', 'USER_UPDATED'].includes(event)) return;
      if (event === 'SIGNED_OUT') {
        generation++;
        identity.current = null;
        setUser(null); setProfile(null); setLoading(false); setError('');
      }
      queueMicrotask(() => {
        if (!active) return;
        void router.invalidate();
        if (event !== 'SIGNED_OUT') { void queryClient.invalidateQueries(); void refresh(); }
      });
    });
    return () => { active = false; listener.subscription.unsubscribe(); };
  }, [read, router, queryClient, revision]);
  const save: AccountContextValue['save'] = async (updates) => {
    const owner = identity.current;
    if (!owner) throw new Error('Please sign in first.');
    const job = queue.current.catch(() => {}).then(async () => {
      if (identity.current !== owner) throw new Error('Your account changed. Please try again.');
      const saved = await write({ data: updates });
      if (identity.current === owner) setProfile(saved);
    });
    queue.current = job;
    await job;
  };
  const signOut = async () => {
    await queryClient.cancelQueries(); queryClient.clear();
    const { error: signOutError } = await supabase.auth.signOut();
    if (signOutError) throw new Error('Sign-out failed. Please retry.');
    await router.navigate({ to: '/auth', replace: true });
  };
  return <AccountContext.Provider value={{ user, profile, loading, error, retry: () => setRevision((value) => value + 1), save, signOut }}>{children}</AccountContext.Provider>;
}
export function useAccount() {
  const value = useContext(AccountContext);
  if (!value) throw new Error('useAccount requires AccountProvider');
  return value;
}
