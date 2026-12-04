
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  Clock3,
  LockKeyhole,
  RotateCcw,
  Sparkles,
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
    <div className="min-h-screen bg-white text-slate-900">
      <div className="mb-9 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-100 bg-teal-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-teal-800">
            <Sparkles className="size-3.5" />
            Your guided path
          </div>

          <h1 className="max-w-2xl font-display text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            Fifteen days.
            <span className="block text-teal-700">
              One gentler step at a time.
            </span>
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-500">
            Short lessons combine clear ideas, a practical exercise, and space
            to reflect. Complete each day to unlock the next.
          </p>
        </div>

        <div className="flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-xs font-medium text-slate-600">
          <Sparkles className="size-4 text-teal-700" />
          Personalised by your reflections
        </div>
      </div>

      <section className="mb-9 overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-[#f0f8f6] via-[#f7faf9] to-white p-6 sm:p-8">
        <div className="grid gap-7 sm:grid-cols-[1fr_auto] sm:items-center">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-700">
                Your programme
              </p>
              <p className="text-sm font-semibold tabular-nums text-teal-800">
                {percentage}% complete
              </p>
            </div>

            <div
              className="mt-4 h-2 overflow-hidden rounded-full bg-slate-200"
              role="progressbar"
              aria-label="Programme progress"
              aria-valuenow={percentage}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full rounded-full bg-teal-700 transition-all duration-500"
                style={{ width: `${percentage}%` }}
              />
            </div>

            <p className="mt-4 text-xs leading-6 text-slate-500">
              {completed === 0
                ? "Day one is ready when you are."
                : completed === 15
                  ? "All fifteen days are complete. Every lesson remains open to revisit."
                  : `${completed} day${completed === 1 ? "" : "s"} complete · Day ${next.day} is ready next.`}
            </p>
          </div>

          <Link
            to="/programme/$day"
            params={{ day: String(next.day) }}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-teal-800 px-6 text-sm font-semibold text-white transition-colors hover:bg-teal-900"
          >
            {completed === 15 ? "Review your plan" : `Continue day ${next.day}`}
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-semibold text-slate-900">
            Your daily lessons
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Work through each day at your own pace.
          </p>
        </div>

        <p className="text-xs font-medium text-slate-500">
          {completed} of 15 completed
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {lessons.map((lesson) => {
          const isComplete = state.completedDays.includes(lesson.day);
          const unlocked = isDayUnlocked(lesson.day, state.completedDays);
          const isNext = unlocked && !isComplete && lesson.day === next.day;
          const isSuggested = recommendedDays.includes(lesson.day);

          const content = (
            <>
              <div className="flex items-start justify-between gap-3">
                <span
                  className={`flex size-11 shrink-0 items-center justify-center rounded-2xl text-sm font-semibold ${
                    isComplete
                      ? "bg-teal-800 text-white"
                      : unlocked
                        ? "border border-teal-100 bg-teal-50 text-teal-800"
                        : "border border-slate-200 bg-slate-100 text-slate-400"
                  }`}
                >
                  {isComplete ? (
                    <Check className="size-5" />
                  ) : unlocked ? (
                    lesson.day
                  ) : (
                    <LockKeyhole className="size-4" />
                  )}
                </span>

                <div className="flex flex-wrap items-center justify-end gap-2">
                  {isSuggested && (
                    <span className="rounded-full border border-violet-100 bg-violet-50 px-2.5 py-1 text-[9px] font-semibold text-violet-700">
                      Suggested
                    </span>
                  )}

                  <span className="flex items-center gap-1.5 rounded-full bg-slate-50 px-2.5 py-1 text-[10px] font-medium text-slate-500">
                    <Clock3 className="size-3" />
                    {lesson.duration} min
                  </span>
                </div>
              </div>

              <div className="mt-6 flex-1">
                <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-teal-800">
                  Day {lesson.day}
                  {isNext ? " · Up next" : ""}
                </p>

                <h3 className="mt-2 font-display text-xl font-semibold leading-7 text-slate-900">
                  {lesson.title}
                </h3>

                <p className="mt-2 text-xs leading-6 text-slate-500">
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
                    ? "Completed · review"
                    : unlocked
                      ? "Open lesson"
                      : `Complete day ${lesson.day - 1} to unlock`}
                </span>

                {unlocked &&
                  (isComplete ? (
                    <RotateCcw className="size-4 text-teal-800" />
                  ) : (
                    <ArrowRight className="size-4 text-teal-800" />
                  ))}
              </div>
            </>
          );

          return unlocked ? (
            <Link
              key={lesson.day}
              to="/programme/$day"
              params={{ day: String(lesson.day) }}
              className={`group flex min-h-[17rem] flex-col rounded-2xl border bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:border-teal-200 hover:shadow-lg hover:shadow-slate-200/60 ${
                isNext
                  ? "border-teal-200 shadow-sm"
                  : "border-slate-200"
              }`}
            >
              {content}
            </Link>
          ) : (
            <div
              key={lesson.day}
              aria-label={`Day ${lesson.day}: ${lesson.title}, locked`}
              className="flex min-h-[17rem] flex-col rounded-2xl border border-slate-100 bg-slate-50/80 p-5 opacity-70"
            >
              {content}
            </div>
          );
        })}
      </div>
    </div>
  );
}
