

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

export const Route = createFileRoute("/app")({
  head: () => ({
    meta: [
      { title: "Today · Mind Reliever" },
      {
        name: "description",
        content:
          "Your personal wellbeing dashboard with guided programmes, daily reflections and wellbeing tools.",
      },
      { property: "og:title", content: "Today · Mind Reliever" },
      { property: "og:description", content: "Your personal wellbeing dashboard, programme and daily reflections." },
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

  const recommendations = latestAssessment && !isLegacyAssessment(latestAssessment)
    ? recommendedAreas(latestAssessment.areas)
    : [];

  const streak = activityStreak(state.activities);

  return (
    <div className="min-h-screen space-y-7 rounded-[28px] bg-[#07111f] p-4 text-white sm:space-y-9 sm:p-7 lg:p-9">
      {/* Background atmosphere */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-40 -top-40 size-[520px] rounded-full bg-cyan-500/[0.07] blur-[120px]" />
        <div className="absolute -bottom-40 left-1/4 size-[500px] rounded-full bg-teal-500/[0.06] blur-[120px]" />
      </div>

      {/* Welcome */}
      <section className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div>
          <div className="mb-4 flex items-center gap-2">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-teal-400 opacity-40" />
              <span className="relative inline-flex size-2 rounded-full bg-teal-400 shadow-[0_0_12px_rgba(45,212,191,0.8)]" />
            </span>
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-teal-300">
              Your personal wellbeing space
            </p>
          </div>

          <h1 className="font-display text-3xl font-semibold tracking-[-0.05em] text-white sm:text-4xl lg:text-5xl">
            Welcome back, {state.profile.name}.
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400">
            A little progress, a little more clarity. Make today count in your
            own way.
          </p>
        </div>

        <div className="flex w-fit items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 backdrop-blur-xl">
          <div className="flex size-11 items-center justify-center rounded-xl border border-amber-300/15 bg-amber-400/10 text-amber-300">
            <Zap className="size-5" />
          </div>
          <div>
            <p className="text-xl font-bold leading-none text-white">
              {streak}
              <span className="ml-1 text-xs font-medium text-slate-400">
                day{streak === 1 ? "" : "s"}
              </span>
            </p>
            <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.18em] text-slate-500">
              Activity streak
            </p>
          </div>
        </div>
      </section>

      {/* Main dashboard */}
      <div className="grid gap-6 xl:grid-cols-[1.45fr_0.85fr]">
        <div className="min-w-0 space-y-6">
          {/* Programme hero */}
          <section className="relative isolate overflow-hidden rounded-[26px] border border-teal-300/15 bg-gradient-to-br from-[#102c3b] via-[#0b202f] to-[#101b32] p-6 shadow-[0_25px_80px_rgba(0,0,0,0.3)] sm:p-9">
            <div className="pointer-events-none absolute -right-24 -top-32 -z-10 size-[390px] rounded-full border border-cyan-300/[0.12]" />
            <div className="pointer-events-none absolute -right-10 -top-20 -z-10 size-[280px] rounded-full border border-teal-300/[0.12]" />
            <div className="pointer-events-none absolute right-10 top-10 -z-10 size-48 rounded-full bg-cyan-400/10 blur-[80px]" />
            <div className="pointer-events-none absolute -bottom-24 left-1/3 -z-10 size-64 rounded-full bg-teal-400/[0.09] blur-[90px]" />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-teal-300/20 bg-teal-300/10 px-3 py-2">
                <Sparkles className="size-3.5 text-teal-300" />
                <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-teal-100">
                  Guided wellbeing programme
                </span>
              </div>

              <span className="rounded-full border border-white/10 bg-black/10 px-3 py-2 text-[10px] font-semibold text-slate-300">
                {completed} / 15 days completed
              </span>
            </div>

            <div className="mt-9 max-w-xl">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-cyan-300">
                {completed === 15
                  ? "Programme completed"
                  : `Your next step · Day ${lesson.day}`}
              </p>

              <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.12] tracking-[-0.045em] text-white sm:text-4xl">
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

            <div className="mt-9 max-w-xl">
              <div className="mb-3 flex items-center justify-between text-xs">
                <span className="font-medium text-slate-300">
                  Programme progress
                </span>
                <span className="font-bold tabular-nums text-teal-300">
                  {progress}%
                </span>
              </div>

              <div
                className="h-2 overflow-hidden rounded-full bg-black/30 ring-1 ring-white/[0.06]"
                role="progressbar"
                aria-label="Programme completion"
                aria-valuenow={progress}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-teal-400 via-cyan-300 to-sky-300 shadow-[0_0_14px_rgba(45,212,191,0.5)] transition-all duration-700"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                to="/programme/$day"
                params={{ day: String(lesson.day) }}
                className="inline-flex min-h-12 items-center gap-3 rounded-xl bg-gradient-to-r from-teal-300 to-cyan-300 px-5 text-sm font-bold text-[#06202b] shadow-[0_8px_30px_rgba(45,212,191,0.2)] transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_35px_rgba(45,212,191,0.3)]"
              >
                {completed ? "Continue programme" : "Begin day one"}
                <ArrowRight className="size-4" />
              </Link>

              <span className="inline-flex items-center gap-2 text-xs text-slate-400">
                <Clock3 className="size-4 text-teal-300" />
                {lesson.duration} minutes · at your own pace
              </span>
            </div>

            <div className="mt-8 flex items-center gap-3 border-t border-white/10 pt-5">
              <div className="flex gap-1.5">
                {[1, 2, 3].map((item) => (
                  <span
                    key={item}
                    className="size-1.5 rounded-full bg-teal-300 shadow-[0_0_8px_rgba(45,212,191,0.4)]"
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
              className="group flex flex-col justify-between gap-5 rounded-[22px] border border-violet-300/15 bg-gradient-to-r from-violet-500/[0.10] to-white/[0.025] p-5 transition-all hover:border-violet-300/30 hover:bg-violet-500/[0.13] sm:flex-row sm:items-center sm:p-6"
            >
              <div className="flex items-start gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-violet-300/20 bg-violet-400/10 text-violet-300">
                  <ClipboardCheck className="size-5" />
                </div>

                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-violet-300">
                    Personalised guidance
                  </p>
                  <h2 className="mt-2 font-display text-xl font-semibold tracking-tight text-white">
                    Understand your starting point.
                  </h2>
                  <p className="mt-2 max-w-md text-xs leading-5 text-slate-400">
                    An 18-question wellbeing reflection can help identify
                    useful areas to focus on. About 6 minutes.
                  </p>
                </div>
              </div>

              <span className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-violet-300/20 bg-violet-400/10 px-4 text-xs font-bold text-violet-200 transition-all group-hover:bg-violet-400/20">
                Take assessment
                <ArrowUpRight className="size-4" />
              </span>
            </Link>
          )}

          {/* Recommendation */}
          {latestAssessment && recommendations[0] && (
            <Link
              to="/tools/exercises"
              className="group flex items-center gap-4 rounded-[22px] border border-teal-300/15 bg-gradient-to-r from-teal-400/[0.10] to-white/[0.02] p-5 transition-all hover:border-teal-300/30"
            >
              <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-teal-300/15 bg-teal-300/10 text-teal-300">
                <Sparkles className="size-5" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-teal-300">
                  Suggested for you
                </p>
                <p className="mt-1 truncate text-sm font-bold text-white">
                  {recommendations[0].exercise}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Based on your latest wellbeing reflection
                </p>
              </div>

              <ChevronRight className="size-5 shrink-0 text-teal-300 transition-transform group-hover:translate-x-1" />
            </Link>
          )}

          {/* Wellbeing tools */}
          <section>
            <div className="mb-4 flex items-end justify-between gap-4">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-teal-300">
                  Explore your tools
                </p>
                <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-white">
                  Support, when you need it.
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Practical exercises for wherever today finds you.
                </p>
              </div>

              <Link
                to="/tools"
                className="hidden items-center gap-1 text-xs font-bold text-teal-300 transition-colors hover:text-white sm:inline-flex"
              >
                All tools
                <ArrowRight className="size-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Link
                to="/tools/breathing"
                className="group relative overflow-hidden rounded-[22px] border border-teal-300/15 bg-gradient-to-br from-[#103b40] to-[#102532] p-5 transition-all hover:-translate-y-1 hover:border-teal-300/35 hover:shadow-[0_15px_40px_rgba(20,184,166,0.1)] sm:p-6"
              >
                <div className="pointer-events-none absolute -right-8 -top-8 size-32 rounded-full bg-teal-300/10 blur-3xl" />

                <div className="relative flex items-center justify-between">
                  <div className="flex size-11 items-center justify-center rounded-2xl border border-teal-300/20 bg-teal-300/10 text-teal-200">
                    <Wind className="size-5" />
                  </div>
                  <ArrowUpRight className="size-4 text-teal-300 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>

                <h3 className="relative mt-7 font-display text-xl font-semibold text-white">
                  Breathe
                </h3>
                <p className="relative mt-2 text-[11px] leading-5 text-slate-300">
                  Guided breathing patterns from 1–5 minutes.
                </p>
                <p className="relative mt-5 text-[9px] font-bold uppercase tracking-[0.16em] text-teal-300">
                  Explore breathing
                </p>
              </Link>

              <Link
                to="/tools/relaxation"
                className="group relative overflow-hidden rounded-[22px] border border-amber-300/15 bg-gradient-to-br from-[#3a3026] to-[#242432] p-5 transition-all hover:-translate-y-1 hover:border-amber-300/30 hover:shadow-[0_15px_40px_rgba(245,158,11,0.08)] sm:p-6"
              >
                <div className="pointer-events-none absolute -right-8 -top-8 size-32 rounded-full bg-amber-300/10 blur-3xl" />

                <div className="relative flex items-center justify-between">
                  <div className="flex size-11 items-center justify-center rounded-2xl border border-amber-300/20 bg-amber-300/10 text-amber-200">
                    <Flower2 className="size-5" />
                  </div>
                  <ArrowUpRight className="size-4 text-amber-300 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>

                <h3 className="relative mt-7 font-display text-xl font-semibold text-white">
                  Unwind
                </h3>
                <p className="relative mt-2 text-[11px] leading-5 text-slate-300">
                  Grounding, mindfulness and relaxation practices.
                </p>
                <p className="relative mt-5 text-[9px] font-bold uppercase tracking-[0.16em] text-amber-300">
                  Explore relaxation
                </p>
              </Link>
            </div>

            <Link
              to="/tools"
              className="mt-3 flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.035] text-xs font-bold text-slate-300 transition-colors hover:border-teal-300/30 hover:text-teal-300 sm:hidden"
            >
              Explore all wellbeing tools
              <ArrowRight className="size-4" />
            </Link>
          </section>
        </div>

        {/* Daily check-in */}
        <div className="h-fit rounded-[24px] border border-white/10 bg-white/[0.035] p-3 shadow-[0_20px_60px_rgba(0,0,0,0.18)] backdrop-blur-xl xl:sticky xl:top-24">
          <div className="rounded-[18px] border border-teal-300/10 bg-gradient-to-br from-[#12313c] to-[#111e30] p-5 sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex size-10 items-center justify-center rounded-xl border border-teal-300/20 bg-teal-300/10 text-teal-300">
                <Activity className="size-5" />
              </div>
              <span className="rounded-full border border-teal-300/15 bg-teal-300/[0.07] px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-teal-200">
                Your daily moment
              </span>
            </div>

            <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-teal-300">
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
            <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-teal-300">
              Your journey
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-white">
              Your progress at a glance.
            </h2>
          </div>

          <Link
            to="/progress"
            className="inline-flex items-center gap-1 text-xs font-bold text-teal-300 transition-colors hover:text-white"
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
            label={latestAssessment && isLegacyAssessment(latestAssessment) ? "Legacy score" : "Wellbeing score"}
            value={latestAssessment?.score ?? "—"}
            icon={<Sparkles className="size-5" />}
            detail={latestAssessment && isLegacyAssessment(latestAssessment) ? "Original · not comparable" : "Latest reflection"}
            accent="amber"
          />
        </div>
      </section>

      {/* Recent activity */}
      <section>
        <div className="mb-4 flex items-end justify-between">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-teal-300">
              Keep moving forward
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-white">
              Recent activity.
            </h2>
          </div>

          <Link
            to="/progress"
            className="text-xs font-bold text-teal-300 transition-colors hover:text-white"
          >
            View history
          </Link>
        </div>

        <div className="overflow-hidden rounded-[22px] border border-white/10 bg-white/[0.035]">
          {state.activities.length === 0 ? (
            <div className="px-6 py-10 text-center">
              <div className="mx-auto flex size-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-slate-400">
                <TimerReset className="size-5" />
              </div>
              <h3 className="mt-4 text-sm font-bold text-white">
                Your journey starts here.
              </h3>
              <p className="mx-auto mt-2 max-w-sm text-xs leading-5 text-slate-400">
                Your completed lessons, practices and check-ins will appear
                here as you use Mind Reliever.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-white/[0.07]">
              {state.activities.slice(0, 4).map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-white/[0.035]"
                >
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-teal-300/15 bg-teal-300/[0.08] text-teal-300">
                    <Check className="size-5" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-white">
                      {activity.title}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-400">
                      {formatActivityDate(activity.completedAt)}
                    </p>
                  </div>

                  {activity.minutes !== undefined && (
                    <span className="shrink-0 rounded-lg border border-white/[0.07] bg-white/[0.035] px-3 py-2 text-[10px] font-semibold text-slate-400">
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
      <div className="flex items-start gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.025] px-5 py-4">
        <div className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg bg-white/[0.06] text-slate-400">
          <Sparkles className="size-3.5" />
        </div>
        <p className="text-[10px] leading-5 text-slate-400">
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
    teal: "border-teal-300/15 bg-teal-300/10 text-teal-300",
    violet: "border-violet-300/15 bg-violet-300/10 text-violet-300",
    blue: "border-sky-300/15 bg-sky-300/10 text-sky-300",
    amber: "border-amber-300/15 bg-amber-300/10 text-amber-300",
  };

  return (
    <div className="group rounded-[20px] border border-white/10 bg-white/[0.035] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-teal-300/20 hover:bg-white/[0.055] sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <div className={`flex size-10 items-center justify-center rounded-xl border ${accents[accent]}`}>
          {icon}
        </div>
        <ArrowUpRight className="size-4 text-slate-600 transition-colors group-hover:text-teal-300" />
      </div>

      <p className="mt-6 font-display text-3xl font-semibold tracking-tight text-white">
        {value}
      </p>

      <p className="mt-1 text-xs font-bold text-slate-200">{label}</p>
      <p className="mt-1 text-[10px] text-slate-500">{detail}</p>
    </div>
  );
}
