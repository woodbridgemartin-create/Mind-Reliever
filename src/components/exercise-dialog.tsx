import { Check, CheckCircle2, Clock3, ListChecks } from "lucide-react";
import { toast } from "sonner";
import { Badge, Button, Modal } from "@/components/ui";
import type { Exercise } from "@/data/exercises";
import type { ActivityKind } from "@/lib/wellbeing";
import { useWellbeing } from "@/state/wellbeing";

export function ExerciseDialog({ exercise, open, onOpenChange, kind = "exercise" }: { exercise: Exercise | null; open: boolean; onOpenChange: (open: boolean) => void; kind?: ActivityKind }) {
  const { state, completeExercise } = useWellbeing();
  if (!exercise) return null;
  const completed = state.completedExercises.includes(exercise.id);

  function complete() {
    if (!exercise) return;
    completeExercise(exercise.id, exercise.name, exercise.duration, kind);
    toast.success(`${exercise.name} added to your progress.`);
    onOpenChange(false);
  }

  return (
    <Modal open={open} onOpenChange={onOpenChange} title={exercise.name} description={exercise.description}>
      <div className="flex flex-wrap gap-2"><Badge><Clock3 className="size-3.5" />{exercise.duration} minutes</Badge><Badge className="bg-sand text-sand-foreground">{exercise.category}</Badge>{completed && <Badge className="bg-primary-soft text-primary"><Check className="size-3.5" />Practised before</Badge>}</div>
      <div className="mt-6 rounded-xl bg-secondary/50 p-5">
        <div className="flex items-center gap-2"><ListChecks className="size-4 text-primary" /><h3 className="text-xs font-bold uppercase tracking-[0.15em] text-primary">Your practice</h3></div>
        <ol className="mt-4 space-y-4">{exercise.instructions.map((instruction, index) => <li key={instruction} className="flex gap-3 text-sm leading-6"><span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-card text-[10px] font-bold text-primary">{index + 1}</span>{instruction}</li>)}</ol>
      </div>
      <p className="mt-4 text-[10px] leading-5 text-muted-foreground">Take your time. You can pause or stop whenever you need; there is no perfect way to complete a practice.</p>
      <Button className="mt-6 w-full" size="lg" onClick={complete}><CheckCircle2 />{completed ? "Complete again" : "Mark practice complete"}</Button>
    </Modal>
  );
}
