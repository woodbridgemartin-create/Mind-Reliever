
import { createFileRoute, Link, redirect } from '@tanstack/react-router';
import { ShieldCheck, Users, Mail, ArrowRight, LogOut } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';

export const Route = createFileRoute('/_authenticated/admin/')({
  beforeLoad: async () => {
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      throw redirect({ to: '/auth', replace: true });
    }

    const { data: admin, error: adminError } = await supabase
      .from('admin_users')
      .select('user_id')
      .eq('user_id', user.id)
      .maybeSingle();

    if (adminError || !admin) {
      throw redirect({ to: '/app', replace: true });
    }
  },
  component: AdminDashboard,
});

function AdminDashboard() {
  async function handleLogout() {
    await supabase.auth.signOut();
    window.location.href = '/auth';
  }

  return (
    <main className="min-h-screen bg-[#f7f6f1] px-4 py-10 text-[#263b32] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl space-y-8">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-[#718477]">
              <ShieldCheck size={17} />
              Private administration
            </div>
            <h1 className="text-3xl font-semibold tracking-tight">
              Mind Reliever Admin
            </h1>
            <p className="mt-2 text-sm text-[#718477]">
              Manage creator partnerships and customer support.
            </p>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 self-start rounded-xl border border-[#e5d8d4] bg-white px-4 py-2.5 text-sm font-medium text-[#8b4940] hover:bg-[#fbf1ee]"
          >
            <LogOut size={16} />
            Log out
          </button>
        </header>

        <section className="grid gap-5 sm:grid-cols-2">
          <Link
            to="/admin/partners"
            className="group rounded-2xl border border-[#e5e7df] bg-white p-6 transition hover:border-[#b8cbbb] hover:bg-[#fbfcf9]"
          >
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-[#edf5ed] p-3 text-[#355746]">
                <Users size={24} />
              </div>
              <ArrowRight
                size={20}
                className="text-[#829084] transition group-hover:translate-x-1"
              />
            </div>
            <h2 className="mt-5 text-xl font-semibold">Partner management</h2>
            <p className="mt-2 text-sm leading-6 text-[#718477]">
              Review creator applications, approve or decline applicants and
              manage complimentary app access.
            </p>
            <span className="mt-5 inline-block text-sm font-semibold text-[#355746]">
              Open partner management
            </span>
          </Link>

          <Link
            to="/admin/support"
            className="group rounded-2xl border border-[#e5e7df] bg-white p-6 transition hover:border-[#b8cbbb] hover:bg-[#fbfcf9]"
          >
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-[#edf5ed] p-3 text-[#355746]">
                <Mail size={24} />
              </div>
              <ArrowRight
                size={20}
                className="text-[#829084] transition group-hover:translate-x-1"
              />
            </div>
            <h2 className="mt-5 text-xl font-semibold">Support management</h2>
            <p className="mt-2 text-sm leading-6 text-[#718477]">
              View customer support requests, respond to users and manage
              support enquiries.
            </p>
            <span className="mt-5 inline-block text-sm font-semibold text-[#355746]">
              Open support management
            </span>
          </Link>
        </section>

        <div className="rounded-xl border border-[#e2e8df] bg-[#f0f4ef] p-4 text-sm leading-6 text-[#627669]">
          <ShieldCheck size={17} className="mr-2 inline-block" />
          This administration area is restricted to authorised Mind Reliever
          administrators.
        </div>
      </div>
    </main>
  );
}
