
import { useCallback, useEffect, useRef, useState } from "react";
import {
  Check,
  CheckCircle2,
  Clock3,
  ListChecks,
  Volume2,
  Play,
  Pause,
  Square,
} from "lucide-react";
import { toast } from "sonner";
import { Badge, Button, Modal } from "@/components/ui";
import type { Exercise } from "@/data/exercises";
import type { ActivityKind } from "@/lib/wellbeing";
import { useWellbeing } from "@/state/wellbeing";

type SpeechState = "idle" | "playing" | "paused";

export function ExerciseDialog({
  exercise,
  open,
  onOpenChange,
  kind = "exercise",
}: {
  exercise: Exercise | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  kind?: ActivityKind;
}) {
  const { state, completeExercise } = useWellbeing();
  const [speechState, setSpeechState] = useState<SpeechState>("idle");
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const stopSpeaking = useCallback(() => {
    window.speechSynthesis.cancel();
    utteranceRef.current = null;
    setSpeechState("idle");
  }, []);

  useEffect(() => {
    stopSpeaking();

    return () => {
      window.speechSynthesis.cancel();
      utteranceRef.current = null;
    };
  }, [open, exercise?.id, stopSpeaking]);

  if (!exercise) return null;

  const completed = state.completedExercises.includes(exercise.id);

  function startSpeaking() {
    if (!exercise) return;

    if (!("speechSynthesis" in window)) {
      toast.error("Spoken audio is not supported by this browser.");
      return;
    }

    stopSpeaking();

    const spokenName =
      exercise.id === "audio-evening" ||
      exercise.name.toLowerCase().includes("wind-down")
        ? "Evening relaxation"
        : exercise.name;

    const text = [
      spokenName,
      exercise.description,
      ...exercise.instructions,
    ].join(". ");

    const utterance = new SpeechSynthesisUtterance(text);

    utterance.rate = 0.72;
    utterance.pitch = 0.85;
    utterance.volume = 0.8;

    utterance.onstart = () => {
      setSpeechState("playing");
    };

    utterance.onend = () => {
      utteranceRef.current = null;
      setSpeechState("idle");
    };

    utterance.onerror = (event) => {
      utteranceRef.current = null;
      setSpeechState("idle");

      if (event.error !== "canceled" && event.error !== "interrupted") {
        toast.error("Unable to play the spoken instructions.");
      }
    };

    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  }

  function togglePause() {
    if (speechState === "playing") {
      window.speechSynthesis.pause();
      setSpeechState("paused");
    } else if (speechState === "paused") {
      window.speechSynthesis.resume();
      setSpeechState("playing");
    }
  }

  function complete() {
    if (!exercise) return;

    stopSpeaking();

    completeExercise(
      exercise.id,
      exercise.name,
      exercise.duration,
      kind,
    );

    toast.success(`${exercise.name} added to your progress.`);
    onOpenChange(false);
  }

  return (
    <Modal
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) stopSpeaking();
        onOpenChange(nextOpen);
      }}
      title={exercise.name}
      description={exercise.description}
    >
      <div className="flex flex-wrap gap-2">
        <Badge>
          <Clock3 className="size-3.5" />
          {exercise.duration} minutes
        </Badge>

        <Badge className="bg-sand text-sand-foreground">
          {exercise.category}
        </Badge>

        {completed && (
          <Badge className="bg-primary-soft text-primary">
            <Check className="size-3.5" />
            Practised before
          </Badge>
        )}
      </div>

      <div className="mt-5 rounded-xl border border-border bg-card p-4">
        <div className="flex items-center gap-2">
          <Volume2 className="size-4 text-primary" />
          <h3 className="text-sm font-semibold">
            Listen to this practice
          </h3>
        </div>

        <p className="mt-1 text-xs text-muted-foreground">
          Listen to the instructions read aloud by your device.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {speechState === "idle" && (
            <Button onClick={startSpeaking} size="sm">
              <Play className="size-4" />
              Listen
            </Button>
          )}

          {(speechState === "playing" || speechState === "paused") && (
            <>
              <Button
                onClick={togglePause}
                size="sm"
                variant="secondary"
              >
                {speechState === "paused" ? (
                  <Play className="size-4" />
                ) : (
                  <Pause className="size-4" />
                )}
                {speechState === "paused" ? "Resume" : "Pause"}
              </Button>

              <Button
                onClick={stopSpeaking}
                size="sm"
                variant="outline"
              >
                <Square className="size-3.5" />
                Stop
              </Button>
            </>
          )}
        </div>
      </div>

      <div className="mt-6 rounded-xl bg-secondary/50 p-5">
        <div className="flex items-center gap-2">
          <ListChecks className="size-4 text-primary" />
          <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-primary">
            Your practice
          </h3>
        </div>

        <ol className="mt-4 space-y-4">
          {exercise.instructions.map((instruction, index) => (
            <li
              key={instruction}
              className="flex gap-3 text-sm leading-6"
            >
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-card text-[10px] font-bold text-primary">
                {index + 1}
              </span>
              {instruction}
            </li>
          ))}
        </ol>
      </div>

      <p className="mt-4 text-[10px] leading-5 text-muted-foreground">
        Take your time. You can pause or stop whenever you need; there is no
        perfect way to complete a practice.
      </p>

      <Button
        className="mt-6 w-full"
        size="lg"
        onClick={complete}
      >
        <CheckCircle2 />
        {completed ? "Complete again" : "Mark practice complete"}
      </Button>
    </Modal>
  );
}


