
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Activity,
  BookOpen,
  Check,
  ChevronRight,
  ClipboardCheck,
  Clock3,
  Flower2,
  Sparkles,
  TimerReset,
  Wind,
  Zap,
} from "lucide-react";
import { CheckInCard } from "@/components/check-in-card";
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
          "Your personal wellbeing space with today's check-in, guided programme, and calming tools.",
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
    <div className="space-y-8 pb-6">
      {/* Welcome header */}
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <span className="size-2 rounded-full bg-teal-500 shadow-[0_0_12px_rgba(20,184,166,0.65)]" />
            <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-teal-700">
              Your personal wellbeing space
            </p>
          </div>

          <h1 className="font-display text-4xl font-semibold tracking-[-0.055em] text-slate-950 sm:text-5xl">
            Welcome back, {state.profile.name}.
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500">
            Take a moment for yourself. Small steps can make a meaningful
            difference.
          </p>
        </div>

        <div className="flex w-fit items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
          <div className="flex size-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
            <Zap className="size-5" />
          </div>
          <div>
            <p className="text-lg font-bold leading-none text-slate-900">
              {streak}
              <span className="ml-1 text-xs font-medium text-slate-500">
                day{streak === 1 ? "" : "s"}
              </span>
            </p>
            <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Activity streak
            </p>
          </div>
        </div>
      </section>

      {/* Main dashboard */}
      <div className="grid gap-6 xl:grid-cols-[1.35fr_0.85fr]">
        <div className="space-y-6">
          {/* Programme feature panel */}
          <section className="relative isolate overflow-hidden rounded-[28px] bg-[#071e2b] p-6 text-white shadow-[0_24px_65px_rgba(7,30,43,0.18)] sm:p-9">
            <div className="pointer-events-none absolute -right-24 -top-32 -z-10 size-[380px] rounded-full border border-teal-300/10" />
            <div className="pointer-events-none absolute -right-12 -top-20 -z-10 size-[280px] rounded-full border border-teal-300/10" />
            <div className="pointer-events-none absolute right-8 top-10 -z-10 size-40 rounded-full bg-teal-400/10 blur-[65px]" />
            <div className="pointer-events-none absolute -bottom-24 left-1/3 -z-10 size-64 rounded-full bg-cyan-500/10 blur-[70px]" />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-teal-300/20 bg-teal-300/10 px-3 py-2">
                <Sparkles className="size-3.5 text-teal-300" />
                <span className="text-[10px] font-bold uppercase tracking-[0.17em] text-teal-100">
                  Your guided programme
                </span>
              </div>

              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-[11px] font-semibold text-slate-300">
                {completed} of 15 days completed
              </span>
            </div>

            <div className="mt-9 max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-300">
                {completed === 15 ? "Programme completed" : `Up next · Day ${lesson.day}`}
              </p>

              <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.12] tracking-[-0.04em] text-white sm:text-4xl">
                {completed === 15
                  ? "Your continuing wellbeing plan."
                  : lesson.title}
              </h2>

              <p className="mt-4 max-w-lg text-sm leading-7 text-slate-300">
                {completed === 15
                  ? "Your 15-day programme is complete. Revisit a lesson or return to the practices that work for you."
                  : lesson.subtitle}
              </p>
            </div>

            <div className="mt-9">
              <div className="mb-3 flex items-center justify-between text-xs">
                <span className="font-medium text-slate-300">
                  Your progress
                </span>
                <span className="font-bold text-teal-300">{progress}%</span>
              </div>

              <div
                className="h-2 overflow-hidden rounded-full bg-white/10"
                role="progressbar"
                aria-label="Programme completion"
                aria-valuenow={progress}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-teal-400 to-cyan-300 transition-all duration-700"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                to="/programme/$day"
                params={{ day: String(lesson.day) }}
                className="inline-flex min-h-12 items-center gap-3 rounded-xl bg-teal-400 px-5 text-sm font-bold text-[#06232d] shadow-[0_8px_25px_rgba(45,212,191,0.18)] transition-all hover:-translate-y-0.5 hover:bg-teal-300"
              >
                {completed ? "Continue programme" : "Begin day one"}
                <ArrowRight className="size-4" />
              </Link>

              <span className="inline-flex items-center gap-2 text-xs text-slate-400">
                <Clock3 className="size-4" />
                {lesson.duration} minutes · at your own pace
              </span>
            </div>

            <div className="mt-9 flex items-center gap-2 border-t border-white/10 pt-5">
              <div className="flex -space-x-1">
                {[1, 2, 3].map((item) => (
                  <span
                    key={item}
                    className="size-2 rounded-full border border-[#071e2b] bg-teal-400"
                  />
                ))}
              </div>
              <p className="text-[10px] font-medium text-slate-400">
                One step at a time. Progress at your own pace.
              </p>
            </div>
          </section>

          {/* Assessment prompt */}
          {!latestAssessment && (
            <Link
              to="/assessment"
              className="group flex flex-col justify-between gap-5 rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-teal-200 hover:shadow-lg sm:flex-row sm:items-center sm:p-6"
            >
              <div className="flex items-start gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-violet-50 text-violet-700">
                  <ClipboardCheck className="size-5" />
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-violet-600">
                    Personalised guidance
                  </p>
                  <h2 className="mt-2 font-display text-xl font-semibold tracking-tight text-slate-900">
                    Understand your starting point.
                  </h2>
                  <p className="mt-2 max-w-md text-xs leading-5 text-slate-500">
                    An 18-question wellbeing reflection can help identify
                    useful areas to focus on. About 6 minutes.
                  </p>
                </div>
              </div>

              <span className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 text-xs font-bold text-white transition-colors group-hover:bg-teal-800">
                Take assessment
                <ArrowUpRight className="size-4" />
              </span>
            </Link>
          )}

          {/* Recommendation */}
          {latestAssessment && recommendations[0] && (
            <Link
              to="/tools/exercises"
              className="group flex items-center gap-4 rounded-[22px] border border-teal-100 bg-gradient-to-r from-teal-50 to-white p-5 transition-all hover:border-teal-200 hover:shadow-md"
            >
              <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white text-teal-700 shadow-sm">
                <Sparkles className="size-5" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-teal-700">
                  Suggested for you
                </p>
                <p className="mt-1 truncate text-sm font-bold text-slate-900">
                  {recommendations[0].exercise}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Based on your latest wellbeing reflection
                </p>
              </div>

              <ChevronRight className="size-5 shrink-0 text-teal-700 transition-transform group-hover:translate-x-1" />
            </Link>
          )}

          {/* Wellbeing tools */}
          <section>
            <div className="mb-4 flex items-end justify-between gap-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-teal-700">
                  Find your moment
                </p>
                <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-slate-950">
                  Support, when you need it.
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Simple practices for wherever today finds you.
                </p>
              </div>

              <Link
                to="/tools"
                className="hidden items-center gap-1 text-xs font-bold text-teal-700 hover:text-teal-900 sm:inline-flex"
              >
                All tools
                <ArrowRight className="size-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Link
                to="/tools/breathing"
                className="group relative overflow-hidden rounded-[22px] border border-teal-100 bg-[#eaf6f1] p-5 transition-all hover:-translate-y-1 hover:shadow-lg sm:p-6"
              >
                <div className="pointer-events-none absolute -right-8 -top-8 size-28 rounded-full bg-teal-200/50 blur-2xl" />

                <div className="relative flex items-center justify-between">
                  <div className="flex size-11 items-center justify-center rounded-2xl bg-white/80 text-teal-800">
                    <Wind className="size-5" />
                  </div>
                  <ArrowUpRight className="size-4 text-teal-700 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>

                <h3 className="relative mt-7 font-display text-xl font-semibold text-slate-900">
                  Breathe
                </h3>
                <p className="relative mt-2 text-[11px] leading-5 text-slate-600">
                  Guided breathing patterns from 1–5 minutes.
                </p>
                <p className="relative mt-5 text-[10px] font-bold uppercase tracking-wider text-teal-800">
                  Explore breathing
                </p>
              </Link>

              <Link
                to="/tools/relaxation"
                className="group relative overflow-hidden rounded-[22px] border border-amber-100 bg-[#f8f1e5] p-5 transition-all hover:-translate-y-1 hover:shadow-lg sm:p-6"
              >
                <div className="pointer-events-none absolute -right-8 -top-8 size-28 rounded-full bg-amber-200/50 blur-2xl" />

                <div className="relative flex items-center justify-between">
                  <div className="flex size-11 items-center justify-center rounded-2xl bg-white/80 text-amber-800">
                    <Flower2 className="size-5" />
                  </div>
                  <ArrowUpRight className="size-4 text-amber-800 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>

                <h3 className="relative mt-7 font-display text-xl font-semibold text-slate-900">
                  Unwind
                </h3>
                <p className="relative mt-2 text-[11px] leading-5 text-slate-600">
                  Grounding, mindfulness and relaxation practices.
                </p>
                <p className="relative mt-5 text-[10px] font-bold uppercase tracking-wider text-amber-900">
                  Explore relaxation
                </p>
              </Link>
            </div>

            <Link
              to="/tools"
              className="mt-3 flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 shadow-sm transition-colors hover:border-teal-200 hover:text-teal-800 sm:hidden"
            >
              Explore all wellbeing tools
              <ArrowRight className="size-4" />
            </Link>
          </section>
        </div>

        {/* Daily check-in */}
        <div className="h-fit rounded-[26px] border border-slate-200 bg-white p-3 shadow-[0_12px_40px_rgba(15,23,42,0.05)] xl:sticky xl:top-24">
          <div className="rounded-[19px] bg-[#f7faf9] p-5 sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex size-10 items-center justify-center rounded-xl bg-teal-100 text-teal-800">
                <Activity className="size-5" />
              </div>
              <span className="rounded-full border border-teal-100 bg-white px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-teal-800">
                Just for you
              </span>
            </div>

            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-teal-700">
              Daily reflection
            </p>

            <h2 className="mt-2 font-display text-2xl font-semibold leading-tight tracking-tight text-slate-950">
              How are you arriving today?
            </h2>

            <p className="mt-2 text-xs leading-5 text-slate-500">
              Take a moment to notice how you feel. There is no right or wrong
              answer.
            </p>
          </div>

          <div className="px-2 pb-2 pt-4">
            <CheckInCard />
          </div>
        </div>
      </div>

      {/* Activity and statistics */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-teal-700">
              Your journey
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-slate-950">
              Your progress at a glance.
            </h2>
          </div>

          <Link
            to="/progress"
            className="inline-flex items-center gap-1 text-xs font-bold text-teal-700 hover:text-teal-900"
          >
            Full progress
            <ArrowRight className="size-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
          <StatCard
            label="Lessons completed"
            value={completed}
            icon={<BookOpen className="size-5" />}
            detail="Of 15 programme days"
            accent="teal"
          />

          <StatCard
            label="Exercises explored"
            value={state.completedExercises.length}
            icon={<Flower2 className="size-5" />}
            detail="Practices completed"
            accent="violet"
          />

          <StatCard
            label="Daily check-ins"
            value={state.checkIns.length}
            icon={<Activity className="size-5" />}
            detail="Moments recorded"
            accent="blue"
          />

          <StatCard
            label="Wellbeing score"
            value={latestAssessment?.score ?? "—"}
            icon={<Sparkles className="size-5" />}
            detail="Latest reflection"
            accent="amber"
          />
        </div>
      </section>

      {/* Recent activity */}
      <section>
        <div className="mb-4 flex items-end justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-teal-700">
              Keep moving forward
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-slate-950">
              Recent activity.
            </h2>
          </div>

          <Link
            to="/progress"
            className="text-xs font-bold text-teal-700 hover:text-teal-900"
          >
            View history
          </Link>
        </div>

        <div className="overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-sm">
          {state.activities.length === 0 ? (
            <div className="px-6 py-10 text-center">
              <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-slate-50 text-slate-500">
                <TimerReset className="size-5" />
              </div>
              <h3 className="mt-4 text-sm font-bold text-slate-900">
                Your journey starts here.
              </h3>
              <p className="mx-auto mt-2 max-w-sm text-xs leading-5 text-slate-500">
                Your completed lessons, practices and check-ins will appear
                here as you use Mind Reliever.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {state.activities.slice(0, 4).map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-slate-50"
                >
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                    <Check className="size-5" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-slate-900">
                      {activity.title}
                    </p>
                    <p className="mt-1 text-[11px] text-slate-500">
                      {formatActivityDate(activity.completedAt)}
                    </p>
                  </div>

                  {activity.minutes !== undefined && (
                    <span className="shrink-0 rounded-lg bg-slate-50 px-3 py-2 text-[10px] font-semibold text-slate-500">
                      {activity.minutes} min
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Wellbeing disclaimer */}
      <div className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-white/70 px-5 py-4">
        <div className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
          <Sparkles className="size-3.5" />
        </div>
        <p className="text-[10px] leading-5 text-slate-500">
          Mind Reliever supports everyday wellbeing and does not diagnose,
          cure, or treat anxiety disorders. If distress persists or affects
          daily life, consider speaking with a qualified professional.
        </p>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  icon,
  detail,
  accent,
}: {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  detail: string;
  accent: "teal" | "violet" | "blue" | "amber";
}) {
  const accents = {
    teal: "bg-teal-50 text-teal-700",
    violet: "bg-violet-50 text-violet-700",
    blue: "bg-blue-50 text-blue-700",
    amber: "bg-amber-50 text-amber-700",
  };

  return (
    <div className="rounded-[22px] border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-center justify-between gap-2">
        <div className={`flex size-10 items-center justify-center rounded-xl ${accents[accent]}`}>
          {icon}
        </div>
        <ArrowUpRight className="size-4 text-slate-300" />
      </div>

      <p className="mt-6 font-display text-3xl font-semibold tracking-tight text-slate-950">
        {value}
      </p>

      <p className="mt-1 text-xs font-bold text-slate-700">{label}</p>
      <p className="mt-1 text-[10px] text-slate-400">{detail}</p>
    </div>
  );
}

}
