import { createFileRoute, Outlet, redirect } from '@tanstack/react-router';
import { supabase } from '@/integrations/supabase/client';

// Cloud integration gate: client-only session validation; private functions also verify every bearer.
export const Route = createFileRoute('/_authenticated')({
  ssr: false,
  beforeLoad: async ({ location }) => {
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user) {
      window.sessionStorage.setItem('mind-reliever.return-to', location.href);
      throw redirect({ to: '/auth' });
    }
  },
  component: Outlet,
});