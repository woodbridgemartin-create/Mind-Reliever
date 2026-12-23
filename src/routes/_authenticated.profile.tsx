

import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  CalendarDays,
  ChevronDown,
  Clock,
  Download,
  FileText,
  HelpCircle,
  Info,
  Loader2,
  LockKeyhole,
  Mail,
  MessageSquare,
  RefreshCw,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  Badge,
  Button,
  Card,
  Modal,
  PageHeader,
  ProgressBar,
  SectionHeading,
} from "@/components/ui";
import { getStoredStateForExport, useWellbeing } from "@/state/wellbeing";
import { useAccount } from "@/state/account";
import { AccountPanel } from "@/components/account-panel";
import {
  getSupportReplies,
  sendSupportReply,
} from "@/lib/account/support.functions";
import { getProgrammeDuration } from "@/data/programmes";
import type { ProgrammeId } from "@/data/programmes";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/profile")({
  head: () => ({
    meta: [
      { title: "Profile and settings · Mind Reliever" },
      {
        name: "description",
        content:
          "Manage your Mind Reliever profile, preferences, programme and personal data.",
      },
      { property: "og:title", content: "Profile and settings · Mind Reliever" },
      {
        property: "og:description",
        content: "Your personal space, preferences and wellbeing settings.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ProfilePage,
});

const programmeLabels: Record<ProgrammeId, string> = {
  "30-day": "30-day programme",
  "90-day": "90-day programme",
  "365-day": "365-day programme",
};

function ProfilePage() {
  const account = useAccount();
  const [saving, setSaving] = useState(false);

  const {
    state,
    updateProfile,
    updatePreferences,
    restartProgramme,
    clearData,
    setActiveProgramme,
  } = useWellbeing();

  const navigate = useNavigate();

  const [name, setName] = useState(state.profile.name);
  const [email, setEmail] = useState(state.profile.email);
  const [restartOpen, setRestartOpen] = useState(false);
  const [clearOpen, setClearOpen] = useState(false);

  useEffect(() => {
    setName(state.profile.name);
    setEmail(state.profile.email);
  }, [state.profile.name, state.profile.email]);

  const activeProgrammeId: ProgrammeId =
    state.activeProgrammeId ?? "30-day";

  const programmeDuration = getProgrammeDuration(activeProgrammeId);

  const activeProgrammeProgress =
    state.programmeProgress?.[activeProgrammeId];

  const completedDays =
    activeProgrammeProgress?.completedDays ??
    (activeProgrammeId === "30-day" ? state.completedDays : []);

  const completion = Math.min(
    100,
    Math.round((completedDays.length / programmeDuration) * 100),
  );

  const initials = name.trim()
    ? name.trim().charAt(0).toUpperCase()
    : "M";

  const programmeOptions: ProgrammeId[] = [
    "30-day",
    "90-day",
    "365-day",
  ];

  function getProgrammeCompletedCount(programmeId: ProgrammeId) {
    return (
      state.programmeProgress?.[programmeId]?.completedDays.length ??
      (programmeId === "30-day" ? state.completedDays.length : 0)
    );
  }

  function exportData() {
    const blob = new Blob([getStoredStateForExport()], {
      type: "application/json",
    });

    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = `mind-reliever-data-${new Date().toISOString().slice(0, 10)}.json`;
    anchor.click();

    URL.revokeObjectURL(url);
    toast.success("Your private data export has been prepared.");
  }

  async function saveProfile() {
    if (!name.trim()) {
      toast("Please add a display name.");
      return;
    }

    setSaving(true);

    try {
      await updateProfile({
        name: name.trim(),
        email: email.trim(),
      });

      toast.success(
        account.user
          ? "Profile saved to your account."
          : "Profile updated on this device.",
      );
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Profile could not be saved.",
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-10">
      <PageHeader
        eyebrow="YOUR PERSONAL SPACE"
        title="Profile and settings"
        description="A space to manage your details, preferences and progress."
      />

      <AccountPanel />

      {/* Profile overview */}
      <Card className="relative overflow-hidden rounded-3xl border border-[#DDE5D8] bg-[#FAF9F4] p-6 shadow-[0_6px_24px_rgba(41,75,50,0.05)] sm:p-8">
        <div className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full bg-[#D5E5C9]/40 blur-3xl" />

        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-[#294B32] text-2xl font-bold text-white shadow-sm">
              {initials}
            </div>

            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#788578]">
                Your profile
              </p>
              <h2 className="mt-1 truncate font-display text-2xl font-semibold text-[#344238]">
                {state.profile.name || "Welcome"}
              </h2>
              <p className="mt-1 truncate text-sm text-[#788578]">
                {state.profile.email || "Your personal wellbeing space"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Badge className="gap-1.5 border border-[#D5E2D1] bg-[#E8EFE5] px-3 py-2 text-[#34543A]">
              <LockKeyhole className="size-3.5" />
              {account.user
                ? "Account name · device wellbeing data"
                : "Stored on this device"}
            </Badge>
          </div>
        </div>

        <div className="relative mt-7 grid gap-4 border-t border-[#E2E8DE] pt-6 sm:grid-cols-3">
          <OverviewStat
            icon={<CalendarDays />}
            label="Active programme"
            value={`${programmeDuration} days`}
          />
          <OverviewStat
            icon={<Activity />}
            label="Completed"
            value={`${completedDays.length} days`}
          />
          <OverviewStat
            icon={<Sparkles />}
            label="Progress"
            value={`${completion}%`}
          />
        </div>
      </Card>

      {/* Main profile and programme */}
      <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        <Card className="rounded-2xl border border-[#DDE5D8] bg-[#FAF9F4] p-6 shadow-[0_4px_16px_rgba(41,75,50,0.04)] sm:p-7">
          <SectionHeading
            title="Personal details"
            description="Keep your profile details up to date."
          />

          <div className="mt-6 space-y-5">
            <div>
              <label
                htmlFor="profile-name"
                className="text-sm font-semibold text-[#344238]"
              >
                Display name
              </label>
              <input
                id="profile-name"
                className="input-calm mt-2 min-h-12 rounded-xl border border-[#D8E2D4] bg-[#F5F3EA] text-[#344238] placeholder:text-[#879185] focus:border-[#789675] focus:ring-[#789675]/20"
                value={name}
                maxLength={60}
                onChange={(event) => setName(event.target.value)}
                placeholder="Your name"
              />
            </div>

            <div>
              <label
                htmlFor="profile-email"
                className="text-sm font-semibold text-[#344238]"
              >
                Email address
                <span className="ml-2 text-xs font-normal text-[#788578]">
                  {account.user ? "Account email" : "Optional"}
                </span>
              </label>
              <input
                id="profile-email"
                type="email"
                className="input-calm mt-2 min-h-12 rounded-xl border border-[#D8E2D4] bg-[#F5F3EA] text-[#344238] placeholder:text-[#879185] focus:border-[#789675] focus:ring-[#789675]/20"
                placeholder="you@example.com"
                value={email}
                disabled={Boolean(account.user)}
                onChange={(event) => setEmail(event.target.value)}
              />
              <p className="mt-2 text-xs leading-5 text-[#788578]">
                {account.user
                  ? "Your verified sign-in email. Email changes are not available here yet."
                  : "Stored locally on this device. It is not used for account sign-in."}
              </p>
            </div>

            <Button
              onClick={() => void saveProfile()}
              disabled={
                saving ||
                account.loading ||
                Boolean(account.user && !account.profile)
              }
            >
              {saving ? "Saving…" : "Save changes"}
              <ArrowRight />
            </Button>
          </div>
        </Card>

        <Card className="overflow-hidden rounded-2xl border border-[#D5E2D1] bg-gradient-to-br from-[#E8EFE5] to-[#F5F3EA] p-6 shadow-[0_4px_16px_rgba(41,75,50,0.04)] sm:p-7">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <div className="flex size-9 items-center justify-center rounded-xl bg-[#294B32] text-white">
                <Activity className="size-4" />
              </div>
              <h2 className="font-display text-xl font-semibold text-[#344238]">
                Your programme
              </h2>
            </div>

            <Badge className="border border-[#D5E2D1] bg-[#FAF9F4] text-[#34543A]">
              {completedDays.length}/{programmeDuration}
            </Badge>
          </div>

          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#788578]">
              Currently selected
            </p>
            <p className="mt-1 text-lg font-semibold text-[#344238]">
              {programmeLabels[activeProgrammeId]}
            </p>
          </div>

          <div className="mt-5 flex items-end gap-2">
            <span className="font-display text-5xl font-semibold tracking-tight text-[#294B32]">
              {completion}%
            </span>
            <span className="pb-2 text-xs text-[#788578]">completed</span>
          </div>

          <ProgressBar
            value={completion}
            label="Programme completion"
            className="mt-4"
          />

          <div className="mt-6 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#788578]">
              Your programme progress
            </p>

            {programmeOptions.map((programmeId) => {
              const duration = getProgrammeDuration(programmeId);
              const count = getProgrammeCompletedCount(programmeId);
              const percentage = Math.min(
                100,
                Math.round((count / duration) * 100),
              );
              const selected = activeProgrammeId === programmeId;

              return (
                <button
                  key={programmeId}
                  type="button"
                  onClick={() => setActiveProgramme(programmeId)}
                  className={`w-full rounded-xl border p-3 text-left transition-colors ${
                    selected
                      ? "border-[#789675] bg-[#E8EFE5]"
                      : "border-[#D5E2D1] bg-[#FAF9F4] hover:bg-[#F5F3EA]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold text-[#344238]">
                      {programmeLabels[programmeId]}
                    </span>
                    <span className="text-xs font-semibold tabular-nums text-[#456A49]">
                      {count}/{duration}
                    </span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#DDE5D8]">
                    <div
                      className="h-full rounded-full bg-[#456A49] transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <p className="mt-1.5 text-right text-[10px] text-[#788578]">
                    {selected ? "Currently selected" : "Select programme"}
                  </p>
                </button>
              );
            })}
          </div>

          <p className="mt-5 text-sm leading-6 text-[#68786A]">
            Every step counts. Continue at your own pace and return to previous
            lessons whenever you need them.
          </p>

          <div className="mt-5 rounded-xl border border-[#D5E2D1] bg-[#FAF9F4]/80 p-4">
            <p className="text-xs text-[#788578]">
              Previous programme attempts
            </p>
            <p className="mt-1 text-xl font-semibold text-[#344238]">
              {state.programmeHistory.length}
            </p>
            <p className="mt-1 text-xs leading-5 text-[#788578]">
              Your previous activity and reflections are preserved when you restart.
            </p>
          </div>

          <Button
            variant="outline"
            className="mt-5 w-full border-[#B8CBB4] bg-[#FAF9F4] text-[#34543A] hover:bg-[#DCE8D8]"
            onClick={() => setRestartOpen(true)}
          >
            <RotateCcw />
            Restart this programme
          </Button>

          <Link
            to="/programme"
            className="mt-4 inline-flex w-full items-center justify-center gap-2 text-sm font-semibold text-[#456A49] hover:underline"
          >
            Open programme library
            <ArrowRight className="size-4" />
          </Link>
        </Card>
      </div>

      {/* Preferences */}
      <Card className="rounded-2xl border border-[#DDE5D8] bg-[#FAF9F4] p-6 shadow-[0_4px_16px_rgba(41,75,50,0.04)] sm:p-7">
        <SectionHeading
          title="Preferences"
          description="Choose how you would like Mind Reliever to feel and work."
        />

        <div className="mt-5 divide-y divide-[#E2E8DE]">
          <SettingToggle
            title="Daily reminder preference"
            description="Save your preferred reminder setting. Notifications are not currently scheduled in this browser version."
            checked={state.preferences.notifications}
            onChange={(checked) =>
              updatePreferences({ notifications: checked })
            }
          />

          {state.preferences.notifications && (
            <div className="flex items-center justify-between gap-4 py-5">
              <div>
                <h3 className="text-sm font-semibold text-[#344238]">
                  Preferred reminder time
                </h3>
                <p className="mt-1 text-xs text-[#788578]">
                  Your preferred time for a daily reminder.
                </p>
              </div>
              <input
                id="reminder-time"
                type="time"
                aria-label="Preferred reminder time"
                value={state.preferences.reminderTime}
                onChange={(event) =>
                  updatePreferences({ reminderTime: event.target.value })
                }
                className="input-calm w-32 border border-[#D8E2D4] bg-[#F5F3EA] text-sm text-[#344238]"
              />
            </div>
          )}

          <SettingToggle
            title="Weekly reflection preference"
            description="Save your preference for a weekly reflection prompt when reminders become available."
            checked={state.preferences.weeklySummary}
            onChange={(checked) =>
              updatePreferences({ weeklySummary: checked })
            }
          />

          <SettingToggle
            title="Gentle motion"
            description="Use smooth transitions and breathing animations. Your device's reduced-motion setting is always respected."
            checked={state.preferences.gentleMotion}
            onChange={(checked) =>
              updatePreferences({ gentleMotion: checked })
            }
          />

          <SettingToggle
            title="Daily Welcome"
            description="Hear a warm, spoken greeting when you first open Mind Reliever each day. You can switch this off whenever you like."
            checked={state.preferences.dailyWelcome}
            onChange={(checked) =>
              updatePreferences({ dailyWelcome: checked })
            }
          />
        </div>
      </Card>

      {/* Membership - unchanged */}
      <Card className="overflow-hidden rounded-2xl border border-[#D5E2D1] bg-[#FAF9F4] p-6 shadow-[0_4px_16px_rgba(41,75,50,0.04)] sm:p-7">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#E8EFE5] text-[#456A49]">
              <Sparkles className="size-5" />
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold text-[#344238]">
                Membership
              </h2>
              <p className="mt-1 text-sm text-[#788578]">
                Explore Mind Reliever membership options.
              </p>
              <div className="mt-3">
                <Badge className="border border-[#E5D8CD] bg-[#F3EAE2] text-[#956B52]">
                  Subscription not connected
                </Badge>
              </div>
            </div>
          </div>

          <Button
            asChild
            variant="outline"
            className="border-[#B8CBB4] bg-[#FAF9F4] text-[#34543A] hover:bg-[#E8EFE5]"
          >
            <Link to="/subscription">
              View plans
              <ArrowRight />
            </Link>
          </Button>
        </div>

        <div className="mt-5 rounded-xl border border-[#E2E8DE] bg-[#F5F3EA] p-4">
          <p className="text-xs leading-5 text-[#788578]">
            Membership plans and payments are not yet connected in this version.
            No subscription or payment will be taken through this screen.
          </p>
        </div>
      </Card>

      {/* Information and support */}
      <Card className="rounded-2xl border border-[#DDE5D8] bg-[#FAF9F4] px-5 py-2 shadow-[0_4px_16px_rgba(41,75,50,0.04)] sm:px-7">
        <div className="border-b border-[#E2E8DE] py-5">
          <h2 className="font-display text-xl font-semibold text-[#344238]">
            Information and support
          </h2>
          <p className="mt-1 text-sm text-[#788578]">
            Important information about your app and personal data.
          </p>
        </div>

        <SettingsDetail icon={<FileText />} title="Company information">
          <div className="space-y-2">
            <p className="font-semibold text-[#344238]">
              Mind Reliever is a trading name of Leadsopedia Limited.
            </p>
            <p>Company number: 13145058</p>
            <p>Registered office: Suite 9, 2 Bicycle Mews, London SW4 6FE.</p>
          </div>
        </SettingsDetail>

        <SettingsDetail icon={<ShieldCheck />} title="Privacy information">
          <p>
            Mind Reliever stores your assessment responses, scores, check-ins,
            programme state, and reflections in this browser's local storage.
            They are not included in public URLs and are not transmitted to a
            server by this version. Clearing browser storage may remove them,
            so use the export control for a manual copy.
          </p>
          <p className="mt-3">
            <Link
              to="/privacy"
              className="font-semibold text-[#456A49] underline-offset-4 hover:underline"
            >
              Read the Privacy Policy <ArrowRight className="inline size-3.5" />
            </Link>
          </p>
        </SettingsDetail>

        <SettingsDetail icon={<FileText />} title="Terms and conditions">
          <p>
            Mind Reliever provides general wellbeing education and self-guided
            exercises for adults. Use the app voluntarily and within your
            comfort. Breathing and relaxation practices are not suitable for
            forcing or straining. Prices shown in the plan preview are not live
            offers while payments remain disconnected.
          </p>
          <p className="mt-3">
            <Link
              to="/terms"
              className="font-semibold text-[#456A49] underline-offset-4 hover:underline"
            >
              Read the Terms and Conditions <ArrowRight className="inline size-3.5" />
            </Link>
          </p>
        </SettingsDetail>

        <SettingsDetail icon={<Info />} title="Wellbeing disclaimer">
          <p>
            Mind Reliever does not diagnose, cure, or treat anxiety disorders
            and does not replace personalised professional care. If distress
            is persistent, worsening, or affecting daily life, consider
            speaking with a qualified health professional. If you feel unsafe
            or at risk of harming yourself or someone else, seek urgent local
            help.
          </p>
          <p className="mt-3">
            <Link
              to="/disclaimer"
              className="font-semibold text-[#456A49] underline-offset-4 hover:underline"
            >
              Read the full disclaimer <ArrowRight className="inline size-3.5" />
            </Link>
          </p>
        </SettingsDetail>

        <SettingsDetail icon={<HelpCircle />} title="Help and support">
          <div className="space-y-4">
            <p>
              Need help with your account, membership or programme? You can
              contact our support team and follow your requests directly from here.
            </p>

            <SupportRequestsPanel />

            <div className="border-t border-[#E2E8DE] pt-4">
              <p className="font-semibold text-[#344238}">
                Need to send a new enquiry?
              </p>
              <Link
                to="/support"
                className="mt-2 inline-flex items-center gap-2 font-semibold text-[#456A49] underline-offset-4 hover:underline"
              >
                Submit a support request
                <ArrowRight className="size-3.5" />
              </Link>

              <p className="mt-3">You can also email our support team:</p>
              <a
                href="mailto:support@mindreliever.com"
                className="mt-2 inline-flex items-center gap-2 font-semibold text-[#456A49] underline-offset-4 hover:underline"
              >
                <Mail className="size-4" />
                support@mindreliever.com
              </a>

              <p className="mt-3">
                <Link
                  to="/contact"
                  className="font-semibold text-[#456A49] underline-offset-4 hover:underline"
                >
                  Contact us <ArrowRight className="inline size-3.5" />
                </Link>
              </p>
            </div>
          </div>
        </SettingsDetail>
      </Card>

      {/* Data management */}
      <Card className="rounded-2xl border border-[#DDE5D8] bg-[#FAF9F4] p-6 shadow-[0_4px_16px_rgba(41,75,50,0.04)] sm:p-7">
        <div className="flex items-start gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#E8EFE5] text-[#456A49]">
            <LockKeyhole className="size-5" />
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold text-[#344238]">
              Your data
            </h2>
            <p className="mt-1 text-sm leading-6 text-[#788578]">
              Take a copy of your personal wellbeing data or clear it from this browser.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-[#DDE5D8] bg-[#F5F3EA] p-4">
            <Download className="size-5 text-[#456A49]" />
            <h3 className="mt-3 text-sm font-semibold text-[#344238]">
              Export your data
            </h3>
            <p className="mt-1 text-xs leading-5 text-[#788578]">
              Download a JSON copy of your locally stored data.
            </p>
            <Button
              variant="outline"
              className="mt-4 w-full border-[#B8CBB4] bg-[#FAF9F4] text-[#34543A] hover:bg-[#E8EFE5]"
              onClick={exportData}
            >
              Export my data
            </Button>
          </div>

          <div className="rounded-xl border border-[#E8D8CE] bg-[#F8F0EA] p-4">
            <Trash2 className="size-5 text-[#A66F54]" />
            <h3 className="mt-3 text-sm font-semibold text-[#344238]">
              Clear wellbeing data
            </h3>
            <p className="mt-1 text-xs leading-5 text-[#788578]">
              Erase your activity and reflections while keeping your profile.
            </p>
            <Button
              variant="outline"
              className="mt-4 w-full border-[#D8BBAA] bg-[#FAF9F4] text-[#956B52] hover:bg-[#F3EAE2]"
              onClick={() => setClearOpen(true)}
            >
              Clear my data
            </Button>
          </div>
        </div>
      </Card>

      {/* Restart confirmation */}
      <Modal
        open={restartOpen}
        onOpenChange={setRestartOpen}
        title={`Restart the ${programmeDuration}-day programme?`}
        description="This begins a new attempt from Day 1 for the selected programme only. Your other programme progress, activity history, assessments, check-ins and previous reflections are preserved."
      >
        <div className="rounded-xl border border-[#D5E2D1] bg-[#E8EFE5] p-4 text-sm leading-6 text-[#456A49]">
          Selected programme: {programmeLabels[activeProgrammeId]}
          <br />
          Current progress: {completedDays.length}/{programmeDuration} days.
          <br />
          Previous attempts: {state.programmeHistory.length}.
        </div>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button variant="outline" onClick={() => setRestartOpen(false)}>
            Keep current attempt
          </Button>
          <Button
            onClick={() => {
              restartProgramme(activeProgrammeId);
              setRestartOpen(false);
              toast.success(
                `${programmeLabels[activeProgrammeId]} restarted. Your other programme progress and history are preserved.`,
              );
              void navigate({
                to: "/programme/$day",
                params: { day: "1" },
              });
            }}
          >
            <RotateCcw />
            Start a new attempt
          </Button>
        </div>
      </Modal>

      {/* Clear data confirmation */}
      <Modal
        open={clearOpen}
        onOpenChange={setClearOpen}
        title="Clear your wellbeing data?"
        description="This permanently removes programme history, activity, check-ins, assessments and reflections from this browser. Your display name and email remain."
      >
        <p className="text-sm leading-6 text-[#788578]">
          Export your data first if you may want a copy later. This action cannot be undone.
        </p>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button variant="outline" onClick={() => setClearOpen(false)}>
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={() => {
              clearData();
              setClearOpen(false);
              toast.success("Wellbeing data cleared from this browser.");
            }}
          >
            <Trash2 />
            Clear my data
          </Button>
        </div>
      </Modal>
    </div>
  );
}

function OverviewStat({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#E8EFE5] text-[#456A49]">
        {icon}
      </div>
      <div>
        <p className="text-xs text-[#788578]">{label}</p>
        <p className="mt-0.5 text-sm font-semibold text-[#344238]">{value}</p>
      </div>
    </div>
  );
}

function SettingToggle({
  title,
  description,
  checked,
  onChange,
}: {
  title: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-5 py-5">
      <div className="min-w-0">
        <h3 className="text-sm font-semibold text-[#344238]">{title}</h3>
        <p className="mt-1 max-w-xl text-xs leading-5 text-[#788578]">
          {description}
        </p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={title}
        onClick={() => onChange(!checked)}
        className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
          checked ? "bg-[#294B32]" : "bg-[#D8E2D4]"
        }`}
      >
        <span
          className={`absolute top-1 size-5 rounded-full bg-white shadow-sm transition-transform ${
            checked ? "translate-x-6" : "translate-x-1"
          }`}
        />
      </button>
    </div>
  );
}

function SettingsDetail({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <details className="group border-b border-[#E2E8DE] py-4 last:border-b-0">
      <summary className="flex min-h-11 cursor-pointer list-none items-center gap-3 text-sm font-semibold text-[#344238]">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#E8EFE5] text-[#456A49] [&_svg]:size-4">
          {icon}
        </span>
        <span className="flex-1">{title}</span>
        <ChevronDown className="size-4 text-[#788578] transition-transform group-open:rotate-180" />
      </summary>
      <div className="pb-2 pl-12 pt-3 text-xs leading-6 text-[#748075]">
        {children}
      </div>
    </details>
  );
}

/* Customer support requests and conversations */

type ProfileSupportStatus = "new" | "in_progress" | "resolved" | "closed";

type ProfileSupportTicket = {
  id: string;
  topic: string;
  subject: string;
  message: string;
  status: ProfileSupportStatus;
  created_at: string;
};

type SupportReply = {
  id: string;
  ticket_id: string;
  sender_id: string;
  sender_role: "admin" | "customer";
  message: string;
  created_at: string;
};

const supportStatusLabels: Record<ProfileSupportStatus, string> = {
  new: "New",
  in_progress: "In progress",
  resolved: "Resolved",
  closed: "Closed",
};

const supportTopicLabels: Record<string, string> = {
  account: "Account and login",
  membership: "Membership and billing",
  technical: "Technical support",
  programme: "Programme and wellbeing",
  other: "Other",
};

function SupportRequestsPanel() {
  const [tickets, setTickets] = useState<ProfileSupportTicket[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [openTicket, setOpenTicket] = useState<string | null>(null);
  const [replies, setReplies] = useState<SupportReply[]>([]);
  const [repliesLoading, setRepliesLoading] = useState(false);
  const [replyText, setReplyText] = useState("");
  const [sending, setSending] = useState(false);
  const [replyError, setReplyError] = useState("");

  async function loadTickets() {
    setLoading(true);
    setError("");

    try {
      const { data: userData, error: userError } =
        await supabase.auth.getUser();

      if (userError || !userData.user) {
        throw new Error("Please sign in to view your support requests.");
      }

      const db = supabase as any;

      const { data, error: queryError } = await db
        .from("support_requests")
        .select("id, topic, subject, message, status, created_at")
        .eq("user_id", userData.user.id)
        .order("created_at", { ascending: false });

      if (queryError) {
        console.error("[Profile Support] Could not load tickets:", queryError);
        throw new Error("Unable to load your support requests.");
      }

      setTickets((data ?? []) as ProfileSupportTicket[]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load your support requests.",
      );
    } finally {
      setLoading(false);
    }
  }

  async function loadReplies(ticketId: string) {
    setRepliesLoading(true);
    setReplyError("");

    try {
      const result = await getSupportReplies({ data: { ticketId } });
      setReplies(result as SupportReply[]);
    } catch (err) {
      console.error("[Profile Support] Could not load replies:", err);
      setReplyError(
        err instanceof Error
          ? err.message
          : "Unable to load this conversation.",
      );
    } finally {
      setRepliesLoading(false);
    }
  }

  async function toggleConversation(ticketId: string) {
    if (openTicket === ticketId) {
      setOpenTicket(null);
      setReplies([]);
      setReplyText("");
      setReplyError("");
      return;
    }

    setOpenTicket(ticketId);
    setReplies([]);
    setReplyText("");
    setReplyError("");
    await loadReplies(ticketId);
  }

  async function refreshConversation() {
    await loadTickets();
    if (openTicket) await loadReplies(openTicket);
  }

  async function handleSendReply() {
    const message = replyText.trim();
    if (!openTicket || !message || sending) return;

    setSending(true);
    setReplyError("");

    try {
      await sendSupportReply({ data: { ticketId: openTicket, message } });
      setReplyText("");
      await loadReplies(openTicket);
      await loadTickets();
      toast.success("Your reply has been sent.");
    } catch (err) {
      console.error("[Profile Support] Could not send reply:", err);
      setReplyError(
        err instanceof Error
          ? err.message
          : "Your reply could not be sent. Please try again.",
      );
    } finally {
      setSending(false);
    }
  }

  useEffect(() => {
    void loadTickets();
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-semibold text-[#344238]">
            Your support requests
          </h3>
          <p className="mt-1 text-xs text-[#788578]">
            View your messages and replies from our support team.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void refreshConversation()}
          disabled={loading || repliesLoading}
          className="inline-flex items-center gap-2 rounded-lg border border-[#D8E2D4] bg-[#F5F3EA] px-3 py-2 text-xs font-semibold text-[#456A49] hover:bg-[#E8EFE5] disabled:opacity-50"
        >
          <RefreshCw
            className={`size-3.5 ${
              loading || repliesLoading ? "animate-spin" : ""
            }`}
          />
          Refresh
        </button>
      </div>

      {loading ? (
        <div className="flex items-center gap-2 rounded-xl border border-[#DDE5D8] p-4 text-sm text-[#788578]">
          <Loader2 className="size-4 animate-spin" />
          Loading your requests...
        </div>
      ) : error ? (
        <div className="rounded-xl border border-[#E8D8CE] bg-[#F8F0EA] p-4 text-sm text-[#956B52]">
          {error}
          <button
            type="button"
            onClick={() => void loadTickets()}
            className="ml-2 font-semibold underline"
          >
            Try again
          </button>
        </div>
      ) : tickets.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#DDE5D8] bg-[#F5F3EA] p-5 text-center">
          <MessageSquare className="mx-auto size-6 text-[#788578]" />
          <p className="mt-2 text-sm font-semibold text-[#344238]">
            No support requests yet
          </p>
          <p className="mt-1 text-xs text-[#788578]">
            Any requests you submit will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {tickets.map((ticket) => {
            const isOpen = openTicket === ticket.id;

            return (
              <div
                key={ticket.id}
                className="overflow-hidden rounded-xl border border-[#DDE5D8] bg-[#F5F3EA]"
              >
                <div className="p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-wide text-[#788578]">
                        {supportTopicLabels[ticket.topic] ?? "Support request"}
                      </p>
                      <h4 className="mt-1 break-words text-sm font-semibold text-[#344238]">
                        {ticket.subject}
                      </h4>
                      <p className="mt-2 flex items-center gap-1.5 text-xs text-[#788578]">
                        <Clock className="size-3" />
                        {new Date(ticket.created_at).toLocaleString("en-GB", {
                          dateStyle: "medium",
                          timeStyle: "short",
                        })}
                      </p>
                    </div>

                    <span className="rounded-full border border-[#D5E2D1] bg-[#E8EFE5] px-3 py-1.5 text-xs font-semibold text-[#456A49]">
                      {supportStatusLabels[ticket.status] ?? "Unknown"}
                    </span>
                  </div>

                  <div className="mt-3 border-t border-[#DDE5D8] pt-3">
                    <p className="text-[10px] text-[#788578]">
                      Reference number
                    </p>
                    <p className="mt-1 break-all font-mono text-[11px] text-[#344238]">
                      {ticket.id}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => void toggleConversation(ticket.id)}
                    className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[#456A49] hover:underline"
                  >
                    <MessageSquare className="size-4" />
                    {isOpen ? "Hide conversation" : "View conversation"}
                  </button>
                </div>

                {isOpen && (
                  <div className="space-y-4 border-t border-[#DDE5D8] bg-[#FAF9F4] p-4">
                    <div>
                      <p className="text-xs font-semibold text-[#344238]">
                        Original message
                      </p>
                      <div className="mt-2 whitespace-pre-wrap rounded-lg border border-[#DDE5D8] bg-white p-3 text-xs leading-6 text-[#566458]">
                        {ticket.message}
                      </div>
                    </div>

                    <div>
                      <h5 className="text-xs font-semibold text-[#344238]">
                        Conversation
                      </h5>

                      {repliesLoading ? (
                        <div className="mt-3 flex items-center gap-2 text-xs text-[#788578]">
                          <Loader2 className="size-4 animate-spin" />
                          Loading replies...
                        </div>
                      ) : replyError ? (
                        <div className="mt-3 rounded-lg border border-[#E8D8CE] bg-[#F8F0EA] p-3 text-xs text-[#956B52]">
                          {replyError}
                          <button
                            type="button"
                            onClick={() => void loadReplies(ticket.id)}
                            className="ml-2 font-semibold underline"
                          >
                            Try again
                          </button>
                        </div>
                      ) : replies.length === 0 ? (
                        <p className="mt-2 rounded-lg border border-dashed border-[#DDE5D8] p-3 text-xs text-[#788578]">
                          No replies yet. Your conversation will appear here
                          when our team responds.
                        </p>
                      ) : (
                        <div className="mt-3 space-y-3">
                          {replies.map((reply) => (
                            <div
                              key={reply.id}
                              className={`rounded-lg border p-3 ${
                                reply.sender_role === "admin"
                                  ? "border-[#D5E2D1] bg-[#E8EFE5]"
                                  : "border-[#DDE5D8] bg-white"
                              }`}
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <p className="text-xs font-semibold text-[#344238]">
                                  {reply.sender_role === "admin"
                                    ? "Mind Reliever support"
                                    : "You"}
                                </p>
                                <p className="text-[10px] text-[#788578]">
                                  {new Date(reply.created_at).toLocaleString(
                                    "en-GB",
                                    {
                                      dateStyle: "medium",
                                      timeStyle: "short",
                                    },
                                  )}
                                </p>
                              </div>
                              <p className="mt-2 whitespace-pre-wrap text-xs leading-6 text-[#566458]">
                                {reply.message}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {ticket.status !== "closed" && (
                      <div className="border-t border-[#DDE5D8] pt-4">
                        <label
                          htmlFor={`support-reply-${ticket.id}`}
                          className="text-xs font-semibold text-[#344238]"
                        >
                          Your reply
                        </label>
                        <textarea
                          id={`support-reply-${ticket.id}`}
                          value={replyText}
                          onChange={(event) =>
                            setReplyText(event.target.value)
                          }
                          maxLength={5000}
                          rows={4}
                          placeholder="Write a message to our support team..."
                          className="input-calm mt-2 w-full resize-y rounded-xl border border-[#D8E2D4] bg-white text-sm text-[#344238]"
                        />
                        <button
                          type="button"
                          onClick={() => void handleSendReply()}
                          disabled={sending || !replyText.trim()}
                          className="mt-3 inline-flex items-center gap-2 rounded-lg bg-[#294B32] px-4 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {sending ? (
                            <Loader2 className="size-4 animate-spin" />
                          ) : (
                            <Send className="size-4" />
                          )}
                          {sending ? "Sending..." : "Send reply"}
                        </button>

                        {replyError && (
                          <p className="mt-2 text-xs text-[#956B52]">
                            {replyError}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

