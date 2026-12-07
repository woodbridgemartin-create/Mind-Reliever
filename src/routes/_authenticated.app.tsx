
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
  isLegacyAssessment,
} from "@/lib/wellbeing";
import { useWellbeing } from "@/state/wellbeing";

export const Route = createFileRoute("/_authenticated/app")({
  head: () => ({
    meta: [
      { title: "Today · Mind Reliever" },
      {
        name: "description",
        content:
          "Your personal wellbeing dashboard with guided programmes, daily reflections and wellbeing tools.",
      },
      { property: "og:title", content: "Today · Mind Reliever" },
      {
        property: "og:description",
        content: "Your personal wellbeing dashboard, programme and daily reflections.",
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

  const recommendations =
    latestAssessment && !isLegacyAssessment(latestAssessment)
      ? recommendedAreas(latestAssessment.areas)
      : [];

  const streak = activityStreak(state.activities);

  return (
    <div className="min-h-screen space-y-8 pb-8 sm:space-y-10">
      {/* Welcome */}
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-teal-500 opacity-30" />
              <span className="relative inline-flex size-2 rounded-full bg-teal-500" />
            </span>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-teal-700">
              Your personal wellbeing space
            </p>
          </div>

          <h1 className="font-display text-3xl font-semibold tracking-[-0.045em] text-[#20243B] sm:text-4xl">
            Welcome back, {state.profile.name}.
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
            A little progress, a little more clarity. Make today count in your
            own way.
          </p>
        </div>

        <div className="flex w-fit items-center gap-3 rounded-2xl border border-slate-200/80 bg-white px-4 py-3 shadow-sm">
          <div className="flex size-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
            <Zap className="size-5" />
          </div>
          <div>
            <p className="text-xl font-bold leading-none text-[#20243B]">
              {streak}
              <span className="ml-1 text-xs font-medium text-slate-400">
                day{streak === 1 ? "" : "s"}
              </span>
            </p>
            <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.16em] text-slate-400">
              Activity streak
            </p>
          </div>
        </div>
      </section>

      {/* Main dashboard */}
      <div className="grid gap-6 xl:grid-cols-[1.45fr_0.85fr]">
        <div className="min-w-0 space-y-6">
          {/* Programme hero */}
          <section className="relative isolate overflow-hidden rounded-[26px] bg-gradient-to-br from-[#202B50] via-[#182543] to-[#12363F] p-6 text-white shadow-[0_18px_45px_rgba(25,38,75,0.16)] sm:p-9">
            <div className="pointer-events-none absolute -right-24 -top-32 -z-10 size-[390px] rounded-full border border-cyan-200/[0.12]" />
            <div className="pointer-events-none absolute -right-10 -top-20 -z-10 size-[280px] rounded-full border border-teal-200/[0.12]" />
            <div className="pointer-events-none absolute right-10 top-10 -z-10 size-48 rounded-full bg-cyan-400/10 blur-[80px]" />
            <div className="pointer-events-none absolute -bottom-24 left-1/3 -z-10 size-64 rounded-full bg-teal-400/[0.09] blur-[90px]" />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-teal-200/20 bg-teal-200/10 px-3 py-2">
                <Sparkles className="size-3.5 text-teal-200" />
                <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-teal-100">
                  Guided wellbeing programme
                </span>
              </div>

              <span className="rounded-full border border-white/15 bg-white/[0.07] px-3 py-2 text-[10px] font-semibold text-slate-200">
                {completed} / 15 days completed
              </span>
            </div>

            <div className="mt-8 max-w-xl">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-teal-200">
                {completed === 15
                  ? "Programme completed"
                  : `Your next step · Day ${lesson.day}`}
              </p>

              <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.12] tracking-[-0.04em] text-white sm:text-4xl">
                {completed === 15
                  ? "Keep building on your progress."
                  : lesson.title}
              </h2>

              <p className="mt-4 max-w-lg text-sm leading-7 text-slate-300">
                {completed === 15
                  ? "Your 15-day programme is complete. Revisit a lesson or return to the practices that work for you."
                  : lesson.subtitle}
              </p>
            </div>

            <div className="mt-8 max-w-xl">
              <div className="mb-3 flex items-center justify-between text-xs">
                <span className="font-medium text-slate-300">
                  Programme progress
                </span>
                <span className="font-bold tabular-nums text-teal-200">
                  {progress}%
                </span>
              </div>

              <div
                className="h-2 overflow-hidden rounded-full bg-black/25 ring-1 ring-white/[0.08]"
                role="progressbar"
                aria-label="Programme completion"
                aria-valuenow={progress}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-teal-300 via-cyan-300 to-sky-300 shadow-[0_0_14px_rgba(45,212,191,0.4)] transition-all duration-700"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                to="/programme/$day"
                params={{ day: String(lesson.day) }}
                className="inline-flex min-h-12 items-center gap-3 rounded-xl bg-gradient-to-r from-teal-300 to-cyan-300 px-5 text-sm font-bold text-[#102C38] shadow-lg shadow-teal-950/20 transition-all hover:-translate-y-0.5 hover:shadow-xl"
              >
                {completed ? "Continue programme" : "Begin day one"}
                <ArrowRight className="size-4" />
              </Link>

              <span className="inline-flex items-center gap-2 text-xs text-slate-300">
                <Clock3 className="size-4 text-teal-200" />
                {lesson.duration} minutes · at your own pace
              </span>
            </div>

            <div className="mt-8 flex items-center gap-3 border-t border-white/10 pt-5">
              <div className="flex gap-1.5">
                {[1, 2, 3].map((item) => (
                  <span
                    key={item}
                    className="size-1.5 rounded-full bg-teal-300"
                  />
                ))}
              </div>
              <p className="text-[10px] font-medium text-slate-300">
                One step at a time. Progress at your own pace.
              </p>
            </div>
          </section>

          {/* Assessment prompt */}
          {!latestAssessment && (
            <Link
              to="/assessment"
              className="group flex flex-col justify-between gap-5 rounded-[22px] border border-violet-200 bg-gradient-to-r from-violet-50 to-white p-5 transition-all hover:border-violet-300 hover:shadow-md sm:flex-row sm:items-center sm:p-6"
            >
              <div className="flex items-start gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-violet-100 text-violet-700">
                  <ClipboardCheck className="size-5" />
                </div>

                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-violet-700">
                    Personalised guidance
                  </p>
                  <h2 className="mt-2 font-display text-xl font-semibold tracking-tight text-[#20243B]">
                    Understand your starting point.
                  </h2>
                  <p className="mt-2 max-w-md text-xs leading-5 text-slate-500">
                    An 18-question wellbeing reflection can help identify
                    useful areas to focus on. About 6 minutes.
                  </p>
                </div>
              </div>

              <span className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-violet-100 px-4 text-xs font-bold text-violet-800 transition-all group-hover:bg-violet-200">
                Take assessment
                <ArrowUpRight className="size-4" />
              </span>
            </Link>
          )}

          {/* Recommendation */}
          {latestAssessment && recommendations[0] && (
            <Link
              to="/tools/exercises"
              className="group flex items-center gap-4 rounded-[22px] border border-teal-200 bg-gradient-to-r from-teal-50 to-white p-5 transition-all hover:border-teal-300 hover:shadow-sm"
            >
              <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-teal-100 text-teal-700">
                <Sparkles className="size-5" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-teal-700">
                  Suggested for you
                </p>
                <p className="mt-1 truncate text-sm font-bold text-[#20243B]">
                  {recommendations[0].exercise}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Based on your latest wellbeing reflection
                </p>
              </div>

              <ChevronRight className="size-5 shrink-0 text-teal-600 transition-transform group-hover:translate-x-1" />
            </Link>
          )}

          {/* Wellbeing tools */}
          <section>
            <div className="mb-4 flex items-end justify-between gap-4">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-teal-700">
                  Explore your tools
                </p>
                <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-[#20243B]">
                  Support, when you need it.
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Practical exercises for wherever today finds you.
                </p>
              </div>

              <Link
                to="/tools"
                className="hidden items-center gap-1 text-xs font-bold text-violet-700 transition-colors hover:text-violet-900 sm:inline-flex"
              >
                All tools
                <ArrowRight className="size-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Link
                to="/tools/breathing"
                className="group relative overflow-hidden rounded-[22px] border border-teal-200 bg-gradient-to-br from-[#E7F8F5] to-white p-5 transition-all hover:-translate-y-1 hover:border-teal-300 hover:shadow-lg hover:shadow-teal-900/[0.06] sm:p-6"
              >
                <div className="pointer-events-none absolute -right-8 -top-8 size-32 rounded-full bg-teal-300/20 blur-3xl" />

                <div className="relative flex items-center justify-between">
                  <div className="flex size-11 items-center justify-center rounded-2xl bg-teal-100 text-teal-700">
                    <Wind className="size-5" />
                  </div>
                  <ArrowUpRight className="size-4 text-teal-700 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>

                <h3 className="relative mt-7 font-display text-xl font-semibold text-[#20243B]">
                  Breathe
                </h3>
                <p className="relative mt-2 text-[11px] leading-5 text-slate-600">
                  Guided breathing patterns from 1–5 minutes.
                </p>
                <p className="relative mt-5 text-[9px] font-bold uppercase tracking-[0.15em] text-teal-800">
                  Explore breathing
                </p>
              </Link>

              <Link
                to="/tools/relaxation"
                className="group relative overflow-hidden rounded-[22px] border border-amber-200 bg-gradient-to-br from-[#FFF5E8] to-white p-5 transition-all hover:-translate-y-1 hover:border-amber-300 hover:shadow-lg hover:shadow-amber-900/[0.05] sm:p-6"
              >
                <div className="pointer-events-none absolute -right-8 -top-8 size-32 rounded-full bg-amber-300/20 blur-3xl" />

                <div className="relative flex items-center justify-between">
                  <div className="flex size-11 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
                    <Flower2 className="size-5" />
                  </div>
                  <ArrowUpRight className="size-4 text-amber-700 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>

                <h3 className="relative mt-7 font-display text-xl font-semibold text-[#20243B]">
                  Unwind
                </h3>
                <p className="relative mt-2 text-[11px] leading-5 text-slate-600">
                  Grounding, mindfulness and relaxation practices.
                </p>
                <p className="relative mt-5 text-[9px] font-bold uppercase tracking-[0.15em] text-amber-800">
                  Explore relaxation
                </p>
              </Link>
            </div>

            <Link
              to="/tools"
              className="mt-3 flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-600 transition-colors hover:border-violet-200 hover:text-violet-700 sm:hidden"
            >
              Explore all wellbeing tools
              <ArrowRight className="size-4" />
            </Link>
          </section>
        </div>

        {/* Daily check-in */}
        <div className="h-fit rounded-[24px] border border-slate-200/80 bg-white p-3 shadow-sm xl:sticky xl:top-24">
          <div className="rounded-[18px] bg-gradient-to-br from-[#202B50] to-[#16404A] p-5 text-white sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex size-10 items-center justify-center rounded-xl border border-teal-200/20 bg-teal-200/10 text-teal-200">
                <Activity className="size-5" />
              </div>
              <span className="rounded-full border border-teal-200/20 bg-teal-200/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-teal-100">
                Your daily moment
              </span>
            </div>

            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-teal-200">
              Daily reflection
            </p>

            <h2 className="mt-2 font-display text-2xl font-semibold leading-tight tracking-tight text-white">
              How are you arriving today?
            </h2>

            <p className="mt-2 text-xs leading-5 text-slate-300">
              Take a moment to notice how you feel. There is no right or wrong
              answer.
            </p>
          </div>

          <div className="px-2 pb-2 pt-4">
            <CheckInCard />
          </div>
        </div>
      </div>

      {/* Statistics */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-teal-700">
              Your journey
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-[#20243B]">
              Your progress at a glance.
            </h2>
          </div>

          <Link
            to="/progress"
            className="inline-flex items-center gap-1 text-xs font-bold text-violet-700 transition-colors hover:text-violet-900"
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
            label={
              latestAssessment && isLegacyAssessment(latestAssessment)
                ? "Legacy score"
                : "Wellbeing score"
            }
            value={latestAssessment?.score ?? "—"}
            icon={<Sparkles className="size-5" />}
            detail={
              latestAssessment && isLegacyAssessment(latestAssessment)
                ? "Original · not comparable"
                : "Latest reflection"
            }
            accent="amber"
          />
        </div>
      </section>

      {/* Recent activity */}
      <section>
        <div className="mb-4 flex items-end justify-between">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-teal-700">
              Keep moving forward
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-[#20243B]">
              Recent activity.
            </h2>
          </div>

          <Link
            to="/progress"
            className="text-xs font-bold text-violet-700 transition-colors hover:text-violet-900"
          >
            View history
          </Link>
        </div>

        <div className="overflow-hidden rounded-[22px] border border-slate-200/80 bg-white shadow-sm">
          {state.activities.length === 0 ? (
            <div className="px-6 py-10 text-center">
              <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
                <TimerReset className="size-5" />
              </div>
              <h3 className="mt-4 text-sm font-bold text-[#20243B]">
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
                    <p className="truncate text-sm font-semibold text-[#20243B]">
                      {activity.title}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-500">
                      {formatActivityDate(activity.completedAt)}
                    </p>
                  </div>

                  {activity.minutes !== undefined && (
                    <span className="shrink-0 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-[10px] font-semibold text-slate-500">
                      {activity.minutes} min
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Disclaimer */}
      <div className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-white px-5 py-4">
        <div className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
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
    blue: "bg-sky-50 text-sky-700",
    amber: "bg-amber-50 text-amber-700",
  };

  return (
    <div className="group rounded-[20px] border border-slate-200/80 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-md sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <div className={`flex size-10 items-center justify-center rounded-xl ${accents[accent]}`}>
          {icon}
        </div>
        <ArrowUpRight className="size-4 text-slate-300 transition-colors group-hover:text-violet-600" />
      </div>

      <p className="mt-6 font-display text-3xl font-semibold tracking-tight text-[#20243B]">
        {value}
      </p>

      <p className="mt-1 text-xs font-bold text-slate-700">{label}</p>
      <p className="mt-1 text-[10px] text-slate-400">{detail}</p>
    </div>
  );
}

