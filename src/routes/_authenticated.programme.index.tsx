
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
  CalendarDays,
  Leaf,
} from "lucide-react";
import { getProgrammeLessons } from "@/data/programmes";
import type { ProgrammeId } from "@/data/programmes";
import { isDayUnlocked, nextLesson } from "@/lib/wellbeing";
import { useWellbeing } from "@/state/wellbeing";

export const Route = createFileRoute("/_authenticated/programme/")({
  head: () => ({
    meta: [
      { title: "Your wellbeing programmes · Mind Reliever" },
      {
        name: "description",
        content:
          "Choose a guided 30-day, 90-day or 365-day wellbeing programme and build practical skills at your own pace.",
      },
      {
        property: "og:title",
        content: "Your wellbeing programmes · Mind Reliever",
      },
      {
        property: "og:description",
        content:
          "Three guided wellbeing journeys to support lasting personal growth.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ProgrammePage,
});

const programmeOptions: {
  id: ProgrammeId;
  title: string;
  duration: number;
  description: string;
  focus: string;
  icon: typeof Leaf;
}[] = [
  {
    id: "30-day",
    title: "30-day programme",
    duration: 30,
    description:
      "Build a stronger foundation for everyday wellbeing with practical skills you can begin using straight away.",
    focus: "Build your foundations",
    icon: Leaf,
  },
  {
    id: "90-day",
    title: "90-day programme",
    duration: 90,
    description:
      "Explore deeper patterns, develop confidence and strengthen the skills that support lasting change.",
    focus: "Create lasting change",
    icon: Target,
  },
  {
    id: "365-day",
    title: "365-day programme",
    duration: 365,
    description:
      "A year-long journey through self-awareness, emotional wellbeing, resilience, relationships and personal growth.",
    focus: "Your year of wellbeing",
    icon: CalendarDays,
  },
];

function ProgrammePage() {
  const { state, setActiveProgramme } = useWellbeing();

  const activeProgrammeId = state.activeProgrammeId ?? "30-day";

  const activeOption =
    programmeOptions.find((item) => item.id === activeProgrammeId) ??
    programmeOptions[0];

  const progress = state.programmeProgress?.[activeProgrammeId];

  const completedDays =
    progress?.completedDays ??
    (activeProgrammeId === "30-day" ? state.completedDays : []);

  const lessons = getProgrammeLessons(activeProgrammeId);

  const completed = completedDays.length;
  const next = nextLesson(
    completedDays,
    activeOption.duration,
    lessons,
  );

  const percentage = Math.min(
    100,
    Math.round((completed / activeOption.duration) * 100),
  );

  const isComplete = completed >= activeOption.duration;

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
                Choose the wellbeing journey that feels right for you.
                Develop practical skills, understand yourself better and
                make progress at your own pace.
              </p>

              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-4 text-xs font-medium text-white/80">
                <span className="inline-flex items-center gap-2">
                  <BookOpen className="size-4 text-[#D8E6CF]" />
                  Three guided programmes
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock3 className="size-4 text-[#D8E6CF]" />
                  Practical daily lessons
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
                  <span className="text-2xl text-white/50">
                    /{activeOption.duration}
                  </span>
                </span>
                <span className="mt-2 text-center text-[10px] font-bold uppercase tracking-[0.18em] text-white/65">
                  Days completed
                </span>
                <div className="absolute -bottom-2 -right-2 flex size-11 items-center justify-center rounded-2xl border border-[#D8E6CF]/40 bg-[#D8E6CF] text-[#294B32] shadow-lg">
                  <Sparkles className="size-5" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROGRAMME CHOICES */}
        <section>
          <div className="mb-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#66805F]">
              Choose your journey
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#294B32] sm:text-3xl">
              Three ways to grow
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#69766A]">
              Each programme offers a different journey. Choose the
              timeframe that suits your needs. You can switch between
              programmes whenever you wish.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {programmeOptions.map((option) => {
              const Icon = option.icon;
              const optionProgress =
                state.programmeProgress?.[option.id];

              const optionCompleted =
                optionProgress?.completedDays?.length ??
                (option.id === "30-day"
                  ? state.completedDays.length
                  : 0);

              const optionPercentage = Math.min(
                100,
                Math.round(
                  (optionCompleted / option.duration) * 100,
                ),
              );

              const selected = activeProgrammeId === option.id;

              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setActiveProgramme(option.id)}
                  aria-pressed={selected}
                  className={`flex h-full flex-col rounded-3xl border p-6 text-left transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${
                    selected
                      ? "border-[#668D5F] bg-[#F0F5EC] shadow-md ring-2 ring-[#9BB895]/30"
                      : "border-[#DCE4D7] bg-white/85 shadow-sm hover:border-[#A8BE9F]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-[#E5EDE1] text-[#365D3F]">
                      <Icon className="size-6" />
                    </div>

                    {selected ? (
                      <span className="rounded-full bg-[#294B32] px-3 py-1.5 text-[9px] font-bold uppercase tracking-wide text-white">
                        Selected
                      </span>
                    ) : (
                      <span className="rounded-full border border-[#DCE4D7] bg-white px-3 py-1.5 text-[9px] font-bold uppercase tracking-wide text-[#66805F]">
                        Choose programme
                      </span>
                    )}
                  </div>

                  <h3 className="mt-6 font-display text-xl font-semibold text-[#294B32]">
                    {option.title}
                  </h3>

                  <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#66805F]">
                    {option.focus}
                  </p>

                  <p className="mt-4 flex-1 text-sm leading-6 text-[#69766A]">
                    {option.description}
                  </p>

                  <div className="mt-6 border-t border-[#DCE4D7] pt-5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#294B32]">
                        Your progress
                      </span>
                      <span className="tabular-nums text-[#69766A]">
                        {optionCompleted}/{option.duration} days
                      </span>
                    </div>

                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#E1E8DD]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#527B50] to-[#8EAD7C]"
                        style={{ width: `${optionPercentage}%` }}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* ACTIVE PROGRAMME PROGRESS */}
        <section className="rounded-3xl border border-[#DCE4D7] bg-white/80 p-6 shadow-sm sm:p-8">
          <div className="flex flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex-1">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#66805F]">
                    {activeOption.title}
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
                  : isComplete
                    ? "You've completed this programme. You can revisit any lesson whenever you wish."
                    : `${completed} of ${activeOption.duration} lessons completed. Your next step is day ${next.day}.`}
              </p>
            </div>

            <div className="shrink-0">
              <Link
                to="/programme/$day"
                params={{ day: String(next.day) }}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#294B32] px-6 text-sm font-bold text-white shadow-md shadow-[#294B32]/15 transition-all hover:-translate-y-0.5 hover:bg-[#365D3F] sm:w-auto"
              >
                {isComplete
                  ? "Review your programme"
                  : completed === 0
                    ? "Start day one"
                    : `Continue day ${next.day}`}
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* LESSONS */}
        <section>
          <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#66805F]">
                Your learning path
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#294B32] sm:text-3xl">
                {activeOption.title} lessons
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-[#69766A]">
                Each lesson introduces an idea, gives you something
                practical to try and offers space to reflect.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#69766A]">
              <Check className="size-4 text-[#66805F]" />
              {completed} of {activeOption.duration} completed
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {lessons.map((lesson) => {
              const lessonComplete =
                completedDays.includes(lesson.day);

              const unlocked = isDayUnlocked(
                lesson.day,
                completedDays,
                activeOption.duration,
              );

              const isNext =
                unlocked &&
                !lessonComplete &&
                lesson.day === next.day;

              return (
                <div key={`${activeProgrammeId}-${lesson.day}`}>
                  {unlocked ? (
                    <Link
                      to="/programme/$day"
                      params={{ day: String(lesson.day) }}
                      className={`group flex min-h-[18rem] flex-col rounded-2xl border bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#294B32]/10 ${
                        isNext
                          ? "border-[#9BB895] ring-2 ring-[#9BB895]/25"
                          : "border-[#E1E7DD] hover:border-[#A8BE9F]"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div
                          className={`flex size-12 shrink-0 items-center justify-center rounded-2xl text-sm font-bold ${
                            lessonComplete
                              ? "bg-[#294B32] text-white"
                              : "bg-[#E5EDE1] text-[#365D3F]"
                          }`}
                        >
                          {lessonComplete ? (
                            <Check className="size-5" />
                          ) : (
                            String(lesson.day).padStart(2, "0")
                          )}
                        </div>

                        {isNext && (
                          <span className="rounded-full bg-[#294B32] px-3 py-1 text-[9px] font-bold uppercase tracking-wide text-white">
                            Up next
                          </span>
                        )}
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
                            lessonComplete
                              ? "text-[#527B50]"
                              : "text-[#69766A]"
                          }`}
                        >
                          {lessonComplete
                            ? "Completed · Review lesson"
                            : "Explore this lesson"}
                        </span>

                        {lessonComplete ? (
                          <RotateCcw className="size-4 text-[#527B50]" />
                        ) : (
                          <ArrowRight className="size-4 text-[#527B50] transition-transform group-hover:translate-x-1" />
                        )}
                      </div>
                    </Link>
                  ) : (
                    <div
                      aria-label={`Day ${lesson.day}: ${lesson.title}, locked`}
                      className="flex min-h-[18rem] flex-col rounded-2xl border border-[#E3E7E0] bg-[#EEF0EA] p-5 opacity-75"
                    >
                      <div className="flex size-12 items-center justify-center rounded-2xl bg-[#ECEFE9] text-[#929B90]">
                        <LockKeyhole className="size-4" />
                      </div>

                      <div className="mt-6 flex-1">
                        <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#788378]">
                          Day {lesson.day}
                        </p>
                        <h3 className="mt-3 font-display text-xl font-semibold leading-7 text-[#69766A]">
                          {lesson.title}
                        </h3>
                        <p className="mt-3 text-xs leading-6 text-[#899287]">
                          {lesson.subtitle}
                        </p>
                      </div>

                      <div className="mt-6 border-t border-[#DDE2D9] pt-4 text-[11px] font-semibold text-[#899287]">
                        Complete day {lesson.day - 1} to unlock
                      </div>
                    </div>
                  )}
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
                There is no need to rush. Take the time you need with
                each lesson and return to previous exercises whenever
                they are useful to you.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}



