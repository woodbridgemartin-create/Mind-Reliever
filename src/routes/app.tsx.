
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronRight,
  ClipboardCheck,
  Flower2,
  Play,
  Sparkles,
  TimerReset,
  Wind,
} from "lucide-react";
import { CheckInCard } from "@/components/check-in-card";
import { Badge, Card, ProgressBar, SectionHeading } from "@/components/ui";
import {
  recommendedAreas,
  activityStreak,
  formatActivityDate,
  nextLesson,
} from "@/lib/wellbeing";
import { useWellbeing } from "@/state/wellbeing";

export const Route = createFileRoute("/app")({
  head: () => ({
    meta: [
      { title: "Today · Mind Reliever" },
      {
        name: "description",
        content:
          "Your personal wellbeing space with today’s check-in, guided programme, and calming tools.",
      },
      { property: "og:title", content: "Today · Mind Reliever" },
      {
        property: "og:description",
        content:
          "A calm place to check in, continue your programme, and find a practical wellbeing tool.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const { state } = useWellbeing();
  const completed = state.completedDays.length;
  const progress = Math.round((completed / 15) * 100);
  const lesson = nextLesson(state.completedDays);
  const latestAssessment = state.assessments[0];
  const recommendations = latestAssessment
    ? recommendedAreas(latestAssessment.areas)
    : [];
  const streak = activityStreak(state.activities);

  return (
    <div className="space-y-8">
      <section className="flex flex-col gap-3 animate-enter sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
            Your wellbeing space
          </p>
          <h1 className="mt-2 font-display text-4xl leading-tight tracking-[-0.03em] sm:text-5xl">
            Welcome back, {state.profile.name}.
          </h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            You do not need to have a perfect day. Begin with one small check-in.
          </p>
        </div>
        <Badge className="w-fit bg-card py-2 shadow-soft">
          <span className="size-1.5 rounded-full bg-primary" />
          {streak ? `${streak}-day activity streak` : "Your first step starts here"}
        </Badge>
      </section>

      <div className="grid gap-5 xl:grid-cols-[1.22fr_0.78fr]">
        <div className="space-y-5">
          <Card className="relative overflow-hidden border-primary/20 bg-primary p-6 text-primary-foreground shadow-lifted sm:p-8">
            <div className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full border border-primary-foreground/10" />
            <div className="pointer-events-none absolute -right-7 -top-10 size-48 rounded-full border border-primary-foreground/10" />
            <div className="relative">
              <div className="flex items-center justify-between gap-4">
                <Badge className="bg-primary-foreground/12 text-primary-foreground">
                  <BookOpen className="size-3.5" />
                  Your 15-day programme
                </Badge>
                <span className="text-xs font-semibold text-primary-foreground/75">
                  {completed}/15 days
                </span>
              </div>
              <h2 className="mt-8 max-w-md font-display text-3xl leading-[1.08] tracking-tight sm:text-4xl">
                {completed === 15
                  ? "Your continuing wellbeing plan"
                  : `Day ${lesson.day}: ${lesson.title}`}
              </h2>
              <p className="mt-3 max-w-md text-sm leading-6 text-primary-foreground/75">
                {completed === 15
                  ? "You have completed the programme. Revisit any lesson, or return to the practices that fit your life."
                  : lesson.subtitle}
              </p>
              <ProgressBar
                value={progress}
                label="Programme completion"
                className="mt-7 bg-primary-foreground/15 [&>div]:bg-primary-foreground"
              />
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  to="/programme/$day"
                  params={{ day: String(lesson.day) }}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary-foreground px-5 text-sm font-bold text-primary transition-transform hover:-translate-y-0.5"
                >
                  {completed ? "Continue programme" : "Begin day one"}
                  <ArrowRight className="size-4" />
                </Link>
                <span className="text-xs text-primary-foreground/70">
                  {lesson.duration} minutes · at your own pace
                </span>
              </div>
            </div>
          </Card>

          {!latestAssessment && (
            <Card className="flex flex-col gap-5 bg-sand/65 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="flex gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-card text-sand-foreground">
                  <ClipboardCheck className="size-5" />
                </div>
                <div>
                  <h2 className="font-display text-2xl">
                    Make your guidance more personal
                  </h2>
                  <p className="mt-1 max-w-md text-xs leading-5 text-muted-foreground">
                    An 18-question wellbeing reflection helps you find a useful
                    starting point. About 6 minutes.
                  </p>
                </div>
              </div>
              <Link
                to="/assessment"
                className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-card px-5 text-xs font-bold text-foreground shadow-soft"
              >
                Take the assessment
                <ArrowRight className="size-4" />
              </Link>
            </Card>
          )}

          {latestAssessment && recommendations[0] && (
            <Card className="flex items-center gap-4 p-5">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
                <Sparkles className="size-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-muted-foreground">
                  Suggested for you
                </p>
                <p className="mt-1 truncate text-sm font-bold">
                  {recommendations[0].exercise}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Based on your latest wellbeing reflection
                </p>
              </div>
              <Link
                to="/tools/exercises"
                className="flex size-10 items-center justify-center rounded-full bg-secondary text-primary"
                aria-label="Open recommended exercises"
              >
                <ChevronRight className="size-4" />
              </Link>
            </Card>
          )}

          <section>
            <SectionHeading
              title="A little support, right now"
              description="Short practices for wherever today finds you."
            />
            <div className="grid grid-cols-2 gap-3">
              <Link
                to="/tools/breathing"
                className="group rounded-2xl border border-border bg-secondary/65 p-5 transition-all hover:-translate-y-0.5 hover:bg-secondary"
              >
                <div className="flex items-start justify-between">
                  <Wind className="size-6 text-primary" strokeWidth={1.6} />
                  <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
                </div>
                <h3 className="mt-6 font-display text-xl">Breathe</h3>
                <p className="mt-1 text-[11px] leading-5 text-muted-foreground">
                  Guided patterns from 1–5 minutes
                </p>
              </Link>
              <Link
                to="/tools/relaxation"
                className="group rounded-2xl border border-border bg-sand/65 p-5 transition-all hover:-translate-y-0.5 hover:bg-sand"
              >
                <div className="flex items-start justify-between">
                  <Flower2 className="size-6 text-sand-foreground" strokeWidth={1.6} />
                  <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
                </div>
                <h3 className="mt-6 font-display text-xl">Unwind</h3>
                <p className="mt-1 text-[11px] leading-5 text-muted-foreground">
                  Grounding, mindfulness, and release
                </p>
              </Link>
            </div>
          </section>
        </div>

        <Card className="h-fit p-5 sm:p-6">
          <CheckInCard />
        </Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_0.72fr]">
        <section>
          <SectionHeading
            title="Recent activity"
            action={
              <Link to="/progress" className="text-xs font-bold text-primary">
                View progress
              </Link>
            }
          />
          <Card className="divide-y divide-border/70 px-5">
            {state.activities.length === 0 ? (
              <div className="py-7 text-center">
                <TimerReset className="mx-auto size-5 text-muted-foreground" />
                <p className="mt-3 text-sm font-semibold">
                  Your recent practices will appear here
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  A check-in is a gentle place to begin.
                </p>
              </div>
            ) : (
              state.activities.slice(0, 4).map((activity) => (
                <div key={activity.id} className="flex items-center gap-3 py-4">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                    <Check className="size-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">
                      {activity.title}
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                      {formatActivityDate(activity.completedAt)}
                    </p>
                  </div>
                  {activity.minutes !== undefined && (
                    <span className="text-[10px] font-semibold text-muted-foreground">
                      {activity.minutes} min
                    </span>
                  )}
                </div>
              ))
            )}
          </Card>
        </section>

        <section>
          <SectionHeading title="At a glance" />
          <Card className="grid grid-cols-2 gap-px overflow-hidden bg-border/70">
            <div className="bg-card p-5">
              <p className="font-display text-3xl text-primary">{completed}</p>
              <p className="mt-1 text-[11px] text-muted-foreground">
                Lessons completed
              </p>
            </div>
            <div className="bg-card p-5">
              <p className="font-display text-3xl text-primary">
                {state.completedExercises.length}
              </p>
              <p className="mt-1 text-[11px] text-muted-foreground">
                Exercises explored
              </p>
            </div>
            <div className="bg-card p-5">
              <p className="font-display text-3xl text-primary">
                {state.checkIns.length}
              </p>
              <p className="mt-1 text-[11px] text-muted-foreground">
                Daily check-ins
              </p>
            </div>
            <div className="bg-card p-5">
              <p className="font-display text-3xl text-primary">
                {latestAssessment?.score ?? "—"}
              </p>
              <p className="mt-1 text-[11px] text-muted-foreground">
                Latest wellbeing score
              </p>
            </div>
          </Card>
        </section>
      </div>

      <div className="flex items-start gap-3 rounded-xl px-2 py-2 text-[11px] leading-5 text-muted-foreground">
        <Play className="mt-0.5 size-3.5 shrink-0 text-primary" />
        <p>
          Mind Reliever supports everyday wellbeing and does not diagnose, cure,
          or treat anxiety disorders. If distress persists or affects daily life,
          consider speaking with a qualified professional.
        </p>
      </div>
    </div>
  );
}
