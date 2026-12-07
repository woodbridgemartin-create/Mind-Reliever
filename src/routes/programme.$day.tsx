
import {
  createFileRoute,
  Link,
  notFound,
  useNavigate,
} from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock3,
  Lightbulb,
  LockKeyhole,
  PenLine,
  Sparkles,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Badge, Button, Card } from "@/components/ui";
import { getLesson } from "@/data/programme";
import { readLesson } from "@/lib/programme/lesson.functions";
import { isDayUnlocked, recommendedAreas } from "@/lib/wellbeing";
import { useWellbeing } from "@/state/wellbeing";

export const Route = createFileRoute("/programme/$day")({
  loader: async ({ params }) => {
    const day = Number(params.day);

    if (!Number.isInteger(day) || !getLesson(day)) {
      throw notFound();
    }

    try {
      const lesson = await readLesson({ data: day });

      return {
        day,
        lesson,
        accessRequired: false,
      };
    } catch (error) {
      const message =
        error instanceof Error ? error.message : String(error);

      if (
        message.toLowerCase().includes(
          "an active trial or membership is required"
        )
      ) {
        return {
          day,
          lesson: null,
          accessRequired: true,
        };
      }

      throw error;
    }
  },

  head: ({ loaderData }) => {
    const lesson = loaderData?.lesson;
    const title = lesson
      ? `Day ${loaderData.day}: ${lesson.title} · Mind Reliever`
      : "Guided lesson · Mind Reliever";

    const description =
      lesson?.subtitle ?? "A guided Mind Reliever wellbeing lesson.";

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },

  component: LessonPage,
});

function LessonPage() {
  const { day, lesson, accessRequired } = Route.useLoaderData();

  const { state, hydrated, completeDay, saveReflection } = useWellbeing();
  const navigate = useNavigate();

  const [reflection, setReflection] = useState(
    state.reflections[day] ?? ""
  );

  const unlocked = isDayUnlocked(day, state.completedDays);
  const isComplete = state.completedDays.includes(day);

  const recommended = state.assessments[0]
    ? recommendedAreas(state.assessments[0].areas).some(
        (item) => item.lesson === day
      )
    : false;

  useEffect(() => {
    if (hydrated) {
      setReflection(state.reflections[day] ?? "");
    }
  }, [hydrated, day, state.reflections]);

  // MEMBERSHIP OR FREE TRIAL REQUIRED
  if (accessRequired) {
    return (
      <div className="mx-auto max-w-xl py-12">
        <Card className="rounded-3xl border border-[#D5E2D1] bg-[#FAF9F4] p-7 text-center shadow-sm sm:p-9">
          <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-[#E5EDE1] text-[#527B50]">
            <LockKeyhole className="size-7" />
          </div>

          <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-[#66805F]">
            Your wellbeing journey
          </p>

          <h1 className="mt-3 font-display text-3xl font-semibold text-[#294B32] sm:text-4xl">
            Your three-day free trial starts here
          </h1>

          <p className="mt-4 text-sm leading-7 text-[#69766A]">
            Before you can begin your guided programme, you'll need
            to activate your free three-day trial.
          </p>

          <div className="mt-6 rounded-2xl border border-[#DDE5D8] bg-white/80 p-5 text-left">
            <div className="flex items-start gap-3">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#E8EFE5] text-[#527B50]">
                <Sparkles className="size-4" />
              </div>

              <div>
                <h2 className="text-sm font-semibold text-[#294B32]">
                  Three days of programme access
                </h2>
                <p className="mt-1 text-xs leading-6 text-[#788378]">
                  Activate your eligible free trial to unlock the
                  guided lessons. No payment details are required
                  to start your trial.
                </p>
              </div>
            </div>
          </div>

          <Button
            asChild
            size="lg"
            className="mt-7 w-full bg-[#294B32] text-white hover:bg-[#365D3F]"
          >
            <Link to="/subscription">
              Activate my free trial
              <ArrowRight />
            </Link>
          </Button>

          <Link
            to="/programme"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#66805F] hover:text-[#294B32]"
          >
            <ArrowLeft className="size-4" />
            Back to my programme
          </Link>
        </Card>
      </div>
    );
  }

  if (!lesson) {
    return null;
  }

  if (!unlocked) {
    return (
      <div className="mx-auto max-w-xl py-12 text-center">
        <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-[#E5EDE1] text-[#527B50]">
          <LockKeyhole className="size-6" />
        </div>

        <h1 className="mt-6 font-display text-3xl font-semibold text-[#294B32] sm:text-4xl">
          This lesson will meet you later
        </h1>

        <p className="mt-3 text-sm leading-7 text-[#69766A]">
          Complete day {day - 1} first. The programme builds gradually, with
          time to practise each idea.
        </p>

        <Button asChild className="mt-7">
          <Link to="/programme/$day" params={{ day: String(day - 1) }}>
            <ArrowLeft />
            Return to day {day - 1}
          </Link>
        </Button>
      </div>
    );
  }

  function handleComplete() {
    completeDay(day, reflection.trim());

    toast.success(
      isComplete
        ? "Your reflection has been updated."
        : `Day ${day} complete. Day ${Math.min(day + 1, 15)} is now ready.`
    );

    void navigate({
      to: day === 15 ? "/programme/complete" : "/programme",
    });
  }

  return (
    <article className="mx-auto max-w-3xl animate-enter text-[#344238]">
      <Link
        to="/programme"
        className="mb-7 inline-flex min-h-10 items-center gap-2 text-xs font-bold text-[#66805F] transition-colors hover:text-[#294B32]"
      >
        <ArrowLeft className="size-4" />
        Your programme
      </Link>

      {/* LESSON HEADER */}
      <header className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#294B32] to-[#3D6548] px-6 py-8 shadow-lg shadow-[#294B32]/10 sm:px-9 sm:py-10">
        <div className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full bg-[#D8E6CF]/10 blur-3xl" />

        <div className="relative">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="border border-white/20 bg-white/10 text-white">
              Day {day} of 15
            </Badge>

            <Badge className="border border-white/20 bg-white/10 text-white">
              <Clock3 className="size-3.5" />
              {lesson.duration} minutes
            </Badge>

            {recommended && (
              <Badge className="border border-[#E8D5C8]/40 bg-[#F7EDE7] text-[#875B45]">
                Suggested for you
              </Badge>
            )}

            {isComplete && (
              <Badge className="border border-white/20 bg-white/10 text-white">
                <Check className="size-3.5" />
                Completed
              </Badge>
            )}
          </div>

          <p className="mt-8 text-[10px] font-bold uppercase tracking-[0.2em] text-[#D8E6CF]">
            Your guided learning journey
          </p>

          <h1 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
            {lesson.title}
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
            {lesson.introduction}
          </p>
        </div>
      </header>

      {/* LESSON CONTENT */}
      <div className="space-y-7 py-9">
        {lesson.education.map((section, index) => (
          <section
            key={section.heading}
            className="grid gap-3 rounded-2xl border border-[#E1E7DD] bg-white/80 p-5 sm:grid-cols-[2.5rem_1fr] sm:gap-5 sm:p-7"
          >
            <span className="hidden font-display text-lg font-semibold text-[#9BB895] sm:block">
              {String(index + 1).padStart(2, "0")}
            </span>

            <div>
              <h2 className="font-display text-xl font-semibold text-[#294B32] sm:text-2xl">
                {section.heading}
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#69766A]">
                {section.body}
              </p>
            </div>
          </section>
        ))}
      </div>

      {/* PRACTICAL EXERCISE */}
      <Card className="border border-[#D5E1D0] bg-[#E8EFE5] p-6 shadow-sm sm:p-8">
        <div className="flex size-11 items-center justify-center rounded-2xl bg-white text-[#527B50] shadow-sm">
          <Lightbulb className="size-5" />
        </div>

        <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#66805F]">
          Put it into practice
        </p>

        <h2 className="mt-2 font-display text-2xl font-semibold text-[#294B32] sm:text-3xl">
          {lesson.exercise.title}
        </h2>

        <ol className="mt-6 space-y-4">
          {lesson.exercise.instructions.map((instruction, index) => (
            <li
              key={instruction}
              className="flex gap-3 text-sm leading-7 text-[#465A48]"
            >
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-white text-[10px] font-bold text-[#527B50] shadow-sm">
                {index + 1}
              </span>

              <span>{instruction}</span>
            </li>
          ))}
        </ol>
      </Card>

      {/* PRIVATE REFLECTION */}
      <section className="mt-9 rounded-2xl border border-[#E1E7DD] bg-white/80 p-5 sm:p-7">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-[#E5EDE1] text-[#527B50]">
            <PenLine className="size-5" />
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-[#294B32] sm:text-2xl">
              Your private reflection
            </h2>

            <p className="mt-1 text-xs text-[#788378]">
              Take a moment to reflect on what you've learned.
            </p>
          </div>
        </div>

        <label
          htmlFor="lesson-reflection"
          className="mt-6 block text-sm font-semibold leading-6 text-[#465A48]"
        >
          {lesson.reflection}
        </label>

        <textarea
          id="lesson-reflection"
          value={reflection}
          onChange={(event) => setReflection(event.target.value)}
          className="input-calm mt-3 min-h-36 w-full resize-y rounded-xl border border-[#DCE4D7] bg-[#F9FAF6] p-4 text-sm leading-6 text-[#344238] placeholder:text-[#929B90] focus:border-[#789675] focus:outline-none focus:ring-2 focus:ring-[#9BB895]/25"
          onBlur={() => saveReflection(day, reflection.trim())}
          placeholder="Write as much or as little as feels useful…"
          maxLength={5000}
        />

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <p className="text-[10px] text-[#788378]">
            Saved only on this device
          </p>

          <Button
            variant="ghost"
            size="sm"
            className="text-[#527B50] hover:bg-[#E5EDE1] hover:text-[#294B32]"
            onClick={() => {
              saveReflection(day, reflection.trim());
              toast.success("Reflection saved.");
            }}
          >
            Save reflection
          </Button>
        </div>
      </section>

      {/* KEY TAKEAWAY */}
      <Card className="mt-8 flex items-start gap-3 border border-[#E8D5C8] bg-[#F7EDE7] p-5 sm:p-6">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#A66F52]">
          <Sparkles className="size-4" />
        </div>

        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#A66F52]">
            Remember this
          </p>

          <p className="mt-2 text-sm leading-7 text-[#795A49]">
            <span className="font-bold">Keep this with you:</span>{" "}
            {lesson.takeaway}
          </p>
        </div>
      </Card>

      {/* LESSON ACTIONS */}
      <div className="mt-8 flex flex-col-reverse gap-3 border-t border-[#DCE4D7] pt-7 sm:flex-row sm:items-center sm:justify-between">
        <Button
          variant="ghost"
          asChild
          className="text-[#66805F] hover:bg-[#E5EDE1] hover:text-[#294B32]"
        >
          <Link to="/programme">Back to all days</Link>
        </Button>

        <Button
          size="lg"
          onClick={handleComplete}
          className="bg-[#294B32] text-white hover:bg-[#365D3F]"
        >
          {isComplete
            ? "Save and return"
            : day === 15
              ? "Complete programme"
              : "Mark complete and continue"}
          <ArrowRight />
        </Button>
      </div>
    </article>
  );
}

