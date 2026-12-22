
import { createFileRoute, redirect, useNavigate } from '@tanstack/react-router';
import { useEffect, useState, useCallback } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock3,
  RefreshCw,
  ShieldCheck,
  LogOut,
  Users,
  Mail,
  Smartphone,
  XCircle,
  Gift,
  LockKeyhole,
  Link2,
  MousePointerClick,
  UserPlus,
  Copy,
  Check,
} from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import {
  approvePartnerApplication,
  resendPartnerApprovalEmail,
} from '@/lib/account/support.functions';

type PartnerStatus = 'pending' | 'approved' | 'declined';

type PartnerApplication = {
  id: string;
  name: string;
  email: string;
  platforms: string;
  profiles: string | null;
  location: string | null;
  audience_size: string;
  message: string | null;
  status: PartnerStatus;
  created_at: string;
  partnership_type: 'content_only' | 'app_creator' | 'both' | null;
  wants_app_access: boolean;
};

type CreatorAccessStatus = {
  application_id: string;
  access_active: boolean;
  granted_at: string | null;
};

type CreatorReferralStats = {
  application_id: string;
  referral_code: string;
  recorded_clicks: number;
  attributed_registrations: number;
};

export const Route = createFileRoute('/_authenticated/admin/partners')({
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
  component: AdminPartnersPage,
});

function AdminPartnersPage() {
  const navigate = useNavigate();

  const [applications, setApplications] = useState<PartnerApplication[]>([]);
  const [accessStatuses, setAccessStatuses] = useState<CreatorAccessStatus[]>([]);
  const [referralStats, setReferralStats] = useState<CreatorReferralStats[]>([]);
  const [copiedReferralCode, setCopiedReferralCode] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [notice, setNotice] = useState('');
  const [updating, setUpdating] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | PartnerStatus>('all');

  const loadApplications = useCallback(async () => {
    setLoading(true);
    setLoadError('');

    try {
      const { data, error } = await supabase
        .from('partner_applications')
        .select(
          'id, name, email, platforms, profiles, location, audience_size, message, status, created_at, partnership_type, wants_app_access',
        )
        .order('created_at', { ascending: false });

      if (error) throw error;

      setApplications((data ?? []) as PartnerApplication[]);

      const { data: accessData, error: accessError } =
        await supabase.rpc('admin_get_creator_access');

      if (accessError) throw accessError;

      setAccessStatuses((accessData ?? []) as CreatorAccessStatus[]);

      const { data: referralData, error: referralError } =
        await supabase.rpc('admin_get_creator_referral_stats');

      if (referralError) throw referralError;

      setReferralStats((referralData ?? []) as CreatorReferralStats[]);
    } catch (error) {
      console.error('[Partner Admin] Could not load applications:', error);

      setLoadError(
        error instanceof Error
          ? error.message
          : 'Unable to load partner applications.',
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadApplications();
  }, [loadApplications]);

  async function handleLogout() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      setNotice('Unable to log out. Please try again.');
      return;
    }

    await navigate({ to: '/auth', replace: true });
  }

  async function copyReferralLink(code: string) {
    const referralUrl = `${window.location.origin}/auth?ref=${encodeURIComponent(code)}`;

    try {
      await navigator.clipboard.writeText(referralUrl);
      setCopiedReferralCode(code);
      setNotice('Referral link copied successfully.');

      window.setTimeout(() => {
        setCopiedReferralCode((current) =>
          current === code ? null : current,
        );
      }, 2500);
    } catch (error) {
      console.error('[Partner Admin] Could not copy referral link:', error);
      setNotice('Unable to copy the referral link. Please copy it manually.');
    }
  }

  async function changeStatus(
    applicationId: string,
    status: PartnerStatus,
  ) {
    const application = applications.find(
      (item) => item.id === applicationId,
    );

    if (!application) {
      return;
    }

    const action = status === 'approved' ? 'approve' : 'decline';

    if (
      !window.confirm(
        `Are you sure you want to ${action} ${application.name}'s application?`,
      )
    ) {
      return;
    }

    setUpdating(applicationId);
    setNotice('');

    try {
      if (status === 'approved') {
        const result = await approvePartnerApplication({
          data: { applicationId },
        });

        setApplications((current) =>
          current.map((item) =>
            item.id === applicationId
              ? { ...item, status: 'approved' }
              : item,
          ),
        );

        await loadApplications();

        setNotice(
          result.emailSent
            ? `${application.name} has been approved and the acceptance email has been sent.`
            : `${application.name} has been approved, but the acceptance email could not be sent. Please contact them manually.`,
        );
      } else {
        const { error } = await supabase
          .from('partner_applications')
          .update({ status: 'declined' })
          .eq('id', applicationId);

        if (error) {
          throw error;
        }

        setApplications((current) =>
          current.map((item) =>
            item.id === applicationId
              ? { ...item, status: 'declined' }
              : item,
          ),
        );

        setNotice(
          `${application.name}'s application has been declined.`,
        );
      }
    } catch (error) {
      console.error('[Partner Admin] Status update failed:', error);

      setNotice(
        error instanceof Error
          ? `Unable to update application: ${error.message}`
          : 'Unable to update the application.',
      );
    } finally {
      setUpdating(null);
    }
  }

  async function resendApprovalEmail(applicationId: string) {
    const application = applications.find(
      (item) => item.id === applicationId,
    );

    if (!application || application.status !== 'approved') {
      return;
    }

    if (
      !window.confirm(
        `Resend the approval email to ${application.name} at ${application.email}?`,
      )
    ) {
      return;
    }

    setUpdating(applicationId);
    setNotice('');

    try {
      await resendPartnerApprovalEmail({
        data: { applicationId },
      });

      setNotice(
        `Resend request accepted for ${application.email}.`,
      );
    } catch (error) {
      console.error(
        '[Partner Admin] Approval email resend failed:',
        error,
      );

      setNotice(
        error instanceof Error
          ? error.message
          : 'Unable to resend the approval email.',
      );
    } finally {
      setUpdating(null);
    }
  }

  async function changeCreatorAccess(
    application: PartnerApplication,
    enabled: boolean,
  ) {
    const confirmation = enabled
      ? `Grant complimentary Mind Reliever access to ${application.name}? They must already have registered with this email address.`
      : `Revoke complimentary Mind Reliever access for ${application.name}?`;

    if (!window.confirm(confirmation)) {
      return;
    }

    setUpdating(application.id);
    setNotice('');

    try {
      const { error } = await supabase.rpc('admin_set_creator_access', {
        p_application_id: application.id,
        p_enabled: enabled,
        p_note: 'Complimentary creator partnership access',
      });

      if (error) {
        throw error;
      }

      await loadApplications();

      setNotice(
        enabled
          ? `Complimentary access has been granted to ${application.name}.`
          : `Complimentary access has been revoked for ${application.name}.`,
      );
    } catch (error) {
      console.error('[Partner Admin] Creator access update failed:', error);

      setNotice(
        error instanceof Error
          ? error.message
          : 'Unable to update complimentary access.',
      );
    } finally {
      setUpdating(null);
    }
  }

  const pendingCount = applications.filter(
    (item) => item.status === 'pending',
  ).length;

  const approvedCount = applications.filter(
    (item) => item.status === 'approved',
  ).length;

  const declinedCount = applications.filter(
    (item) => item.status === 'declined',
  ).length;

  const visibleApplications =
    filter === 'all'
      ? applications
      : applications.filter((item) => item.status === filter);

  function getAccessStatus(applicationId: string) {
    return accessStatuses.find(
      (item) => item.application_id === applicationId,
    );
  }

  function getReferralStats(applicationId: string) {
    return referralStats.find(
      (item) => item.application_id === applicationId,
    );
  }

  function formatDate(value: string) {
    return new Date(value).toLocaleString('en-GB', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  }

  function statusStyle(status: PartnerStatus) {
    switch (status) {
      case 'pending':
        return 'border-amber-200 bg-amber-50 text-amber-800';
      case 'approved':
        return 'border-emerald-200 bg-emerald-50 text-emerald-800';
      case 'declined':
        return 'border-stone-200 bg-stone-100 text-stone-600';
    }
  }

  function statusLabel(status: PartnerStatus) {
    switch (status) {
      case 'pending':
        return 'Pending';
      case 'approved':
        return 'Approved';
      case 'declined':
        return 'Declined';
    }
  }

  function partnershipLabel(type: PartnerApplication['partnership_type']) {
    switch (type) {
      case 'content_only':
        return 'Promotional content creator';
      case 'app_creator':
        return 'App experience creator';
      case 'both':
        return 'Both content and app experience';
      default:
        return 'Not specified';
    }
  }

  return (
    <main className="min-h-screen bg-[#f7f6f1] px-4 py-8 text-[#263b32] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-[#718477]">
              <ShieldCheck size={16} />
              Private administration
            </div>

            <h1 className="text-3xl font-semibold tracking-tight">
              Partner management
            </h1>

            <p className="mt-2 text-sm text-[#718477]">
              Review and manage Mind Reliever creator applications.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => void loadApplications()}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl border border-[#dce4dc] bg-white px-4 py-2.5 text-sm font-medium text-[#355746] hover:bg-[#f0f4ef] disabled:opacity-50"
            >
              <RefreshCw
                size={16}
                className={loading ? 'animate-spin' : ''}
              />
              Refresh
            </button>

            <button
              type="button"
              onClick={() => void handleLogout()}
              className="inline-flex items-center gap-2 rounded-xl border border-[#e5d8d4] bg-white px-4 py-2.5 text-sm font-medium text-[#8b4940] hover:bg-[#fbf1ee]"
            >
              <LogOut size={16} />
              Log out
            </button>
          </div>
        </header>

        {notice && (
          <div className="rounded-xl border border-[#d7e5d9] bg-[#edf5ed] px-4 py-3 text-sm text-[#355746]">
            {notice}
          </div>
        )}

        {loadError && (
          <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
            <AlertCircle size={18} className="shrink-0" />
            <div>
              <p className="font-semibold">Could not load applications</p>
              <p className="mt-1">{loadError}</p>
            </div>
          </div>
        )}

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#e5e7df] bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#718477]">Total applications</span>
              <Users size={19} className="text-[#718477]" />
            </div>
            <p className="mt-3 text-3xl font-semibold">
              {applications.length}
            </p>
          </div>

          <div className="rounded-2xl border border-[#e5e7df] bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#718477]">Pending</span>
              <Clock3 size={19} className="text-amber-600" />
            </div>
            <p className="mt-3 text-3xl font-semibold">{pendingCount}</p>
          </div>

          <div className="rounded-2xl border border-[#e5e7df] bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#718477]">Approved</span>
              <CheckCircle2 size={19} className="text-emerald-700" />
            </div>
            <p className="mt-3 text-3xl font-semibold">{approvedCount}</p>
          </div>

          <div className="rounded-2xl border border-[#e5e7df] bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#718477]">Declined</span>
              <XCircle size={19} className="text-stone-500" />
            </div>
            <p className="mt-3 text-3xl font-semibold">{declinedCount}</p>
          </div>
        </section>

        <section className="overflow-hidden rounded-2xl border border-[#e5e7df] bg-white">
          <div className="flex flex-col gap-4 border-b border-[#edf0e9] px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-semibold">Creator applications</h2>
              <p className="mt-1 text-xs text-[#829084]">
                Review applications, update their status and manage complimentary access.
              </p>
            </div>

            <select
              value={filter}
              onChange={(event) =>
                setFilter(event.target.value as typeof filter)
              }
              className="rounded-xl border border-[#dce4dc] bg-white px-3 py-2.5 text-sm text-[#355746] outline-none focus:border-[#789780]"
            >
              <option value="all">All applications</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="declined">Declined</option>
            </select>
          </div>

          {loading ? (
            <div className="flex items-center justify-center gap-3 px-6 py-16 text-sm text-[#718477]">
              <RefreshCw size={20} className="animate-spin" />
              Loading applications...
            </div>
          ) : visibleApplications.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <Users size={32} className="mx-auto text-[#a3b0a4]" />
              <p className="mt-3 font-medium">No applications found</p>
              <p className="mt-1 text-sm text-[#829084]">
                New creator applications will appear here.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#edf0e9]">
              {visibleApplications.map((application) => {
                const access = getAccessStatus(application.id);
                const accessActive = access?.access_active === true;
                const referral = getReferralStats(application.id);
                const isUpdating = updating === application.id;

                return (
                  <article
                    key={application.id}
                    className="space-y-5 p-5 sm:p-6"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="mb-2 flex flex-wrap items-center gap-2">
                          <span
                            className={`rounded-full border px-2.5 py-1 text-xs font-medium ${statusStyle(application.status)}`}
                          >
                            {statusLabel(application.status)}
                          </span>

                          <span className="text-xs text-[#829084]">
                            {formatDate(application.created_at)}
                          </span>
                        </div>

                        <h3 className="text-xl font-semibold">
                          {application.name}
                        </h3>

                        <a
                          href={`mailto:${application.email}`}
                          className="mt-1 inline-flex items-center gap-1.5 text-sm text-[#52765f] hover:underline"
                        >
                          <Mail size={14} />
                          {application.email}
                        </a>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {application.status === 'approved' && (
                          <button
                            type="button"
                            onClick={() =>
                              void resendApprovalEmail(application.id)
                            }
                            disabled={isUpdating}
                            className="inline-flex items-center gap-2 rounded-xl border border-[#dce4dc] bg-white px-4 py-2.5 text-sm font-medium text-[#355746] hover:bg-[#f0f4ef] disabled:opacity-50"
                          >
                            {isUpdating ? (
                              <RefreshCw
                                size={15}
                                className="animate-spin"
                              />
                            ) : (
                              <Mail size={15} />
                            )}
                            Resend approval email
                          </button>
                        )}

                        {application.status !== 'approved' && (
                          <button
                            type="button"
                            onClick={() =>
                              void changeStatus(application.id, 'approved')
                            }
                            disabled={isUpdating}
                            className="inline-flex items-center gap-2 rounded-xl bg-[#355746] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#294536] disabled:opacity-50"
                          >
                            <CheckCircle2 size={15} />
                            Approve
                          </button>
                        )}

                        {application.status !== 'declined' && (
                          <button
                            type="button"
                            onClick={() =>
                              void changeStatus(application.id, 'declined')
                            }
                            disabled={isUpdating}
                            className="inline-flex items-center gap-2 rounded-xl border border-[#e5d8d4] bg-white px-4 py-2.5 text-sm font-medium text-[#8b4940] hover:bg-[#fbf1ee] disabled:opacity-50"
                          >
                            <XCircle size={15} />
                            Decline
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-4 rounded-xl bg-[#f8f9f5] p-4 sm:grid-cols-2">
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-[#829084]">
                          Partnership type
                        </p>
                        <p className="mt-1 text-sm font-medium">
                          {partnershipLabel(application.partnership_type)}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-[#829084]">
                          Audience size
                        </p>
                        <p className="mt-1 text-sm font-medium">
                          {application.audience_size || 'Not provided'}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-[#829084]">
                          Platforms
                        </p>
                        <p className="mt-1 text-sm font-medium">
                          {application.platforms}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-[#829084]">
                          Location
                        </p>
                        <p className="mt-1 text-sm font-medium">
                          {application.location || 'Not provided'}
                        </p>
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-[#829084]">
                        Social profiles
                      </p>
                      <p className="mt-1 whitespace-pre-wrap break-words text-sm leading-6 text-[#526459]">
                        {application.profiles || 'No profiles provided'}
                      </p>
                    </div>

                    {application.message && (
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-[#829084]">
                          Application message
                        </p>
                        <p className="mt-1 whitespace-pre-wrap text-sm leading-6 text-[#526459]">
                          {application.message}
                        </p>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-2 border-t border-[#edf0e9] pt-4 text-sm">
                      <span
                        className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 ${
                          application.wants_app_access
                            ? 'bg-[#edf5ed] text-[#355746]'
                            : 'bg-stone-100 text-stone-600'
                        }`}
                      >
                        <Smartphone size={15} />
                        {application.wants_app_access
                          ? 'Requested complimentary app access'
                          : 'No app access requested'}
                      </span>
                    </div>

                    {/* Creator referral tracking */}
                    <div className="rounded-xl border border-[#dce6dc] bg-[#f8faf6] p-4">
                      <div className="flex items-center gap-2">
                        <Link2 size={18} className="text-[#355746]" />
                        <h4 className="text-sm font-semibold text-[#355746]">
                          Creator referral tracking
                        </h4>
                      </div>

                      {referral ? (
                        <div className="mt-4 space-y-4">
                          <div>
                            <p className="text-xs font-medium uppercase tracking-wide text-[#829084]">
                              Referral code
                            </p>
                            <p className="mt-1 font-mono text-sm font-semibold tracking-wide text-[#355746]">
                              {referral.referral_code}
                            </p>
                          </div>

                          <div>
                            <p className="text-xs font-medium uppercase tracking-wide text-[#829084]">
                              Referral link
                            </p>

                            <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                              <div className="min-w-0 flex-1 break-all rounded-lg border border-[#e2e8df] bg-white px-3 py-2.5 text-xs text-[#526459]">
                                {`${window.location.origin}/auth?ref=${encodeURIComponent(referral.referral_code)}`}
                              </div>

                              <button
                                type="button"
                                onClick={() =>
                                  void copyReferralLink(referral.referral_code)
                                }
                                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#355746] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#294536]"
                              >
                                {copiedReferralCode === referral.referral_code ? (
                                  <>
                                    <Check size={15} />
                                    Copied
                                  </>
                                ) : (
                                  <>
                                    <Copy size={15} />
                                    Copy link
                                  </>
                                )}
                              </button>
                            </div>
                          </div>

                          <div className="grid gap-3 sm:grid-cols-2">
                            <div className="rounded-lg border border-[#e2e8df] bg-white p-4">
                              <div className="flex items-center gap-2 text-xs text-[#718477]">
                                <MousePointerClick size={16} />
                                Recorded clicks
                              </div>
                              <p className="mt-2 text-2xl font-semibold text-[#355746]">
                                {Number(referral.recorded_clicks) || 0}
                              </p>
                            </div>

                            <div className="rounded-lg border border-[#e2e8df] bg-white p-4">
                              <div className="flex items-center gap-2 text-xs text-[#718477]">
                                <UserPlus size={16} />
                                Attributed registrations
                              </div>
                              <p className="mt-2 text-2xl font-semibold text-[#355746]">
                                {Number(referral.attributed_registrations) || 0}
                              </p>
                            </div>
                          </div>

                          <p className="text-xs leading-5 text-[#829084]">
                            Registrations are attributed to this creator through
                            their referral link. Commission is based on actual
                            eligible paid revenue, not clicks or free registrations.
                          </p>
                        </div>
                      ) : (
                        <p className="mt-3 text-xs leading-5 text-[#829084]">
                          No referral code is currently available for this
                          application. Approved creators should have an active
                          referral code.
                        </p>
                      )}
                    </div>

                    {/* Complimentary app access */}
                    <div className="rounded-xl border border-[#dce6dc] bg-[#f8faf6] p-4">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <p className="flex items-center gap-2 text-sm font-semibold text-[#355746]">
                            <Gift size={17} />
                            Complimentary app access
                          </p>

                          <p className="mt-1 text-xs leading-5 text-[#718477]">
                            {accessActive
                              ? 'This creator currently has complimentary access to the paid programme and recorded audio.'
                              : application.status !== 'approved'
                                ? 'Approve this application before granting complimentary access.'
                                : 'Grant access to the full paid programme and recorded audio.'}
                          </p>

                          {accessActive && access?.granted_at && (
                            <p className="mt-1 text-xs text-[#718477]">
                              Granted: {formatDate(access.granted_at)}
                            </p>
                          )}

                          {application.status === 'approved' && !accessActive && (
                            <p className="mt-1 text-xs text-[#718477]">
                              The creator must have registered using the email address on their application.
                            </p>
                          )}
                        </div>

                        {accessActive ? (
                          <div className="flex flex-col gap-2 sm:items-end">
                            <span className="inline-flex items-center gap-2 rounded-lg bg-[#edf5ed] px-3 py-2 text-sm font-medium text-[#355746]">
                              <CheckCircle2 size={15} />
                              Access active
                            </span>

                            <button
                              type="button"
                              onClick={() =>
                                void changeCreatorAccess(application, false)
                              }
                              disabled={isUpdating}
                              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#e5d8d4] bg-white px-4 py-2.5 text-sm font-medium text-[#8b4940] hover:bg-[#fbf1ee] disabled:opacity-50"
                            >
                              {isUpdating ? (
                                <RefreshCw
                                  size={15}
                                  className="animate-spin"
                                />
                              ) : (
                                <LockKeyhole size={15} />
                              )}
                              Revoke access
                            </button>
                          </div>
                        ) : application.status === 'approved' ? (
                          <button
                            type="button"
                            onClick={() =>
                              void changeCreatorAccess(application, true)
                            }
                            disabled={isUpdating}
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#355746] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#294536] disabled:opacity-50"
                          >
                            {isUpdating ? (
                              <RefreshCw
                                size={15}
                                className="animate-spin"
                              />
                            ) : (
                              <Gift size={15} />
                            )}
                            Grant complimentary access
                          </button>
                        ) : null}
                      </div>
                    </div>

                    <p className="break-all text-xs text-[#a0aaa0]">
                      Application reference: {application.id}
                    </p>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <div className="flex items-start gap-3 rounded-xl border border-[#e2e8df] bg-[#f0f4ef] p-4 text-xs leading-5 text-[#627669]">
          <ShieldCheck size={17} className="mt-0.5 shrink-0" />
          Only authorised Mind Reliever administrators can view and manage
          creator applications, referral statistics and complimentary access.
          Complimentary access remains active until manually revoked.
        </div>
      </div>
    </main>
  );
}
