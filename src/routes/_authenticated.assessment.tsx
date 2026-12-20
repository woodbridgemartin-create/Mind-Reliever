
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ClipboardCheck,
  Info,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Badge, Button, Card, ProgressBar } from "@/components/ui";
import {
  areaGuidance,
  assessmentQuestions,
  responseOptions,
} from "@/data/assessment";
import {
  calculateAssessment,
  recommendedAreas,
  scoreSummary,
  isLegacyAssessment,
} from "@/lib/wellbeing";
import { cn } from "@/lib/utils";
import { useWellbeing, type AssessmentResult } from "@/state/wellbeing";

export const Route = createFileRoute("/_authenticated/assessment")({
  head: () => ({
    meta: [
      { title: "Wellbeing assessment · Mind Reliever" },
      {
        name: "description",
        content:
          "Reflect on 18 everyday wellbeing questions and receive a private, non-medical summary and suggested starting points.",
      },
      { property: "og:title", content: "Wellbeing assessment · Mind Reliever" },
      {
        property: "og:description",
        content: "A private 18-question reflection with personalised programme guidance.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AssessmentPage,
});

function AssessmentPage() {
  const { state, saveAssessment } = useWellbeing();
  const [started, setStarted] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [index, setIndex] = useState(0);
  const [review, setReview] = useState(false);
  const [result, setResult] = useState<AssessmentResult | null>(null);

  function begin() {
    setAnswers({});
    setIndex(0);
    setReview(false);
    setResult(null);
    setStarted(true);
  }

  function finish() {
    try {
      const calculated = calculateAssessment(answers);

      const saved: AssessmentResult = {
        id: `preview-${Date.now()}`,
        completedAt: new Date().toISOString(),
        answers,
        ...calculated,
      };

      saveAssessment({ answers, ...calculated });
      setResult(saved);
      setReview(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      const firstMissing = assessmentQuestions.findIndex(
        (question) => answers[question.id] === undefined,
      );

      setReview(false);
      setIndex(Math.max(0, firstMissing));
      toast("Please answer every question before viewing your results.");
    }
  }

  if (result) {
    return <AssessmentResults result={result} onRetake={begin} />;
  }

  if (!started) {
    const latest = state.assessments[0];

    return (
      <div className="mx-auto max-w-3xl animate-enter text-[#172b43]">
        <Link
          to="/"
          className="mb-7 inline-flex min-h-10 items-center gap-2 text-xs font-bold text-slate-600 transition-colors hover:text-teal-700"
        >
          <ArrowLeft className="size-4" />
          Back home
        </Link>

        <Card className="overflow-hidden bg-white text-[#172b43]">
          <div className="bg-gradient-to-br from-[#eaf7f5] via-[#f2f8fa] to-[#f1efff] px-6 py-10 text-center sm:px-10 sm:py-14">
            <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-[#147d78] text-white shadow-lg shadow-teal-900/15">
              <ClipboardCheck className="size-6" />
            </div>

            <Badge className="mt-6 border border-teal-200 bg-white text-[#176c68]">
              18 questions · about 6 minutes
            </Badge>

            <h1 className="mx-auto mt-4 max-w-xl font-display text-4xl leading-[1.08] tracking-tight text-[#172b43] sm:text-5xl">
              A clearer picture of your wellbeing
            </h1>

            <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-slate-600">
              Reflect on the past two weeks. There are no right or wrong
              answers — choose what feels closest to your experience.
            </p>
          </div>

          <div className="p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="flex gap-3">
                <ShieldCheck className="mt-0.5 size-5 shrink-0 text-teal-700" />
                <p className="text-xs leading-5 text-slate-600">
                  <span className="block font-bold text-[#172b43]">
                    Private by design
                  </span>
                  Your answers and results stay in this browser.
                </p>
              </div>

              <div className="flex gap-3">
                <Sparkles className="mt-0.5 size-5 shrink-0 text-teal-700" />
                <p className="text-xs leading-5 text-slate-600">
                  <span className="block font-bold text-[#172b43]">
                    A useful starting point
                  </span>
                  Your results suggest relevant lessons and exercises.
                </p>
              </div>
            </div>

            <div className="mt-7 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-5 text-amber-950">
              <span className="font-bold">This is not a medical assessment.</span>{" "}
              It does not diagnose any condition. It is simply a structured
              reflection on everyday wellbeing.
            </div>

            <Button size="lg" className="mt-7 w-full" onClick={begin}>
              {latest ? "Start a new reflection" : "Begin your assessment"}
              <ArrowRight />
            </Button>

            {latest && (
              <Button
                variant="ghost"
                className="mt-2 w-full text-slate-700 hover:bg-slate-100"
                onClick={() => setResult(latest)}
              >
                View latest result · {latest.score}/100
              </Button>
            )}
          </div>
        </Card>
      </div>
    );
  }

  if (review) {
    return (
      <div className="mx-auto max-w-3xl animate-enter text-[#172b43]">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-teal-700">
          Review your responses
        </p>

        <h1 className="mt-2 font-display text-4xl text-[#172b43] sm:text-5xl">
          Does this feel like you?
        </h1>

        <p className="mt-3 text-sm leading-6 text-slate-600">
          You can change any answer before seeing your results. Your score is
          calculated from all 18 responses.
        </p>

        <Card className="mt-7 divide-y divide-slate-200 bg-white px-5 text-[#172b43] sm:px-6">
          {assessmentQuestions.map((question, questionIndex) => {
            const answer = answers[question.id];

            return (
              <div
                key={question.id}
                className="flex items-start gap-3 py-4"
              >
                <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-teal-50 text-[10px] font-bold text-teal-800">
                  {questionIndex + 1}
                </span>

                <div className="min-w-0 flex-1">
                  <p className="text-xs leading-5 text-[#172b43]">
                    {question.prompt}
                  </p>

                  <p
                    className={cn(
                      "mt-1 text-[11px] font-bold",
                      answer === undefined
                        ? "text-red-700"
                        : "text-teal-800",
                    )}
                  >
                    {answer === undefined
                      ? "Not answered"
                      : responseOptions[answer]?.label}
                  </p>
                </div>

                <Button
                  variant="ghost"
                  size="sm"
                  className="text-teal-800 hover:bg-teal-50"
                  onClick={() => {
                    setIndex(questionIndex);
                    setReview(false);
                  }}
                >
                  Edit
                </Button>
              </div>
            );
          })}
        </Card>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
          <Button variant="outline" onClick={() => setReview(false)}>
            <ArrowLeft />
            Back to questions
          </Button>

          <Button size="lg" onClick={finish}>
            See my results
            <Sparkles />
          </Button>
        </div>
      </div>
    );
  }

  const question = assessmentQuestions[index];
  if (!question) throw new Error("This assessment question is unavailable.");
  const selected = answers[question.id];

  return (
    <div className="mx-auto max-w-3xl animate-enter text-[#172b43]">
      <div className="mb-7 flex items-center justify-between gap-4">
        <button
          onClick={() => setStarted(false)}
          className="flex min-h-10 items-center gap-2 text-xs font-bold text-slate-600 transition-colors hover:text-teal-700"
        >
          <ArrowLeft className="size-4" />
          Leave for now
        </button>

        <span className="text-xs font-semibold text-slate-600">
          {index + 1} of {assessmentQuestions.length}
        </span>
      </div>

      <ProgressBar
        value={((index + 1) / assessmentQuestions.length) * 100}
        label={`Assessment question ${index + 1} of 18`}
      />

      <Card className="mt-7 bg-white p-6 text-[#172b43] sm:p-9">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal-700">
          Over the past two weeks…
        </p>

        <h1 className="mt-5 min-h-24 font-display text-3xl leading-[1.15] tracking-tight text-[#172b43] sm:text-4xl">
          {question.prompt}
        </h1>

        <div
          className="mt-7 space-y-2.5"
          role="radiogroup"
          aria-label="Choose how often this has applied"
        >
          {responseOptions.map((option) => {
            const isSelected = selected === option.value;

            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() =>
                  setAnswers((current) => ({
                    ...current,
                    [question.id]: option.value,
                  }))
                }
                className={cn(
                  "flex min-h-16 w-full items-center gap-4 rounded-xl border px-4 text-left transition-all",
                  isSelected
                    ? "border-teal-600 bg-teal-50 shadow-sm ring-1 ring-teal-600/20"
                    : "border-slate-200 bg-white hover:border-teal-400 hover:bg-slate-50",
                )}
              >
                <span
                  className={cn(
                    "flex size-7 shrink-0 items-center justify-center rounded-full border text-[10px] font-bold",
                    isSelected
                      ? "border-teal-700 bg-teal-700 text-white"
                      : "border-slate-300 bg-slate-50 text-slate-700",
                  )}
                >
                  {isSelected ? (
                    <Check className="size-3.5" />
                  ) : (
                    option.value + 1
                  )}
                </span>

                <span className="flex-1">
                  <span className="block text-sm font-bold text-[#172b43]">
                    {option.label}
                  </span>

                  <span className="mt-0.5 block text-[11px] leading-5 text-slate-600">
                    {option.description}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </Card>

      <div className="mt-6 flex items-center justify-between gap-3">
        <Button
          variant="outline"
          disabled={index === 0}
          onClick={() => setIndex((value) => Math.max(0, value - 1))}
        >
          <ArrowLeft />
          Previous
        </Button>

        {index < assessmentQuestions.length - 1 ? (
          <Button
            disabled={selected === undefined}
            onClick={() => setIndex((value) => value + 1)}
          >
            Next
            <ArrowRight />
          </Button>
        ) : (
          <Button
            disabled={selected === undefined}
            onClick={() => setReview(true)}
          >
            Review answers
            <Check />
          </Button>
        )}
      </div>

      <p className="mt-5 flex items-start justify-center gap-2 text-center text-[10px] leading-4 text-slate-600">
        <Info className="mt-0.5 size-3 shrink-0" />
        Higher results indicate more supportive wellbeing patterns, not the
        absence of distress.
      </p>
    </div>
  );
}

function AssessmentResults({
  result,
  onRetake,
}: {
  result: AssessmentResult;
  onRetake: () => void;
}) {
  if (isLegacyAssessment(result)) {
    return (
      <div className="mx-auto max-w-3xl text-foreground">
        <Badge>Legacy result · original score retained</Badge>
        <h1 className="mt-5 font-display text-4xl">Your earlier reflection</h1>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">
          This result used the earlier scoring calculation. It has not been
          recalculated and is not comparable with new wellbeing scores. No
          current wellbeing summary or recommendations are applied to it.
        </p>
        <p className="mt-7 font-display text-5xl">{result.score}/100</p>
        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          {Object.entries(result.areas).map(([area, score]) => (
            <div key={area} className="border-b border-border py-3">
              <dt className="text-sm font-semibold">{area}</dt>
              <dd className="mt-1 text-sm text-muted-foreground">
                {score}/100 · legacy
              </dd>
            </div>
          ))}
        </dl>
        <Button className="mt-7" onClick={onRetake}>
          <RotateCcw />
          Start a new reflection
        </Button>
      </div>
    );
  }

  const summary = scoreSummary(result.score);
  const recommendations = recommendedAreas(result.areas);

  return (
    <div className="mx-auto max-w-4xl animate-enter text-[#172b43]">
      <div className="text-center">
        <Badge className="border border-teal-200 bg-teal-50 text-teal-800">
          <Sparkles className="size-3.5" />
          Your wellbeing reflection
        </Badge>

        <h1 className="mt-4 font-display text-4xl text-[#172b43] sm:text-5xl">
          A moment to understand, not judge.
        </h1>

        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-600">
          Use this as a snapshot of the past two weeks. Wellbeing changes, and
          this score is not a diagnosis.
        </p>
      </div>

      <Card className="mt-8 grid items-center gap-7 border border-slate-200 bg-[#f0f6f7] p-6 text-center text-[#172b43] sm:grid-cols-[auto_1fr] sm:p-8 sm:text-left">
        <div
          className="relative mx-auto flex size-44 items-center justify-center rounded-full"
          style={{
            background: `conic-gradient(#147d78 ${result.score}%, #dce7e9 0)`,
          }}
        >
          <div className="flex size-36 flex-col items-center justify-center rounded-full bg-white shadow-sm">
            <span className="font-display text-6xl leading-none text-teal-800">
              {result.score}
            </span>

            <span className="mt-1 text-[10px] font-bold uppercase tracking-widest text-slate-600">
              out of 100
            </span>
          </div>
        </div>

        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal-800">
            Overall reflection
          </p>

          <h2 className="mt-2 font-display text-3xl text-[#172b43]">
            {summary.title}
          </h2>

          <p className="mt-3 text-sm leading-6 text-slate-600">
            {summary.text}
          </p>

          <p className="mt-4 text-xs font-semibold text-teal-800">
            Your most useful starting points are below.
          </p>
        </div>
      </Card>

      <section className="mt-9">
        <h2 className="font-display text-3xl text-[#172b43]">
          Your area breakdown
        </h2>

        <p className="mt-2 text-sm text-slate-600">
          A higher bar suggests more supportive patterns in that area.
        </p>

        <Card className="mt-5 grid gap-x-8 gap-y-5 border border-slate-200 bg-white p-6 text-[#172b43] sm:grid-cols-2">
          {(Object.entries(result.areas) as [
            keyof typeof areaGuidance,
            number,
          ][]).map(([area, score]) => (
            <div key={area}>
              <div className="mb-2 flex items-center justify-between gap-3 text-xs">
                <span className="font-bold text-[#172b43]">{area}</span>

                <span className="font-semibold text-teal-800">
                  {score}/100
                </span>
              </div>

              <ProgressBar
                value={score}
                label={`${area} score ${score} out of 100`}
              />

              <p className="mt-2 text-[10px] leading-4 text-slate-600">
                {areaGuidance[area].description}
              </p>
            </div>
          ))}
        </Card>
      </section>

      <section className="mt-9">
        <h2 className="font-display text-3xl text-[#172b43]">
          Suggested starting points
        </h2>

        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {recommendations.map((recommendation) => (
            <Card
              key={recommendation.area}
              className="flex flex-col border border-slate-200 bg-white p-5 text-[#172b43]"
            >
              <Badge className="w-fit border border-amber-200 bg-amber-50 text-amber-900">
                {recommendation.area}
              </Badge>

              <h3 className="mt-4 font-display text-2xl text-[#172b43]">
                {recommendation.exercise}
              </h3>

              <p className="mt-2 flex-1 text-xs leading-5 text-slate-600">
                {recommendation.description}
              </p>

              <Link
                to="/tools/exercises"
                className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-teal-800 hover:text-teal-950"
              >
                Find this exercise
                <ArrowRight className="size-4" />
              </Link>

              <Link
                to="/programme/$day"
                params={{ day: String(recommendation.lesson) }}
                className="mt-3 text-[11px] font-semibold text-slate-600 hover:text-teal-800"
              >
                Related: programme day {recommendation.lesson}
              </Link>
            </Card>
          ))}
        </div>
      </section>

      <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-xs leading-5 text-amber-950 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-2xl">
          If difficult feelings are persistent, getting worse, or affecting
          daily life, consider speaking with a qualified health professional.
          Mind Reliever does not replace personalised care.
        </p>

        <Button
          variant="outline"
          className="shrink-0"
          onClick={onRetake}
        >
          <RotateCcw />
          Start again
        </Button>
      </div>

      <Button asChild size="lg" className="mt-7 w-full">
        <Link to="/app">
          Return to my wellbeing space
          <ArrowRight />
        </Link>
      </Button>
    </div>
  );
}


