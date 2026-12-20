
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock3,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { useMemo, useState } from "react";
import { ExerciseDialog } from "@/components/exercise-dialog";
import { Badge, Button, Card, EmptyState, PageHeader } from "@/components/ui";
import {
  exerciseCategories,
  exercises,
  type Exercise,
} from "@/data/exercises";
import { cn } from "@/lib/utils";
import { useWellbeing } from "@/state/wellbeing";

export const Route = createFileRoute("/_authenticated/tools/exercises")({
  head: () => ({
    meta: [
      { title: "Exercise library · Mind Reliever" },
      {
        name: "description",
        content:
          "Search and filter 18 practical exercises for breathing, relaxation, overthinking, confidence, sleep, grounding, and daily wellbeing.",
      },
      { property: "og:title", content: "Exercise library · Mind Reliever" },
      {
        property: "og:description",
        content:
          "Eighteen practical wellbeing exercises, searchable by purpose and available time.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ExerciseLibraryPage,
});

function ExerciseLibraryPage() {
  const { state } = useWellbeing();
  const [query, setQuery] = useState("");
  const [category, setCategory] =
    useState<(typeof exerciseCategories)[number]>("All");
  const [duration, setDuration] = useState("any");
  const [selected, setSelected] = useState<Exercise | null>(null);

  const filtered = useMemo(
    () =>
      exercises.filter((exercise) => {
        const matchesText = `${exercise.name} ${exercise.description} ${exercise.category}`
          .toLowerCase()
          .includes(query.toLowerCase().trim());
        const matchesCategory =
          category === "All" || exercise.category === category;
        const matchesDuration =
          duration === "any" || exercise.duration <= Number(duration);

        return matchesText && matchesCategory && matchesDuration;
      }),
    [query, category, duration],
  );

  return (
    <div className="min-h-screen pb-8">
      <Link
        to="/tools"
        className="mb-6 inline-flex min-h-10 items-center gap-2 rounded-full border border-[#D8E2D4] bg-[#E8EFE5] px-4 text-sm font-semibold text-[#34543A] transition-colors hover:bg-[#DCE8D8]"
      >
        <ArrowLeft className="size-4" />
        All tools
      </Link>

      <PageHeader
        eyebrow="Exercise library"
        title="What would help right now?"
        description="Search by need, choose a category, or find something that fits the time you have."
        action={
          <Badge className="gap-1.5 border border-[#D5E2D1] bg-[#E8EFE5] px-3 py-2 text-[#34543A]">
            <Check className="size-3.5" />
            {state.completedExercises.length} explored
          </Badge>
        }
      />

      <Card className="mb-5 rounded-2xl border border-[#DDE5D8] bg-[#FAF9F4] p-4 shadow-[0_4px_16px_rgba(41,75,50,0.04)] sm:p-5">
        <div className="grid gap-3 sm:grid-cols-[1fr_12rem]">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[#788578]" />
            <input
              aria-label="Search exercises"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="input-calm min-h-12 rounded-xl border border-[#D8E2D4] bg-[#F5F3EA] pl-11 text-sm text-[#344238] placeholder:text-[#879185] focus:border-[#789675] focus:ring-[#789675]/20"
              placeholder="Try ‘sleep’, ‘grounding’, or ‘worry’…"
            />
          </div>

          <div className="relative">
            <SlidersHorizontal className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[#788578]" />
            <select
              aria-label="Filter by available time"
              value={duration}
              onChange={(event) => setDuration(event.target.value)}
              className="input-calm min-h-12 appearance-none rounded-xl border border-[#D8E2D4] bg-[#F5F3EA] pl-11 text-sm text-[#344238] focus:border-[#789675] focus:ring-[#789675]/20"
            >
              <option value="any">Any duration</option>
              <option value="3">Up to 3 minutes</option>
              <option value="5">Up to 5 minutes</option>
              <option value="10">Up to 10 minutes</option>
            </select>
          </div>
        </div>

        <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1">
          {exerciseCategories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={cn(
                "min-h-9 shrink-0 rounded-full px-4 text-[11px] font-bold transition-colors",
                category === item
                  ? "bg-[#294B32] text-white shadow-sm"
                  : "border border-[#DDE5D8] bg-[#E8EFE5] text-[#536B54] hover:bg-[#DCE8D8]",
              )}
            >
              {item}
            </button>
          ))}
        </div>
      </Card>

      <div className="mb-4 flex items-center justify-between text-xs text-[#788578]">
        <span>
          {filtered.length} practice{filtered.length === 1 ? "" : "s"}
        </span>

        {(query || category !== "All" || duration !== "any") && (
          <button
            className="font-bold text-[#456A49] transition-colors hover:text-[#294B32]"
            onClick={() => {
              setQuery("");
              setCategory("All");
              setDuration("any");
            }}
          >
            Clear filters
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#DDE5D8] bg-[#FAF9F4] p-5">
          <EmptyState
            icon={<Search />}
            title="No practices match that combination"
            description="Try a different word, category, or a little more time."
            action={
              <Button
                variant="outline"
                onClick={() => {
                  setQuery("");
                  setCategory("All");
                  setDuration("any");
                }}
              >
                Show all exercises
              </Button>
            }
          />
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((exercise) => {
            const completed = state.completedExercises.includes(exercise.id);

            return (
              <Card
                key={exercise.id}
                className="flex min-h-[17rem] flex-col rounded-2xl border border-[#DDE5D8] bg-[#FAF9F4] p-5 shadow-[0_4px_16px_rgba(41,75,50,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#AFC4AA] hover:shadow-[0_12px_28px_rgba(41,75,50,0.09)]"
              >
                <div className="flex items-center justify-between gap-3">
                  <Badge className="border border-[#D5E2D1] bg-[#E8EFE5] text-[#456A49]">
                    {exercise.category}
                  </Badge>

                  {completed && (
                    <span
                      className="flex size-7 items-center justify-center rounded-full bg-[#E5EDE1] text-[#456A49]"
                      title="Practised before"
                    >
                      <Check className="size-3.5" />
                    </span>
                  )}
                </div>

                <h2 className="mt-5 font-display text-2xl font-semibold tracking-tight text-[#344238]">
                  {exercise.name}
                </h2>

                <p className="mt-2 flex-1 text-xs leading-5 text-[#748075]">
                  {exercise.description}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-[#E2E8DE] pt-4">
                  <span className="flex items-center gap-1.5 text-[11px] font-semibold text-[#788578]">
                    <Clock3 className="size-3.5" />
                    {exercise.duration} min
                  </span>

                  <Button
                    variant="ghost"
                    size="sm"
                    className="gap-1.5 font-semibold text-[#34543A] hover:bg-[#E8EFE5] hover:text-[#294B32]"
                    onClick={() => setSelected(exercise)}
                  >
                    {completed ? "Practise again" : "Start"}
                    <ArrowRight className="size-4" />
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <ExerciseDialog
        exercise={selected}
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      />
    </div>
  );
}

