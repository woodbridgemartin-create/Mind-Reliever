import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, AudioLines, Clock3, Flower2 } from "lucide-react";
import { useState } from "react";
import { ExerciseDialog } from "@/components/exercise-dialog";
import { Badge, Button, Card, PageHeader } from "@/components/ui";
import { exercises, type Exercise } from "@/data/exercises";

export const Route = createFileRoute("/tools/relaxation")({
  head: () => ({
    meta: [
      { title: "Relaxation studio · Mind Reliever" },
      { name: "description", content: "Guided grounding, mindfulness, progressive relaxation, body scans, and short mental resets." },
      { property: "og:title", content: "Relaxation studio · Mind Reliever" },
      { property: "og:description", content: "Gentle guided practices for grounding, mindfulness, and physical release." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: RelaxationPage,
});

const practiceIds = ["guided-unwind", "muscle-release", "body-scan", "mindful-cup", "five-senses", "sound-map", "feet-on-floor", "single-task-reset", "calm-count"];
const practices = practiceIds.map((id) => exercises.find((exercise) => exercise.id === id)!).filter(Boolean);

function RelaxationPage() {
  const [selected, setSelected] = useState<Exercise | null>(null);
  return (
    <div>
      <Link to="/tools" className="mb-5 inline-flex min-h-10 items-center gap-2 text-xs font-bold text-muted-foreground"><ArrowLeft className="size-4" />All tools</Link>
      <PageHeader eyebrow="Relaxation studio" title="Let the day loosen its grip." description="Choose a guided practice for your body, your senses, or a busy mind. There is no need to achieve perfect calm." />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{practices.map((exercise, index) => <Card key={exercise.id} className={index === 0 ? "flex flex-col bg-secondary/55 p-6 md:col-span-2" : "flex flex-col p-5"}><div className="flex items-center justify-between"><Badge className="bg-card">{index === 0 ? <Flower2 className="size-3.5" /> : null}{exercise.category}</Badge><span className="flex items-center gap-1 text-[10px] font-semibold text-muted-foreground"><Clock3 className="size-3" />{exercise.duration} min</span></div><h2 className={index === 0 ? "mt-6 font-display text-3xl" : "mt-5 font-display text-2xl"}>{exercise.name}</h2><p className="mt-2 flex-1 text-xs leading-5 text-muted-foreground">{exercise.description}</p><Button variant="ghost" size="sm" className="mt-5 w-fit px-0" onClick={() => setSelected(exercise)}>Begin practice<ArrowRight /></Button></Card>)}</div>
      <Card className="mt-6 flex flex-col gap-5 bg-sand/50 p-6 sm:flex-row sm:items-center sm:justify-between"><div className="flex items-start gap-4"><AudioLines className="mt-1 size-6 shrink-0 text-sand-foreground" /><div><h2 className="font-display text-2xl">Relaxation audio</h2><p className="mt-1 text-xs leading-5 text-muted-foreground">Browse the clearly labelled audio samples and current availability.</p></div></div><Button asChild variant="outline"><Link to="/tools/audio">View audio samples<ArrowRight /></Link></Button></Card>
      <ExerciseDialog exercise={selected} open={selected !== null} onOpenChange={(open) => { if (!open) setSelected(null); }} kind="relaxation" />
    </div>
  );
}
