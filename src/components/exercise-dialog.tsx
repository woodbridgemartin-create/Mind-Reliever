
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

function getPreferredVoice(): Promise<SpeechSynthesisVoice | null> {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return Promise.resolve(null);
  }

  const synthesis = window.speechSynthesis;

  const findBestVoice = (): SpeechSynthesisVoice | null => {
    const voices = synthesis.getVoices();

    const britishVoices = voices.filter((voice) =>
      voice.lang.toLowerCase().startsWith("en-gb")
    );

    const englishVoices = voices.filter((voice) =>
      voice.lang.toLowerCase().startsWith("en")
    );

    const femaleHints = [
      "female", "woman", "girl", "susan", "kate",
      "serena", "moira", "sonia", "amelia", "libby",
      "hazel", "heather", "victoria"
    ];

    const maleHints = [
      "male", "man", "daniel", "george", "ryan",
      "arthur", "oliver", "thomas", "james", "fred",
      "lee", "guy", "tom", "aaron", "andrew",
      "david", "mark", "stephen", "matthew", "liam",
      "noah"
    ];

    const isFemale = (voice: SpeechSynthesisVoice) =>
      femaleHints.some((hint) => voice.name.toLowerCase().includes(hint));

    const isMale = (voice: SpeechSynthesisVoice) =>
      maleHints.some((hint) => voice.name.toLowerCase().includes(hint));

    return (
      britishVoices.find(isMale) ??
      britishVoices.find(isFemale) ??
      britishVoices[0] ??
      englishVoices.find(isMale) ??
      englishVoices.find(isFemale) ??
      englishVoices[0] ??
      voices[0] ??
      null
    );
  };

  const existingVoice = findBestVoice();

  if (existingVoice) {
    return Promise.resolve(existingVoice);
  }

  return new Promise((resolve) => {
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      synthesis.removeEventListener("voiceschanged", checkVoices);
      window.clearTimeout(timeout);
      resolve(findBestVoice());
    };

    const checkVoices = () => {
      if (synthesis.getVoices().length > 0) finish();
    };

    const timeout = window.setTimeout(finish, 1500);

    synthesis.addEventListener("voiceschanged", checkVoices);
  });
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

  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const stopSpeaking = useCallback(() => {
    if (
      typeof window !== "undefined" &&
      "speechSynthesis" in window
    ) {
      window.speechSynthesis.cancel();
    }

    utteranceRef.current = null;
    setSpeechState("idle");
  }, []);

  useEffect(() => {
    stopSpeaking();

    return () => {
      if (
        typeof window !== "undefined" &&
        "speechSynthesis" in window
      ) {
        window.speechSynthesis.cancel();
      }

      utteranceRef.current = null;
    };
  }, [open, exercise?.id, stopSpeaking]);

  if (!exercise) return null;

  const completed = state.completedExercises.includes(exercise.id);

  async function startSpeaking() {
    if (!exercise) return;

    if (
      typeof window === "undefined" ||
      !("speechSynthesis" in window)
    ) {
      toast.error("Spoken audio is not supported by this browser.");
      return;
    }

    stopSpeaking();

    const preferredVoice = await getPreferredVoice();

    const text = [
      exercise.name,
      exercise.description,
      ...exercise.instructions,
    ].join(". ");

    const utterance = new SpeechSynthesisUtterance(text);

    if (preferredVoice) {
      utterance.voice = preferredVoice;
      utterance.lang = preferredVoice.lang;
    } else {
      utterance.lang = "en-GB";
    }

    utterance.rate = 0.75;
    utterance.pitch = 0.95;
    utterance.volume = 1;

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

      if (
        event.error !== "canceled" &&
        event.error !== "interrupted"
      ) {
        toast.error("Unable to play the spoken instructions.");
      }
    };

    utteranceRef.current = utterance;

    window.speechSynthesis.speak(utterance);
  }

  function togglePause() {
    if (
      typeof window === "undefined" ||
      !("speechSynthesis" in window)
    ) {
      return;
    }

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
      kind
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
        <Badge className="border border-[#DEDCCF] bg-[#F5F3EA] text-[#45694C]">
          <Clock3 className="size-3.5" />
          {exercise.duration} minutes
        </Badge>

        <Badge className="border border-[#E6D9C9] bg-[#F2E8DB] text-[#76533F]">
          {exercise.category}
        </Badge>

        {completed && (
          <Badge className="border border-[#D5E2D1] bg-[#E5EDE1] text-[#294B32]">
            <Check className="size-3.5" />
            Practised before
          </Badge>
        )}
      </div>

      <div className="mt-5 rounded-xl border border-[#DEDCCF] bg-[#FFFDF7] p-4">
        <div className="flex items-center gap-2">
          <Volume2 className="size-4 text-[#45694C]" />
          <h3 className="text-sm font-semibold text-[#263329]">
            Listen to this practice
          </h3>
        </div>

        <p className="mt-1 text-xs leading-5 text-[#68766A]">
          This practice prefers a British male voice, followed by a British female voice, where available on your device.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {speechState === "idle" && (
            <Button
              onClick={startSpeaking}
              size="sm"
              className="bg-[#294B32] text-white hover:bg-[#45694C]"
            >
              <Play className="size-4" />
              Listen
            </Button>
          )}

          {(speechState === "playing" ||
            speechState === "paused") && (
            <>
              <Button
                onClick={togglePause}
                size="sm"
                className="bg-[#E5EDE1] text-[#294B32] hover:bg-[#DCE7D6]"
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
                className="border-[#DEDCCF] bg-white text-[#45694C] hover:bg-[#F5F3EA]"
              >
                <Square className="size-3.5" />
                Stop
              </Button>
            </>
          )}
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-[#DCE5D8] bg-[#F0F3EB] p-5">
        <div className="flex items-center gap-2">
          <ListChecks className="size-4 text-[#294B32]" />
          <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-[#294B32]">
            Your practice
          </h3>
        </div>

        <ol className="mt-4 space-y-4">
          {exercise.instructions.map((instruction, index) => (
            <li
              key={`${index}-${instruction}`}
              className="flex gap-3 text-sm leading-6 text-[#344238]"
            >
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-[#D5E2D1] bg-white text-[10px] font-bold text-[#294B32]">
                {index + 1}
              </span>
              <span>{instruction}</span>
            </li>
          ))}
        </ol>
      </div>

      <p className="mt-4 text-[10px] leading-5 text-[#68766A]">
        Take your time. You can pause or stop whenever you need;
        there is no perfect way to complete a practice.
      </p>

      <Button
        className="mt-6 w-full bg-[#294B32] text-white hover:bg-[#45694C]"
        size="lg"
        onClick={complete}
      >
        <CheckCircle2 />
        {completed ? "Complete again" : "Mark practice complete"}
      </Button>
    </Modal>
  );
}

