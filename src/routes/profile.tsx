
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  Bell,
  Building2,
  ChevronDown,
  Download,
  FileText,
  HelpCircle,
  Info,
  LockKeyhole,
  LogOut,
  Mail,
  RotateCcw,
  ShieldCheck,
  Trash2,
  UserRound,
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

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Profile and settings · Mind Reliever" },
      {
        name: "description",
        content:
          "Manage your local Mind Reliever profile, preferences, programme, privacy, and saved data.",
      },
      { property: "og:title", content: "Profile and settings · Mind Reliever" },
      {
        property: "og:description",
        content:
          "Your local profile, programme status, privacy controls, and wellbeing preferences.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ProfilePage,
});

function ProfilePage() {
  const {
    state,
    updateProfile,
    updatePreferences,
    restartProgramme,
    clearData,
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

  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader
        eyebrow="Profile and settings"
        title="Make this space your own."
        description="Your profile and preferences are stored locally in this browser. No account, cloud backup, or cross-device sync is connected."
        action={
          <Badge className="py-2">
            <LockKeyhole className="size-3.5" />
            Local and private
          </Badge>
        }
      />

      <div className="grid gap-5 md:grid-cols-[1fr_0.72fr]">
        <Card className="p-6">
          <div className="flex items-center gap-3">
            <UserRound className="size-5 text-primary" />
            <h2 className="font-display text-2xl">Your local profile</h2>
          </div>

          <div className="mt-5 grid gap-4">
            <div>
              <label htmlFor="profile-name" className="text-xs font-bold">
                Display name
              </label>
              <input
                id="profile-name"
                className="input-calm mt-2 text-sm"
                value={name}
                maxLength={60}
                onChange={(event) => setName(event.target.value)}
              />
            </div>

            <div>
              <label htmlFor="profile-email" className="text-xs font-bold">
                Email{" "}
                <span className="font-normal text-muted-foreground">
                  Optional, stored only here
                </span>
              </label>
              <input
                id="profile-email"
                type="email"
                className="input-calm mt-2 text-sm"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>
          </div>

          <Button
            className="mt-5"
            onClick={() => {
              if (!name.trim()) {
                toast("Please add a display name.");
                return;
              }

              updateProfile({
                name: name.trim(),
                email: email.trim(),
              });

              toast.success("Profile updated on this device.");
            }}
          >
            Save profile
          </Button>
        </Card>

        <Card className="bg-secondary/55 p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl">Programme</h2>
            <Badge className="bg-card">
              {state.completedDays.length}/15 days
            </Badge>
          </div>

          <p className="mt-5 font-display text-5xl text-primary">
            {Math.round((state.completedDays.length / 15) * 100)}%
          </p>

          <ProgressBar
            value={(state.completedDays.length / 15) * 100}
            label="Programme completion"
            className="mt-4"
          />

          <p className="mt-3 text-xs leading-5 text-muted-foreground">
            {state.programmeHistory.length} earlier attempt
            {state.programmeHistory.length === 1 ? "" : "s"} preserved.
            Restarting never removes old activity or reflections.
          </p>

          <Button
            variant="outline"
            className="mt-5 w-full"
            onClick={() => setRestartOpen(true)}
          >
            <RotateCcw />
            Restart programme
          </Button>
        </Card>
      </div>

      <Card className="mt-5 p-6">
        <div className="flex items-center gap-3">
          <Bell className="size-5 text-primary" />
          <h2 className="font-display text-2xl">Preferences</h2>
        </div>

        <div className="mt-4 divide-y divide-border/70">
          <SettingToggle
            title="Daily reminder preference"
            description="Save your preferred reminder setting. Notifications are not scheduled in this browser version."
            checked={state.preferences.notifications}
            onChange={(checked) =>
              updatePreferences({ notifications: checked })
            }
          />

          {state.preferences.notifications && (
            <div className="flex items-center justify-between gap-4 py-4">
              <label htmlFor="reminder-time" className="text-sm font-semibold">
                Preferred reminder time
              </label>
              <input
                id="reminder-time"
                type="time"
                value={state.preferences.reminderTime}
                onChange={(event) =>
                  updatePreferences({ reminderTime: event.target.value })
                }
                className="input-calm w-32 text-sm"
              />
            </div>
          )}

          <SettingToggle
            title="Weekly reflection preference"
            description="Remember that you would like a weekly reflection prompt when reminders become available."
            checked={state.preferences.weeklySummary}
            onChange={(checked) =>
              updatePreferences({ weeklySummary: checked })
            }
          />

          <SettingToggle
            title="Gentle motion"
            description="Keep smooth transitions and breathing animation. Your device's reduced-motion setting is always respected."
            checked={state.preferences.gentleMotion}
            onChange={(checked) =>
              updatePreferences({ gentleMotion: checked })
            }
          />
        </div>
      </Card>

      <Card className="mt-5 p-6">
        <SectionHeading
          title="Subscription"
          description="Your local version currently uses the Free plan."
        />

        <div className="flex flex-col gap-4 rounded-xl bg-sand/50 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Badge className="bg-card">Free · £0</Badge>
            <p className="mt-3 text-xs leading-5 text-muted-foreground">
              Programme guidance, daily check-ins, and practical tools are
              available. Payments and subscriptions are not currently
              connected.
            </p>
          </div>

          <Button asChild variant="outline">
            <Link to="/subscription">
              View plans
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </Card>

      <Card className="mt-5 divide-y divide-border/70 px-6">
        <SettingsDetail
          icon={<Building2 />}
          title="Company information"
        >
          <div className="space-y-2">
            <p className="font-semibold text-foreground">
              Mind Reliever is a trading name of Leadsopedia Limited.
            </p>
            <p>Company number: 13145058</p>
            <p>
              Registered office: Suite 9, 2 Bicycle Mews, London SW4 6FE.
            </p>
          </div>
        </SettingsDetail>

        <SettingsDetail
          icon={<ShieldCheck />}
          title="Privacy information"
        >
          <p>
            Mind Reliever stores your assessment responses, scores, check-ins,
            programme state, and reflections in this browser's local storage.
            They are not included in public URLs and are not transmitted to a
            server by this version. Clearing browser storage may remove them,
            so use the export control for a manual copy.
          </p>
        </SettingsDetail>

        <SettingsDetail
          icon={<FileText />}
          title="Terms and conditions"
        >
          <p>
            Mind Reliever provides general wellbeing education and self-guided
            exercises for adults. Use the app voluntarily and within your
            comfort. Breathing and relaxation practices are not suitable for
            forcing or straining. Prices shown in the plan preview are not
            live offers while payments remain disconnected.
          </p>
        </SettingsDetail>

        <SettingsDetail
          icon={<Info />}
          title="Wellbeing disclaimer"
        >
          <p>
            Mind Reliever does not diagnose, cure, or treat anxiety disorders
            and does not replace personalised professional care. If distress
            is persistent, worsening, or affecting daily life, consider
            speaking with a qualified health professional. If you feel unsafe
            or at risk of harming yourself or someone else, seek urgent local
            help.
          </p>
        </SettingsDetail>

        <SettingsDetail
          icon={<HelpCircle />}
          title="Help and support"
        >
          <div className="space-y-3">
            <p>
              Lessons unlock in order, and completed lessons remain available
              to review. You can update your check-in on the same day, export
              your local data, and restart the programme without intentionally
              removing your previous history.
            </p>

            <p>
              For support enquiries, contact:
            </p>

            <a
              href="mailto:support@mindreliever.com"
              className="inline-flex items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline"
            >
              <Mail className="size-4" />
              support@mindreliever.com
            </a>
          </div>
        </SettingsDetail>
      </Card>

      <Card className="mt-5 p-6">
        <h2 className="font-display text-2xl">Data management</h2>
        <p className="mt-2 text-xs leading-5 text-muted-foreground">
          Export a JSON copy of your local data, or erase wellbeing activity
          while keeping your display name and email.
        </p>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <Button variant="outline" onClick={exportData}>
            <Download />
            Export my data
          </Button>

          <Button
            variant="ghost"
            className="text-destructive"
            onClick={() => setClearOpen(true)}
          >
            <Trash2 />
            Clear wellbeing data
          </Button>
        </div>
      </Card>

      <button
        onClick={() =>
          toast(
            "You are using a local profile. There is no online account to sign out of."
          )
        }
        className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl text-xs font-bold text-muted-foreground hover:bg-secondary/60"
      >
        <LogOut className="size-4" />
        Sign out
        <span className="font-normal">
          · no online account connected
        </span>
      </button>

      <Modal
        open={restartOpen}
        onOpenChange={setRestartOpen}
        title="Restart the 15-day programme?"
        description="This begins a new attempt from Day 1. Your completed days, activity history, assessments, check-ins, and previous reflections are preserved."
      >
        <div className="rounded-xl bg-secondary/55 p-4 text-xs leading-5 text-secondary-foreground">
          Current progress: {state.completedDays.length}/15 days. Previous
          attempts: {state.programmeHistory.length}.
        </div>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button
            variant="outline"
            onClick={() => setRestartOpen(false)}
          >
            Keep current attempt
          </Button>

          <Button
            onClick={() => {
              restartProgramme();
              setRestartOpen(false);
              toast.success(
                "A new programme attempt has begun. Your history is preserved."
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

      <Modal
        open={clearOpen}
        onOpenChange={setClearOpen}
        title="Clear your wellbeing data?"
        description="This permanently removes programme history, activity, check-ins, assessments, and reflections from this browser. Your display name and email remain."
      >
        <p className="text-xs leading-5 text-muted-foreground">
          Export your data first if you may want a copy later. This action
          cannot be undone.
        </p>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button
            variant="outline"
            onClick={() => setClearOpen(false)}
          >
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
    <div className="flex items-center justify-between gap-4 py-4">
      <div>
        <h3 className="text-sm font-semibold">{title}</h3>
        <p className="mt-1 max-w-xl text-[11px] leading-5 text-muted-foreground">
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
          checked ? "bg-primary" : "bg-border"
        }`}
      >
        <span
          className={`absolute top-1 size-5 rounded-full bg-card shadow-soft transition-transform ${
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
    <details className="group py-4">
      <summary className="flex min-h-10 cursor-pointer list-none items-center gap-3 text-sm font-bold">
        <span className="text-primary [&_svg]:size-4">{icon}</span>
        <span className="flex-1">{title}</span>
        <ChevronDown className="size-4 text-muted-foreground transition-transform group-open:rotate-180" />
      </summary>

      <div className="pb-2 pl-7 pt-2 text-xs leading-6 text-muted-foreground">
        {children}
      </div>
    </details>
  );
}
