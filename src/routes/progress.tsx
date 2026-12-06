
import { createFileRoute, Link } from "@tanstack/react-router";
import { Activity, ArrowRight, BarChart3, BookOpen, CalendarCheck2, Check, ClipboardCheck, Clock3, Flame, PenLine, Sparkles } from "lucide-react";
import { Badge, Card, EmptyState, PageHeader, ProgressBar, SectionHeading } from "@/components/ui";
import { activityStreak, formatActivityDate, isLegacyAssessment, weeklyActivity } from "@/lib/wellbeing";
import { useWellbeing } from "@/state/wellbeing";

export const Route = createFileRoute("/progress")({
  head: () => ({
    meta: [
      { title: "Your progress · Mind Reliever" },
      { name: "description", content: "Genuine programme, exercise, check-in, reflection, and wellbeing score history from your local Mind Reliever activity." },
      { property: "og:title", content: "Your progress · Mind Reliever" },
      { property: "og:description", content: "A meaningful view of your actual wellbeing practices and reflections." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ProgressPage,
});

const moodLabels = { low: "Low", tender: "Tender", steady: "Steady", good: "Good", bright: "Bright" };

function ProgressPage() {
  const { state } = useWellbeing();
  const streak = activityStreak(state.activities);
  const week = weeklyActivity(state.activities);
  const maxActivity = Math.max(1, ...week.map((day) => day.count));
  const currentPercent = Math.round((state.completedDays.length / 15) * 100);
  const previousLessons = state.programmeHistory.reduce(
    (sum, attempt) => sum + (attempt.completedDays?.length ?? 0),
    0
  );
  const totalLessons = previousLessons + state.completedDays.length;
  const exerciseSessions = state.activities.filter((item) =>
    ["exercise", "breathing", "relaxation"].includes(item.kind)
  ).length;

  return (
    <div>
      <PageHeader
        eyebrow="Your progress"
        title="Notice what you have made room for."
        description="Every number below comes from your saved activity on this device. Progress includes small pauses, honest reflections, and returning after a gap."
        action={
          <Badge className="py-2">
            <Flame className="size-3.5" />
            {streak}-day current streak
          </Badge>
        }
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Card className="p-5">
          <BookOpen className="size-5 text-primary" />
          <p className="mt-5 font-display text-4xl">{totalLessons}</p>
          <p className="mt-1 text-[11px] text-muted-foreground">Lessons completed</p>
        </Card>
        <Card className="p-5">
          <Sparkles className="size-5 text-primary" />
          <p className="mt-5 font-display text-4xl">{exerciseSessions}</p>
          <p className="mt-1 text-[11px] text-muted-foreground">Wellbeing practices</p>
        </Card>
        <Card className="p-5">
          <CalendarCheck2 className="size-5 text-primary" />
          <p className="mt-5 font-display text-4xl">{state.checkIns.length}</p>
          <p className="mt-1 text-[11px] text-muted-foreground">Daily check-ins</p>
        </Card>
        <Card className="p-5">
          <ClipboardCheck className="size-5 text-primary" />
          <p className="mt-5 font-display text-4xl">{state.assessments[0]?.score ?? "—"}</p>
          <p className="mt-1 text-[11px] text-muted-foreground">{state.assessments[0] && isLegacyAssessment(state.assessments[0]) ? "Legacy score · not comparable" : "Latest wellbeing score"}</p>
        </Card>
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[1.05fr_0.95fr]">
        <Card className="p-6">
          <SectionHeading
            title="Your programme"
            description={
              state.completedDays.length === 15
                ? "This attempt is complete. Your next choice is waiting."
                : `${15 - state.completedDays.length} days remain in this attempt.`
            }
          />
          <div className="flex items-end justify-between">
            <p className="font-display text-5xl text-primary">{currentPercent}%</p>
            <p className="text-xs font-semibold text-muted-foreground">
              {state.completedDays.length} of 15 days
            </p>
          </div>
          <ProgressBar value={currentPercent} label="Current programme attempt" className="mt-4" />
          <div className="mt-5 flex flex-wrap gap-3">
            <ButtonLink to={state.completedDays.length === 15 ? "/programme/complete" : "/programme"}>
              {state.completedDays.length === 15 ? "View completion choices" : "Continue programme"}
            </ButtonLink>
            {state.programmeHistory.length > 0 && (
              <Badge className="py-2">
                {state.programmeHistory.length} previous attempt{state.programmeHistory.length === 1 ? "" : "s"} saved
              </Badge>
            )}
          </div>
        </Card>

        <Card className="p-6">
          <SectionHeading
            title="Your last seven days"
            description="Completed activities per day, including check-ins."
          />
          <div className="flex h-40 items-end justify-between gap-2 border-b border-border pb-1">
            {week.map((day) => (
              <div
                key={day.key}
                className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                title={`${day.fullLabel}: ${day.count} activities`}
              >
                <span className="text-[10px] font-bold text-primary">{day.count || ""}</span>
                <div className="flex h-24 w-full max-w-8 items-end overflow-hidden rounded-full bg-secondary/70">
                  <div
                    className="w-full rounded-full bg-primary transition-[height] duration-500"
                    style={{ height: `${(day.count / maxActivity) * 100}%` }}
                  />
                </div>
                <span className="text-[10px] font-semibold text-muted-foreground">{day.label}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[10px] leading-4 text-muted-foreground">
            Each entry represents an activity recorded in your app. A missed day does not erase your progress.
          </p>
        </Card>
      </div>

      <div className="mt-8 grid gap-7 xl:grid-cols-2">
        <section>
          <SectionHeading title="Wellbeing score history" description="Snapshots over time, not medical measurements." />
          {state.assessments.length === 0 ? (
            <EmptyState
              icon={<BarChart3 />}
              title="No wellbeing scores yet"
              description="Complete the 18-question reflection to establish your first snapshot."
              action={<ButtonLink to="/assessment">Start assessment</ButtonLink>}
            />
          ) : (
            <Card className="divide-y divide-border/70 px-5">
              {state.assessments.slice(0, 5).map((assessment, index) => (
                <div key={assessment.id} className="py-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold">
                        {assessment.score}/100{" "}
                        {index === 0 && (
                          <span className="ml-1 text-[10px] font-semibold text-primary">Latest</span>
                        )}
                      </p>
                      <p className="mt-1 text-[10px] text-muted-foreground">
                        {formatActivityDate(assessment.completedAt)}
                      </p>
                    </div>
                    <span className="font-display text-2xl text-primary">
                      {isLegacyAssessment(assessment) ? "Legacy" : assessment.score >= 80 ? "Strong" : assessment.score >= 60 ? "Steady" : assessment.score >= 40 ? "Stretched" : "Support"}
                    </span>
                  </div>
                  {isLegacyAssessment(assessment) ? <p className="mt-3 text-xs leading-5 text-muted-foreground">Original result retained; not comparable with new wellbeing scores.</p> : <ProgressBar value={assessment.score} label={`Wellbeing score ${assessment.score}`} className="mt-3" />}
                </div>
              ))}
            </Card>
          )}
        </section>

        <section>
          <SectionHeading title="Check-in history" description="Your mood and stress at each recorded moment." />
          {state.checkIns.length === 0 ? (
            <EmptyState
              icon={<CalendarCheck2 />}
              title="No check-ins yet"
              description="Your first daily check-in will appear here with its date and time."
              action={<ButtonLink to="/">Check in today</ButtonLink>}
            />
          ) : (
            <Card className="divide-y divide-border/70 px-5">
              {state.checkIns.slice(0, 6).map((checkIn) => (
                <div key={checkIn.id} className="flex items-start gap-3 py-4">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                    <Check className="size-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-bold">
                        {moodLabels[checkIn.mood]}
                        <span className="ml-1 text-[10px] font-semibold text-muted-foreground">
                          Stress {checkIn.stress}/10
                        </span>
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        {formatActivityDate(checkIn.createdAt)}
                      </p>
                    </div>
                    {checkIn.reflection && (
                      <p className="mt-2 text-xs leading-5 text-muted-foreground">“{checkIn.reflection}”</p>
                    )}
                  </div>
                </div>
              ))}
            </Card>
          )}
        </section>
      </div>

      <section className="mt-8">
        <SectionHeading title="Personal reflections" description="Your saved programme responses, private to this browser." />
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
                <Card key={day} className="p-5">
                  <Badge>Day {day}</Badge>
                  <p className="mt-4 text-sm leading-6 text-muted-foreground">“{text}”</p>
                  <Link
                    to="/programme/$day"
                    params={{ day }}
                    className="mt-4 inline-flex items-center gap-2 text-[11px] font-bold text-primary"
                  >
                    Review lesson
                    <ArrowRight className="size-3.5" />
                  </Link>
                </Card>
              ))}
          </div>
        )}
      </section>

      <section className="mt-8">
        <SectionHeading
          title="Activity history"
          action={
            <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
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
          <Card className="divide-y divide-border/70 px-5">
            {state.activities.slice(0, 12).map((activity) => (
              <div key={activity.id} className="flex items-center gap-3 py-4">
                <span className="size-2 shrink-0 rounded-full bg-sage" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{activity.title}</p>
                  <p className="mt-0.5 text-[10px] capitalize text-muted-foreground">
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

function ButtonLink({ to, children }: { to: "/programme" | "/programme/complete" | "/assessment" | "/"; children: React.ReactNode }) {
  return (
    <Link to={to} className="inline-flex min-h-10 items-center gap-2 rounded-full bg-primary px-4 text-xs font-bold text-primary-foreground">
      {children}
      <ArrowRight className="size-3.5" />
    </Link>
  );
}

