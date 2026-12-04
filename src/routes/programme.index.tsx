
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  Clock3,
  LockKeyhole,
  RotateCcw,
  Sparkles,
  BookOpen,
  Target,
} from "lucide-react";
import { lessons } from "@/data/programme";
import {
  isDayUnlocked,
  nextLesson,
  recommendedAreas,
} from "@/lib/wellbeing";
import { useWellbeing } from "@/state/wellbeing";

export const Route = createFileRoute("/programme/")({
  head: () => ({
    meta: [
      { title: "Your 15-day programme · Mind Reliever" },
      {
        name: "description",
        content:
          "A progressive 15-day guided programme for understanding everyday anxiety and building practical wellbeing skills.",
      },
      { property: "og:title", content: "Your 15-day programme · Mind Reliever" },
      {
        property: "og:description",
        content:
          "Fifteen original guided lessons with practical exercises and private reflections.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ProgrammePage,
});

function ProgrammePage() {
  const { state } = useWellbeing();

  const completed = state.completedDays.length;
  const next = nextLesson(state.completedDays);
  const latest = state.assessments[0];

  const recommendedDays = latest
    ? recommendedAreas(latest.areas).map((item) => item.lesson)
    : [];

  const percentage = Math.round((completed / 15) * 100);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0b1428] text-white">
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-40 -top-40 size-[32rem] rounded-full bg-blue-500/10 blur-[120px]" />
        <div className="absolute -left-40 top-[35rem] size-[30rem] rounded-full bg-teal-500/10 blur-[120px]" />
        <div className="absolute right-1/4 top-[75rem] size-96 rounded-full bg-indigo-500/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl space-y-9 px-1 pb-10">

        {/* INTRODUCTION */}
        <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#172944] via-[#14243e] to-[#102b3d] px-6 py-9 shadow-2xl shadow-black/20 sm:px-10 sm:py-12">
          <div className="pointer-events-none absolute -right-16 -top-24 size-80 rounded-full bg-teal-400/10 blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 right-1/3 size-48 rounded-full bg-blue-400/10 blur-3xl" />

          <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="max-w-2xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-300/20 bg-teal-300/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-teal-300">
                <Sparkles className="size-3.5" />
                Your guided wellbeing journey
              </div>

              <h1 className="font-display text-3xl font-semibold leading-[1.15] tracking-tight text-white sm:text-5xl">
                Small steps.
                <span className="mt-2 block bg-gradient-to-r from-teal-300 to-cyan-300 bg-clip-text text-transparent">
                  Meaningful progress.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                A guided 15-day programme to help you understand everyday
                anxiety, develop practical skills and build healthier habits
                at your own pace.
              </p>

              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-4 text-xs font-medium text-slate-300">
                <span className="inline-flex items-center gap-2">
                  <BookOpen className="size-4 text-teal-300" />
                  15 guided lessons
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock3 className="size-4 text-teal-300" />
                  Short daily sessions
                </span>
                <span className="inline-flex items-center gap-2">
                  <Target className="size-4 text-teal-300" />
                  Work at your pace
                </span>
              </div>
            </div>

            <div className="relative flex items-center justify-center lg:pr-5">
              <div className="relative flex size-40 flex-col items-center justify-center rounded-full border border-teal-300/20 bg-[#0d2035]/80 shadow-[0_0_60px_rgba(45,212,191,0.10)] sm:size-48">
                <div className="absolute inset-2 rounded-full border border-white/5" />
                <span className="font-display text-5xl font-semibold tracking-tight text-white">
                  {completed}
                  <span className="text-2xl text-slate-500">/15</span>
                </span>
                <span className="mt-2 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                  Days completed
                </span>
                <div className="absolute -bottom-2 -right-2 flex size-11 items-center justify-center rounded-2xl border border-teal-300/30 bg-teal-400 text-[#08202b] shadow-lg shadow-teal-500/20">
                  <Sparkles className="size-5" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROGRAMME PROGRESS */}
        <section className="rounded-3xl border border-white/10 bg-[#14233a]/90 p-6 shadow-xl shadow-black/10 sm:p-8">
          <div className="flex flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex-1">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-teal-300">
                    Your progress
                  </p>
                  <h2 className="mt-2 font-display text-xl font-semibold text-white">
                    Keep moving forward
                  </h2>
                </div>

                <span className="rounded-full border border-teal-300/20 bg-teal-300/10 px-3 py-1.5 text-xs font-bold tabular-nums text-teal-300">
                  {percentage}% complete
                </span>
              </div>

              <div
                className="mt-6 h-3 overflow-hidden rounded-full bg-[#091629]"
                role="progressbar"
                aria-label="Programme progress"
                aria-valuenow={percentage}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-teal-400 to-cyan-300 shadow-[0_0_14px_rgba(45,212,191,0.35)] transition-all duration-700"
                  style={{ width: `${percentage}%` }}
                />
              </div>

              <p className="mt-4 text-xs leading-6 text-slate-400">
                {completed === 0
                  ? "Your journey starts with one small step. Day one is ready when you are."
                  : completed === 15
                    ? "You've completed all fifteen days. You can revisit any lesson whenever you wish."
                    : `${completed} of 15 lessons completed. Your next step is day ${next.day}.`}
              </p>
            </div>

            <div className="shrink-0">
              <Link
                to="/programme/$day"
                params={{ day: String(next.day) }}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-teal-400 px-6 text-sm font-bold text-[#09202b] shadow-lg shadow-teal-500/15 transition-all hover:-translate-y-0.5 hover:bg-teal-300 hover:shadow-teal-500/25 sm:w-auto"
              >
                {completed === 15
                  ? "Review your programme"
                  : completed === 0
                    ? "Start day one"
                    : `Continue day ${next.day}`}
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* LESSONS HEADING */}
        <section>
          <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-teal-300">
                Your learning path
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Your daily lessons
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400">
                Each lesson introduces an idea, gives you something practical
                to try and offers space to reflect.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 text-xs font-medium text-slate-400">
              <Check className="size-4 text-teal-300" />
              {completed} of 15 completed
            </div>
          </div>

          {/* LESSON CARDS */}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {lessons.map((lesson) => {
              const isComplete = state.completedDays.includes(lesson.day);
              const unlocked = isDayUnlocked(
                lesson.day,
                state.completedDays,
              );
              const isNext =
                unlocked && !isComplete && lesson.day === next.day;
              const isSuggested = recommendedDays.includes(lesson.day);

              const content = (
                <>
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`flex size-12 shrink-0 items-center justify-center rounded-2xl text-sm font-bold ${
                        isComplete
                          ? "bg-teal-400 text-[#09202b]"
                          : unlocked
                            ? "bg-[#e7f8f5] text-teal-800"
                            : "bg-slate-700/70 text-slate-400"
                      }`}
                    >
                      {isComplete ? (
                        <Check className="size-5" />
                      ) : unlocked ? (
                        String(lesson.day).padStart(2, "0")
                      ) : (
                        <LockKeyhole className="size-4" />
                      )}
                    </div>

                    <div className="flex flex-wrap justify-end gap-2">
                      {isNext && (
                        <span className="rounded-full bg-teal-400 px-3 py-1 text-[9px] font-bold uppercase tracking-wide text-[#09202b]">
                          Up next
                        </span>
                      )}

                      {isSuggested && (
                        <span className="rounded-full border border-violet-300/30 bg-violet-100 px-3 py-1 text-[9px] font-bold text-violet-800">
                          Suggested for you
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-6 flex-1">
                    <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-teal-700">
                      Day {lesson.day}
                      <span className="size-1 rounded-full bg-slate-300" />
                      <span className="flex items-center gap-1 font-medium tracking-normal text-slate-500">
                        <Clock3 className="size-3" />
                        {lesson.duration} min
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-semibold leading-7 text-[#13243b]">
                      {lesson.title}
                    </h3>

                    <p className="mt-3 text-xs leading-6 text-slate-600">
                      {lesson.subtitle}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4">
                    <span
                      className={`text-[11px] font-semibold ${
                        isComplete
                          ? "text-teal-800"
                          : unlocked
                            ? "text-slate-600"
                            : "text-slate-400"
                      }`}
                    >
                      {isComplete
                        ? "Completed · Review lesson"
                        : unlocked
                          ? "Explore this lesson"
                          : `Complete day ${lesson.day - 1} to unlock`}
                    </span>

                    {unlocked &&
                      (isComplete ? (
                        <RotateCcw className="size-4 text-teal-700" />
                      ) : (
                        <ArrowRight className="size-4 text-teal-700 transition-transform group-hover:translate-x-1" />
                      ))}
                  </div>
                </>
              );

              return unlocked ? (
                <Link
                  key={lesson.day}
                  to="/programme/$day"
                  params={{ day: String(lesson.day) }}
                  className={`group flex min-h-[18rem] flex-col rounded-2xl border bg-gradient-to-br from-white to-[#f3f8fa] p-5 shadow-lg shadow-black/10 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20 ${
                    isNext
                      ? "border-teal-300 ring-2 ring-teal-400/20"
                      : "border-white/70 hover:border-teal-300/70"
                  }`}
                >
                  {content}
                </Link>
              ) : (
                <div
                  key={lesson.day}
                  aria-label={`Day ${lesson.day}: ${lesson.title}, locked`}
                  className="flex min-h-[18rem] flex-col rounded-2xl border border-white/10 bg-[#17243a] p-5 opacity-60"
                >
                  {content}
                </div>
              );
            })}
          </div>
        </section>

        {/* CLOSING NOTE */}
        <div className="rounded-2xl border border-teal-300/15 bg-gradient-to-r from-[#142b3c] to-[#14243a] px-5 py-6 sm:px-7">
          <div className="flex items-start gap-4">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-teal-300/20 bg-teal-300/10 text-teal-300">
              <Sparkles className="size-4" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">
                Progress at your own pace
              </h3>
              <p className="mt-2 text-xs leading-6 text-slate-400">
                There is no need to rush. Take the time you need with each
                lesson and return to previous exercises whenever they are
                useful to you.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

