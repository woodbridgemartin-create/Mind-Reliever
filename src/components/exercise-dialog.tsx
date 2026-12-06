
import { useCallback, useEffect, useRef, useState } from "react";
import type { KokoroTTS } from "kokoro-js";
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

type SpeechState = "idle" | "loading" | "playing" | "paused";

let kokoroPromise: Promise<KokoroTTS> | null = null;

async function getKokoro(): Promise<KokoroTTS> {
  if (!kokoroPromise) {
    kokoroPromise = import("kokoro-js")
      .then(({ KokoroTTS }) =>
        KokoroTTS.from_pretrained(
          "onnx-community/Kokoro-82M-v1.0-ONNX",
          {
            dtype: "q8",
            device: "wasm",
          },
        ),
      )
      .catch((error) => {
        kokoroPromise = null;
        throw error;
      });
  }

  return kokoroPromise;
}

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

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioUrlRef = useRef<string | null>(null);
  const requestIdRef = useRef(0);

  const cleanupAudio = useCallback(() => {
    const player = audioRef.current;

    if (player) {
      player.pause();
      player.removeAttribute("src");
      player.load();
      audioRef.current = null;
    }

    if (audioUrlRef.current) {
      URL.revokeObjectURL(audioUrlRef.current);
      audioUrlRef.current = null;
    }
  }, []);

  function stopSpeaking() {
    requestIdRef.current += 1;
    cleanupAudio();
    setSpeechState("idle");
  }

  useEffect(() => {
    requestIdRef.current += 1;
    cleanupAudio();
    setSpeechState("idle");

    return () => {
      requestIdRef.current += 1;
      cleanupAudio();
    };
  }, [open, exercise?.id, cleanupAudio]);

  if (!exercise) return null;

  const completed = state.completedExercises.includes(exercise.id);

  async function startSpeaking() {
    if (!exercise || speechState === "loading") return;

    stopSpeaking();

    const requestId = requestIdRef.current;
    setSpeechState("loading");

    const text = [
      exercise.name,
      exercise.description,
      ...exercise.instructions,
    ].join(". ");

    try {
      console.info("Mind Reliever: Loading Kokoro voice model.");

      const kokoro = await getKokoro();

      if (requestId !== requestIdRef.current) return;

      console.info("Mind Reliever: Generating exercise narration.");

      const generated = await kokoro.generate(text, {
        voice: "af_heart",
        speed: 0.9,
      });

      if (requestId !== requestIdRef.current) return;

      const blob = generated.toBlob();
      const url = URL.createObjectURL(blob);
      const player = new Audio(url);

      audioUrlRef.current = url;
      audioRef.current = player;

      player.onended = () => {
        if (requestId === requestIdRef.current) {
          cleanupAudio();
          setSpeechState("idle");
        }
      };

      player.onerror = () => {
        if (requestId === requestIdRef.current) {
          cleanupAudio();
          setSpeechState("idle");
          toast.error("The generated audio could not be played.");
        }
      };

      await player.play();

      if (requestId === requestIdRef.current) {
        setSpeechState("playing");
        console.info("Mind Reliever: Audio playback started.");
      }
    } catch (error) {
      console.error("Mind Reliever Kokoro audio error:", error);

      const errorMessage =
        error instanceof Error
          ? error.stack || error.message
          : String(error);

      if (requestId === requestIdRef.current) {
        cleanupAudio();
        setSpeechState("idle");

        toast.error(`Voice audio failed: ${errorMessage}`, {
          duration: 30000,
        });
      }
    }
  }

  async function togglePause() {
    const player = audioRef.current;

    if (!player) return;

    if (speechState === "playing") {
      player.pause();
      setSpeechState("paused");
    } else if (speechState === "paused") {
      try {
        await player.play();
        setSpeechState("playing");
      } catch (error) {
        console.error("Mind Reliever audio resume error:", error);
        toast.error("Unable to resume the voice audio. Please try again.");
      }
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
          Listen to the instructions in a natural voice. The first use may
          take longer while the voice model downloads and loads.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {speechState === "idle" && (
            <Button onClick={startSpeaking} size="sm">
              <Play className="size-4" />
              Listen
            </Button>
          )}

          {speechState === "loading" && (
            <Button size="sm" disabled>
              Preparing voice...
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


