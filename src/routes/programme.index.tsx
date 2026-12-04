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
    <div className="min-h-screen bg-[#f8faf9] text-slate-900">
      <div className="mx-auto max-w-7xl space-y-9">

        {/* INTRODUCTION */}
        <section className="relative overflow-hidden rounded-[2rem] border border-[#e6eeeb] bg-white px-6 py-8 shadow-sm sm:px-9 sm:py-10">
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-teal-50/80 blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 right-1/4 h-32 w-32 rounded-full bg-emerald-50/70 blur-3xl" />

          <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="max-w-2xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-100 bg-teal-50/80 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-teal-800">
                <Sparkles className="size-3.5" />
                Your guided wellbeing journey
              </div>

              <h1 className="font-display text-3xl font-semibold leading-[1.15] tracking-tight text-slate-900 sm:text-5xl">
                Small steps.
                <span className="mt-1 block text-teal-700">
                  Meaningful progress.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
                A guided 15-day programme to help you understand everyday
                anxiety, develop practical skills and build healthier habits
                at your own pace.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium text-slate-500">
                <span className="inline-flex items-center gap-2">
                  <BookOpen className="size-4 text-teal-700" />
                  15 guided lessons
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock3 className="size-4 text-teal-700" />
                  Short daily sessions
                </span>
                <span className="inline-flex items-center gap-2">
                  <Target className="size-4 text-teal-700" />
                  Work at your pace
                </span>
              </div>
            </div>

            <div className="relative flex items-center justify-center lg:justify-end">
              <div className="flex size-36 flex-col items-center justify-center rounded-full border-[8px] border-teal-50 bg-white shadow-sm sm:size-44">
                <span className="font-display text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
                  {completed}
                  <span className="text-2xl text-slate-300">/15</span>
                </span>
                <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.15em] text-slate-500">
                  Days completed
                </span>
              </div>
              <div className="absolute -bottom-1 right-0 flex size-10 items-center justify-center rounded-full border-4 border-white bg-teal-700 text-white shadow-sm lg:right-1">
                <Sparkles className="size-4" />
              </div>
            </div>
          </div>
        </section>

        {/* PROGRAMME PROGRESS */}
        <section className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex-1">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-teal-800">
                    Your progress
                  </p>
                  <h2 className="mt-2 font-display text-xl font-semibold text-slate-900">
                    Keep moving forward
                  </h2>
                </div>

                <span className="rounded-full bg-teal-50 px-3 py-1.5 text-xs font-bold tabular-nums text-teal-800">
                  {percentage}% complete
                </span>
              </div>

              <div
                className="mt-5 h-2.5 overflow-hidden rounded-full bg-slate-100"
                role="progressbar"
                aria-label="Programme progress"
                aria-valuenow={percentage}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-teal-700 to-emerald-500 transition-all duration-700"
                  style={{ width: `${percentage}%` }}
                />
              </div>

              <p className="mt-3 text-xs leading-6 text-slate-500">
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
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-teal-800 px-6 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-teal-900 hover:shadow-md sm:w-auto"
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
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-teal-800">
                Your learning path
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                Your daily lessons
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
                Each lesson introduces an idea, gives you something practical
                to try and offers space to reflect.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <Check className="size-4 text-teal-700" />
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
                          ? "bg-teal-700 text-white"
                          : unlocked
                            ? "bg-teal-50 text-teal-800"
                            : "bg-slate-100 text-slate-400"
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
                        <span className="rounded-full bg-teal-700 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide text-white">
                          Up next
                        </span>
                      )}

                      {isSuggested && (
                        <span className="rounded-full border border-violet-100 bg-violet-50 px-2.5 py-1 text-[9px] font-semibold text-violet-700">
                          Suggested for you
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-6 flex-1">
                    <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-teal-800">
                      Day {lesson.day}
                      <span className="size-1 rounded-full bg-slate-300" />
                      <span className="flex items-center gap-1 font-medium tracking-normal text-slate-400">
                        <Clock3 className="size-3" />
                        {lesson.duration} min
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-semibold leading-7 text-slate-900">
                      {lesson.title}
                    </h3>

                    <p className="mt-3 text-xs leading-6 text-slate-500">
                      {lesson.subtitle}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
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
                  className={`group flex min-h-[18rem] flex-col rounded-2xl border bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-teal-200 hover:shadow-lg hover:shadow-slate-200/60 ${
                    isNext
                      ? "border-teal-200 ring-1 ring-teal-100"
                      : "border-slate-200/80"
                  }`}
                >
                  {content}
                </Link>
              ) : (
                <div
                  key={lesson.day}
                  aria-label={`Day ${lesson.day}: ${lesson.title}, locked`}
                  className="flex min-h-[18rem] flex-col rounded-2xl border border-slate-200/60 bg-slate-50/80 p-5 opacity-65"
                >
                  {content}
                </div>
              );
            })}
          </div>
        </section>

        {/* CLOSING NOTE */}
        <div className="rounded-2xl border border-teal-100/80 bg-teal-50/60 px-5 py-5 sm:px-7">
          <div className="flex items-start gap-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-white text-teal-800 shadow-sm">
              <Sparkles className="size-4" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-800">
                Progress at your own pace
              </h3>
              <p className="mt-1 text-xs leading-6 text-slate-600">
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
