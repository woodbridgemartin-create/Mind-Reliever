
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  BarChart3,
  BookOpen,
  CalendarCheck2,
  Check,
  ClipboardCheck,
  Clock3,
  Flame,
  PenLine,
  Sparkles,
} from "lucide-react";
import {
  Badge,
  Card,
  EmptyState,
  PageHeader,
  ProgressBar,
  SectionHeading,
} from "@/components/ui";
import {
  activityStreak,
  formatActivityDate,
  isLegacyAssessment,
  weeklyActivity,
} from "@/lib/wellbeing";
import { getProgrammeDuration } from "@/data/programmes";
import type { ProgrammeId } from "@/data/programmes/types";
import { useWellbeing } from "@/state/wellbeing";

export const Route = createFileRoute("/_authenticated/progress")({
  head: () => ({
    meta: [
      { title: "Your progress · Mind Reliever" },
      {
        name: "description",
        content:
          "Genuine programme, exercise, check-in, reflection, and wellbeing score history from your local Mind Reliever activity.",
      },
      { property: "og:title", content: "Your progress · Mind Reliever" },
      {
        property: "og:description",
        content:
          "A meaningful view of your actual wellbeing practices and reflections.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ProgressPage,
});

const moodLabels = {
  low: "Low",
  tender: "Tender",
  steady: "Steady",
  good: "Good",
  bright: "Bright",
};

function ProgressPage() {
  const { state } = useWellbeing();

  const activeProgrammeId: ProgrammeId =
    state.activeProgrammeId ?? "30-day";
  const programmeDuration = getProgrammeDuration(activeProgrammeId);

  const activeProgrammeProgress =
    state.programmeProgress?.[activeProgrammeId];

  const completedDays =
    activeProgrammeProgress?.completedDays ??
    (activeProgrammeId === "30-day" ? state.completedDays : []);

  const completedCount = completedDays.length;
  const isProgrammeComplete = completedCount >= programmeDuration;

  const currentPercent = Math.min(
    100,
    Math.round((completedCount / programmeDuration) * 100),
  );

  const streak = activityStreak(state.activities);
  const week = weeklyActivity(state.activities);
  const maxActivity = Math.max(1, ...week.map((day) => day.count));

  const previousLessons = state.programmeHistory.reduce(
    (sum, attempt) => sum + (attempt.completedDays?.length ?? 0),
    0,
  );

  const totalLessons = previousLessons + completedCount;

  const exerciseSessions = state.activities.filter((item) =>
    ["exercise", "breathing", "relaxation"].includes(item.kind),
  ).length;

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="YOUR JOURNEY"
        title="Notice what you have made room for."
        description="Every number below comes from your saved activity on this device. Progress includes small pauses, honest reflections, and returning after a gap."
        action={
          <Badge className="border border-[#D7E3D2] bg-[#E5EDE1] py-2 text-[#294B32]">
            <Flame className="size-3.5" />
            {streak}-day current streak
          </Badge>
        }
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard
          icon={<BookOpen className="size-5" />}
          value={totalLessons}
          label="Lessons completed"
        />
        <StatCard
          icon={<Sparkles className="size-5" />}
          value={exerciseSessions}
          label="Wellbeing practices"
        />
        <StatCard
          icon={<CalendarCheck2 className="size-5" />}
          value={state.checkIns.length}
          label="Daily check-ins"
        />
        <StatCard
          icon={<ClipboardCheck className="size-5" />}
          value={state.assessments[0]?.score ?? "—"}
          label={
            state.assessments[0] &&
            isLegacyAssessment(state.assessments[0])
              ? "Legacy score · not comparable"
              : "Latest wellbeing score"
          }
        />
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.05fr_0.95fr]">
        <Card className="overflow-hidden border-[#DCE4D8] bg-[#294B32] p-6 text-white shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D6E5D1]">
                YOUR {programmeDuration}-DAY JOURNEY
              </p>
              <h2 className="mt-2 font-display text-2xl">
                Your programme
              </h2>
            </div>
            <div className="flex size-11 items-center justify-center rounded-2xl bg-white/10">
              <BookOpen className="size-5 text-[#E5EDE1]" />
            </div>
          </div>

          <p className="mb-5 text-sm leading-6 text-[#E0E9DC]">
            {isProgrammeComplete
              ? "This attempt is complete. Your next choice is waiting."
              : `${programmeDuration - completedCount} days remain in this attempt.`}
          </p>

          <div className="flex items-end justify-between gap-3">
            <p className="font-display text-5xl text-white">
              {currentPercent}%
            </p>
            <p className="pb-1 text-xs font-semibold text-[#D6E5D1]">
              {completedCount} of {programmeDuration} days
            </p>
          </div>

          <div
            className="mt-4 h-2.5 overflow-hidden rounded-full bg-white/20"
            role="progressbar"
            aria-label="Current programme attempt"
            aria-valuenow={currentPercent}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full rounded-full bg-[#D9E8CF] transition-[width] duration-500"
              style={{ width: `${currentPercent}%` }}
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <ButtonLink
              to={
                isProgrammeComplete
                  ? "/programme/complete"
                  : "/programme"
              }
              light
            >
              {isProgrammeComplete
                ? "View completion choices"
                : "Continue programme"}
            </ButtonLink>

            {state.programmeHistory.length > 0 && (
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-2 text-[10px] font-semibold text-[#E5EDE1]">
                {state.programmeHistory.length} previous attempt
                {state.programmeHistory.length === 1 ? "" : "s"} saved
              </span>
            )}
          </div>
        </Card>

        <Card className="border-[#DCE4D8] bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-start justify-between gap-3">
            <SectionHeading
              title="Your last seven days"
              description="Completed activities per day, including check-ins."
            />
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#E5EDE1] text-[#294B32]">
              <BarChart3 className="size-5" />
            </div>
          </div>

          <div className="flex h-40 items-end justify-between gap-2 border-b border-[#E6EAE2] pb-1">
            {week.map((day) => (
              <div
                key={day.key}
                className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                title={`${day.fullLabel}: ${day.count} activities`}
              >
                <span className="text-[10px] font-bold text-[#294B32]">
                  {day.count || ""}
                </span>

                <div className="flex h-24 w-full max-w-8 items-end overflow-hidden rounded-full bg-[#EDF1E9]">
                  <div
                    className="w-full rounded-full bg-[#789477] transition-[height] duration-500"
                    style={{
                      height: `${(day.count / maxActivity) * 100}%`,
                    }}
                  />
                </div>

                <span className="text-[10px] font-semibold text-[#778278]">
                  {day.label}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-4 text-[10px] leading-4 text-[#778278]">
            Each entry represents an activity recorded in your app. A missed
            day does not erase your progress.
          </p>
        </Card>
      </div>

      <div className="grid gap-7 xl:grid-cols-2">
        <section>
          <SectionHeading
            title="Wellbeing score history"
            description="Snapshots over time, not medical measurements."
          />

          {state.assessments.length === 0 ? (
            <EmptyState
              icon={<BarChart3 />}
              title="No wellbeing scores yet"
              description="Complete the 18-question reflection to establish your first snapshot."
              action={<ButtonLink to="/assessment">Start assessment</ButtonLink>}
            />
          ) : (
            <Card className="divide-y divide-[#E6EAE2] border-[#DCE4D8] bg-white px-5 shadow-sm">
              {state.assessments.slice(0, 5).map((assessment, index) => (
                <div key={assessment.id} className="py-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-[#344238]">
                        {assessment.score}/100{" "}
                        {index === 0 && (
                          <span className="ml-1 text-[10px] font-bold text-[#527452]">
                            Latest
                          </span>
                        )}
                      </p>
                      <p className="mt-1 text-[10px] text-[#778278]">
                        {formatActivityDate(assessment.completedAt)}
                      </p>
                    </div>

                    <span className="font-display text-xl text-[#527452]">
                      {isLegacyAssessment(assessment)
                        ? "Legacy"
                        : assessment.score >= 80
                          ? "Strong"
                          : assessment.score >= 60
                            ? "Steady"
                            : assessment.score >= 40
                              ? "Stretched"
                              : "Support"}
                    </span>
                  </div>

                  {isLegacyAssessment(assessment) ? (
                    <p className="mt-3 text-xs leading-5 text-[#778278]">
                      Original result retained; not comparable with new
                      wellbeing scores.
                    </p>
                  ) : (
                    <ProgressBar
                      value={assessment.score}
                      label={`Wellbeing score ${assessment.score}`}
                      className="mt-3"
                    />
                  )}
                </div>
              ))}
            </Card>
          )}
        </section>

        <section>
          <SectionHeading
            title="Check-in history"
            description="Your mood and stress at each recorded moment."
          />

          {state.checkIns.length === 0 ? (
            <EmptyState
              icon={<CalendarCheck2 />}
              title="No check-ins yet"
              description="Your first daily check-in will appear here with its date and time."
              action={<ButtonLink to="/">Check in today</ButtonLink>}
            />
          ) : (
            <Card className="divide-y divide-[#E6EAE2] border-[#DCE4D8] bg-white px-5 shadow-sm">
              {state.checkIns.slice(0, 6).map((checkIn) => (
                <div
                  key={checkIn.id}
                  className="flex items-start gap-3 py-4"
                >
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#E5EDE1] text-[#527452]">
                    <Check className="size-4" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-bold text-[#344238]">
                        {moodLabels[checkIn.mood]}
                        <span className="ml-2 text-[10px] font-semibold text-[#778278]">
                          Stress {checkIn.stress}/10
                        </span>
                      </p>

                      <p className="text-[10px] text-[#778278]">
                        {formatActivityDate(checkIn.createdAt)}
                      </p>
                    </div>

                    {checkIn.reflection && (
                      <p className="mt-2 text-xs leading-5 text-[#68766B]">
                        “{checkIn.reflection}”
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </Card>
          )}
        </section>
      </div>

      <section>
        <SectionHeading
          title="Personal reflections"
          description="Your saved programme responses, private to this browser."
        />

        {Object.keys(state.reflections).length === 0 ? (
          <EmptyState
            icon={<PenLine />}
            title="Your lesson reflections will live here"
            description="Open any available lesson and write as much or as little as feels useful."
          />
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {Object.entries(state.reflections)
              .filter(([, text]) => text.trim())
              .sort(([a], [b]) => Number(b) - Number(a))
              .map(([day, text]) => (
                <Card
                  key={day}
                  className="border-[#DCE4D8] bg-white p-5 shadow-sm"
                >
                  <Badge className="border border-[#D7E3D2] bg-[#E5EDE1] text-[#294B32]">
                    Day {day}
                  </Badge>

                  <p className="mt-4 text-sm leading-6 text-[#68766B]">
                    “{text}”
                  </p>

                  <Link
                    to="/programme/$day"
                    params={{ day }}
                    className="mt-4 inline-flex items-center gap-2 text-[11px] font-bold text-[#416747] transition-colors hover:text-[#294B32]"
                  >
                    Review lesson
                    <ArrowRight className="size-3.5" />
                  </Link>
                </Card>
              ))}
          </div>
        )}
      </section>

      <section>
        <SectionHeading
          title="Activity history"
          action={
            <span className="flex items-center gap-1 text-[10px] text-[#778278]">
              <Clock3 className="size-3" />
              Most recent first
            </span>
          }
        />

        {state.activities.length === 0 ? (
          <EmptyState
            icon={<Activity />}
            title="Your activity starts with one small action"
            description="Lessons, exercises, breathing, check-ins, and assessments will appear here."
          />
        ) : (
          <Card className="divide-y divide-[#E6EAE2] border-[#DCE4D8] bg-white px-5 shadow-sm">
            {state.activities.slice(0, 12).map((activity) => (
              <div
                key={activity.id}
                className="flex items-center gap-3 py-4"
              >
                <span className="size-2 shrink-0 rounded-full bg-[#789477]" />

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-[#344238]">
                    {activity.title}
                  </p>
                  <p className="mt-0.5 text-[10px] capitalize text-[#778278]">
                    {activity.kind} · {formatActivityDate(activity.completedAt)}
                  </p>
                </div>
              </div>
            ))}
          </Card>
        )}
      </section>
    </div>
  );
}

function StatCard({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: string | number;
  label: string;
}) {
  return (
    <Card className="border-[#DCE4D8] bg-white p-4 shadow-sm sm:p-5">
      <div className="flex size-10 items-center justify-center rounded-xl bg-[#E5EDE1] text-[#416747]">
        {icon}
      </div>
      <p className="mt-5 font-display text-4xl text-[#294B32]">{value}</p>
      <p className="mt-1 text-[11px] leading-4 text-[#778278]">{label}</p>
    </Card>
  );
}

function ButtonLink({
  to,
  children,
  light = false,
}: {
  to: "/programme" | "/programme/complete" | "/assessment" | "/";
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <Link
      to={to}
      className={
        light
          ? "inline-flex min-h-10 items-center gap-2 rounded-full bg-[#F5F3EA] px-4 text-xs font-bold text-[#294B32] transition-colors hover:bg-white"
          : "inline-flex min-h-10 items-center gap-2 rounded-full bg-[#294B32] px-4 text-xs font-bold text-white transition-colors hover:bg-[#3B6242]"
      }
    >
      {children}
      <ArrowRight className="size-3.5" />
    </Link>
  );
}

