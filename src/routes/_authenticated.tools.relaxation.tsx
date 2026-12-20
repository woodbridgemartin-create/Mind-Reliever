
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  AudioLines,
  Clock3,
  Flower2,
  Headphones,
  Leaf,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import { ExerciseDialog } from "@/components/exercise-dialog";
import { Badge, Button, Card } from "@/components/ui";
import { exercises, type Exercise } from "@/data/exercises";

export const Route = createFileRoute("/_authenticated/tools/relaxation")({
  head: () => ({
    meta: [
      { title: "Relaxation studio · Mind Reliever" },
      {
        name: "description",
        content:
          "Guided grounding, mindfulness, progressive relaxation, body scans, and short mental resets.",
      },
      { property: "og:title", content: "Relaxation studio · Mind Reliever" },
      {
        property: "og:description",
        content:
          "Gentle guided practices for grounding, mindfulness, and physical release.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: RelaxationPage,
});

const practiceIds = [
  "guided-unwind",
  "muscle-release",
  "body-scan",
  "mindful-cup",
  "five-senses",
  "sound-map",
  "feet-on-floor",
  "single-task-reset",
  "calm-count",
];

const practices = practiceIds
  .map((id) => exercises.find((exercise) => exercise.id === id)!)
  .filter(Boolean);

function RelaxationPage() {
  const [selected, setSelected] = useState<Exercise | null>(null);

  return (
    <div className="space-y-7 pb-8">
      <Link
        to="/tools"
        className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#D8E2D4] bg-[#E8EFE5] px-4 text-sm font-semibold text-[#34543A] transition-colors hover:bg-[#DCE8D8]"
      >
        <ArrowLeft className="size-4" />
        All tools
      </Link>

      <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#294B32] via-[#355B3D] to-[#527454] p-7 text-white shadow-[0_16px_40px_rgba(41,75,50,0.16)] sm:p-9">
        <div className="pointer-events-none absolute -right-16 -top-24 size-72 rounded-full bg-[#D5E5C9]/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 right-1/4 size-64 rounded-full bg-[#C58D70]/15 blur-3xl" />

        <div className="relative max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#E0EBD9]">
            <Flower2 className="size-3.5" />
            Relaxation studio
          </div>

          <h1 className="font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Let the day loosen its grip.
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-7 text-[#E4EADF] sm:text-base">
            Choose a guided practice for your body, your senses, or a busy
            mind. There is no need to achieve perfect calm.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3 text-xs font-medium text-[#E4EADF]">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-2">
              <Leaf className="size-3.5 text-[#D5E5C9]" />
              Gentle guided practices
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-2">
              <Clock3 className="size-3.5 text-[#E8C5AE]" />
              2–12 minutes
            </span>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#638267]">
              Your space to reset
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-[#344238]">
              Guided practices
            </h2>
            <p className="mt-1 text-sm text-[#748075]">
              Find a small moment of breathing room.
            </p>
          </div>

          <Badge className="border border-[#D5E2D1] bg-[#E8EFE5] px-3 py-1.5 text-[#34543A]">
            {practices.length} practices
          </Badge>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {practices.map((exercise, index) => {
            const featured = index === 0;

            const accent =
              exercise.category === "Grounding"
                ? "bg-[#E5EDE1] text-[#456A49]"
                : exercise.category === "Breathing"
                  ? "bg-[#EAF0E5] text-[#526E48]"
                  : "bg-[#F3E9E2] text-[#956B52]";

            return (
              <Card
                key={exercise.id}
                className={`group relative flex flex-col overflow-hidden rounded-2xl border border-[#DDE5D8] bg-[#FAF9F4] p-5 shadow-[0_4px_16px_rgba(41,75,50,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-[#AFC4AA] hover:shadow-[0_12px_28px_rgba(41,75,50,0.09)] ${
                  featured
                    ? "md:col-span-2 md:p-7 xl:col-span-2"
                    : "min-h-[220px]"
                }`}
              >
                {featured && (
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#294B32] via-[#789675] to-[#C58D70]" />
                )}

                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[10px] font-bold ${accent}`}
                  >
                    {featured ? <Flower2 className="size-3.5" /> : null}
                    {exercise.category}
                  </span>

                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#7A8579]">
                    <Clock3 className="size-3.5" />
                    {exercise.duration} min
                  </span>
                </div>

                <h3
                  className={`mt-5 font-display font-semibold tracking-tight text-[#344238] ${
                    featured ? "text-2xl sm:text-3xl" : "text-xl"
                  }`}
                >
                  {exercise.name}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-6 text-[#748075]">
                  {exercise.description}
                </p>

                <div className="mt-6">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="group/button -ml-3 gap-2 font-semibold text-[#34543A] hover:bg-[#E8EFE5] hover:text-[#294B32]"
                    onClick={() => setSelected(exercise)}
                  >
                    Begin practice
                    <ArrowRight className="size-4 transition-transform group-hover/button:translate-x-1" />
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="relative overflow-hidden rounded-2xl border border-[#E5D8CD] bg-gradient-to-br from-[#F3EAE2] via-[#F8F5EE] to-[#E8EFE5] p-6 sm:p-7">
        <div className="pointer-events-none absolute -right-12 -top-16 size-48 rounded-full bg-[#C58D70]/15 blur-3xl" />

        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-[#E5D8CD] bg-[#FAF9F4] text-[#8A684F] shadow-sm">
              <Headphones className="size-6" />
            </div>

            <div>
              <div className="mb-2 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#956B52]">
                <Sparkles className="size-3" />
                In preparation
              </div>

              <h2 className="font-display text-xl font-semibold text-[#344238] sm:text-2xl">
                Relaxation audio
              </h2>

              <p className="mt-1 max-w-lg text-sm leading-6 text-[#748075]">
                Explore sample recordings and see which listening experiences
                are being prepared. No audio is available just yet.
              </p>
            </div>
          </div>

          <Button
            asChild
            variant="outline"
            className="shrink-0 border-[#C8D6C3] bg-[#FAF9F4] text-[#34543A] hover:bg-[#E8EFE5]"
          >
            <Link to="/tools/audio">
              View audio samples
              <ArrowRight className="ml-2 size-4" />
            </Link>
          </Button>
        </div>
      </section>

      <ExerciseDialog
        exercise={selected}
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
        kind="relaxation"
      />
    </div>
  );
}
