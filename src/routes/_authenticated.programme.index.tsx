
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

export const Route = createFileRoute("/_authenticated/programme/")({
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
    <div className="relative min-h-screen overflow-hidden bg-[#F5F3EA] text-[#344238]">
      <div className="relative mx-auto max-w-7xl space-y-8 px-1 pb-10">

        {/* INTRODUCTION */}
        <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#294B32] via-[#31583B] to-[#3D6548] px-6 py-9 shadow-xl shadow-[#294B32]/10 sm:px-10 sm:py-12">
          <div className="pointer-events-none absolute -right-16 -top-24 size-80 rounded-full bg-[#B9D0AE]/15 blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 right-1/3 size-48 rounded-full bg-[#C58D70]/15 blur-3xl" />

          <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="max-w-2xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#E5EDE1]">
                <Sparkles className="size-3.5" />
                Your guided wellbeing journey
              </div>

              <h1 className="font-display text-3xl font-semibold leading-[1.15] tracking-tight text-white sm:text-5xl">
                Small steps.
                <span className="mt-2 block text-[#D8E6CF]">
                  Meaningful progress.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
                A guided 15-day programme to help you understand everyday
                anxiety, develop practical skills and build healthier habits
                at your own pace.
              </p>

              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-4 text-xs font-medium text-white/80">
                <span className="inline-flex items-center gap-2">
                  <BookOpen className="size-4 text-[#D8E6CF]" />
                  15 guided lessons
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock3 className="size-4 text-[#D8E6CF]" />
                  Short daily sessions
                </span>
                <span className="inline-flex items-center gap-2">
                  <Target className="size-4 text-[#D8E6CF]" />
                  Work at your pace
                </span>
              </div>
            </div>

            <div className="relative flex items-center justify-center lg:pr-5">
              <div className="relative flex size-40 flex-col items-center justify-center rounded-full border border-white/25 bg-white/10 shadow-[0_0_60px_rgba(0,0,0,0.12)] backdrop-blur-sm sm:size-48">
                <div className="absolute inset-2 rounded-full border border-white/10" />
                <span className="font-display text-5xl font-semibold tracking-tight text-white">
                  {completed}
                  <span className="text-2xl text-white/50">/15</span>
                </span>
                <span className="mt-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white/65">
                  Days completed
                </span>
                <div className="absolute -bottom-2 -right-2 flex size-11 items-center justify-center rounded-2xl border border-[#D8E6CF]/40 bg-[#D8E6CF] text-[#294B32] shadow-lg">
                  <Sparkles className="size-5" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROGRAMME PROGRESS */}
        <section className="rounded-3xl border border-[#DCE4D7] bg-white/80 p-6 shadow-sm sm:p-8">
          <div className="flex flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex-1">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#66805F]">
                    Your progress
                  </p>
                  <h2 className="mt-2 font-display text-xl font-semibold text-[#294B32]">
                    Keep moving forward
                  </h2>
                </div>

                <span className="rounded-full border border-[#D8E6CF] bg-[#E5EDE1] px-3 py-1.5 text-xs font-bold tabular-nums text-[#294B32]">
                  {percentage}% complete
                </span>
              </div>

              <div
                className="mt-6 h-3 overflow-hidden rounded-full bg-[#E8EDE5]"
                role="progressbar"
                aria-label="Programme progress"
                aria-valuenow={percentage}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#527B50] to-[#8EAD7C] transition-all duration-700"
                  style={{ width: `${percentage}%` }}
                />
              </div>

              <p className="mt-4 text-xs leading-6 text-[#69766A]">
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
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#294B32] px-6 text-sm font-bold text-white shadow-md shadow-[#294B32]/15 transition-all hover:-translate-y-0.5 hover:bg-[#365D3F] sm:w-auto"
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
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#66805F]">
                Your learning path
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#294B32] sm:text-3xl">
                Your daily lessons
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-[#69766A]">
                Each lesson introduces an idea, gives you something practical
                to try and offers space to reflect.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#69766A]">
              <Check className="size-4 text-[#66805F]" />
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
                          ? "bg-[#294B32] text-white"
                          : unlocked
                            ? "bg-[#E5EDE1] text-[#365D3F]"
                            : "bg-[#ECEFE9] text-[#929B90]"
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
                        <span className="rounded-full bg-[#294B32] px-3 py-1 text-[9px] font-bold uppercase tracking-wide text-white">
                          Up next
                        </span>
                      )}

                      {isSuggested && (
                        <span className="rounded-full border border-[#E8D5C8] bg-[#F7EDE7] px-3 py-1 text-[9px] font-bold text-[#875B45]">
                          Suggested for you
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-6 flex-1">
                    <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#66805F]">
                      Day {lesson.day}
                      <span className="size-1 rounded-full bg-[#C7CEC3]" />
                      <span className="flex items-center gap-1 font-medium tracking-normal text-[#788378]">
                        <Clock3 className="size-3" />
                        {lesson.duration} min
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-semibold leading-7 text-[#294B32]">
                      {lesson.title}
                    </h3>

                    <p className="mt-3 text-xs leading-6 text-[#69766A]">
                      {lesson.subtitle}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#E6EAE2] pt-4">
                    <span
                      className={`text-[11px] font-semibold ${
                        isComplete
                          ? "text-[#527B50]"
                          : unlocked
                            ? "text-[#69766A]"
                            : "text-[#9AA398]"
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
                        <RotateCcw className="size-4 text-[#527B50]" />
                      ) : (
                        <ArrowRight className="size-4 text-[#527B50] transition-transform group-hover:translate-x-1" />
                      ))}
                  </div>
                </>
              );

              return unlocked ? (
                <Link
                  key={lesson.day}
                  to="/programme/$day"
                  params={{ day: String(lesson.day) }}
                  className={`group flex min-h-[18rem] flex-col rounded-2xl border bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#294B32]/10 ${
                    isNext
                      ? "border-[#9BB895] ring-2 ring-[#9BB895]/25"
                      : "border-[#E1E7DD] hover:border-[#A8BE9F]"
                  }`}
                >
                  {content}
                </Link>
              ) : (
                <div
                  key={lesson.day}
                  aria-label={`Day ${lesson.day}: ${lesson.title}, locked`}
                  className="flex min-h-[18rem] flex-col rounded-2xl border border-[#E3E7E0] bg-[#EEF0EA] p-5 opacity-75"
                >
                  {content}
                </div>
              );
            })}
          </div>
        </section>

        {/* CLOSING NOTE */}
        <div className="rounded-2xl border border-[#DCE5D6] bg-[#E8EFE5] px-5 py-6 sm:px-7">
          <div className="flex items-start gap-4">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-[#C8D8C1] bg-white/70 text-[#527B50]">
              <Sparkles className="size-4" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#294B32]">
                Progress at your own pace
              </h3>
              <p className="mt-2 text-xs leading-6 text-[#69766A]">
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


