
import {
  Pause,
  Play,
  RotateCcw,
  Square,
  Timer,
  Wind,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { toast } from "sonner";
import { Badge, Button, Card, ProgressBar } from "@/components/ui";
import { cn } from "@/lib/utils";
import { useWellbeing } from "@/state/wellbeing";
import {
  getPreferredSpeechVoice,
  configureSpeech,
} from "@/lib/speech";

export type BreathPhase = {
  kind: "Inhale" | "Hold" | "Exhale";
  seconds: number;
};

export type BreathingTechnique = {
  id: string;
  name: string;
  description: string;
  phases: BreathPhase[];
};

export const breathingTechniques: BreathingTechnique[] = [
  {
    id: "gentle",
    name: "Gentle breathing",
    description: "A quiet rhythm with a slightly longer exhale.",
    phases: [
      { kind: "Inhale", seconds: 4 },
      { kind: "Exhale", seconds: 6 },
    ],
  },
  {
    id: "box",
    name: "Box breathing",
    description: "Four equal parts to steady your attention.",
    phases: [
      { kind: "Inhale", seconds: 4 },
      { kind: "Hold", seconds: 4 },
      { kind: "Exhale", seconds: 4 },
      { kind: "Hold", seconds: 4 },
    ],
  },
  {
    id: "four-six",
    name: "4–6 breathing",
    description: "Four counts in, six counts out, without strain.",
    phases: [
      { kind: "Inhale", seconds: 4 },
      { kind: "Exhale", seconds: 6 },
    ],
  },
  {
    id: "slow",
    name: "Slow calming",
    description: "A spacious five-count inhale and seven-count exhale.",
    phases: [
      { kind: "Inhale", seconds: 5 },
      { kind: "Exhale", seconds: 7 },
    ],
  },
  {
    id: "reset",
    name: "Short reset",
    description: "A one-minute pause with an easy, even rhythm.",
    phases: [
      { kind: "Inhale", seconds: 3 },
      { kind: "Exhale", seconds: 3 },
    ],
  },
];

type SessionStatus = "idle" | "running" | "paused" | "complete";

function formatTime(milliseconds: number) {
  const total = Math.max(0, Math.ceil(milliseconds / 1000));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

export function BreathingStudio() {
  const {
    recordActivity,
    state,
    updatePreferences,
  } = useWellbeing();

  const audioGuidance = state.preferences.audioGuidance;

  const [technique, setTechnique] = useState(breathingTechniques[0]!);
  const [minutes, setMinutes] = useState(3);
  const [status, setStatus] = useState<SessionStatus>("idle");
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [phaseRemaining, setPhaseRemaining] = useState(
    technique.phases[0]!.seconds * 1000
  );
  const [remaining, setRemaining] = useState(minutes * 60_000);
  const [sessionKey, setSessionKey] = useState(0);

  const sessionEnd = useRef(0);
  const phaseEnd = useRef(0);
  const remainingRef = useRef(minutes * 60_000);
  const phaseRemainingRef = useRef(phaseRemaining);
  const speechRequestRef = useRef(0);

  const phase = technique.phases[phaseIndex]!;

  const cycleDuration = useMemo(
    () => technique.phases.reduce((sum, item) => sum + item.seconds, 0),
    [technique]
  );

  const stopSpeech = useCallback(() => {
    speechRequestRef.current += 1;

    if (
      typeof window !== "undefined" &&
      "speechSynthesis" in window
    ) {
      window.speechSynthesis.cancel();
    }
  }, []);

  // Speak a short cue when each breathing phase begins.
  useEffect(() => {
    if (
      status !== "running" ||
      !audioGuidance ||
      typeof window === "undefined" ||
      !("speechSynthesis" in window)
    ) {
      stopSpeech();
      return;
    }

    stopSpeech();
    const requestId = speechRequestRef.current;
    let cancelled = false;

    async function announcePhase() {
      const preferred = await getPreferredSpeechVoice();

      if (
        cancelled ||
        requestId !== speechRequestRef.current ||
        !audioGuidance
      ) {
        return;
      }

      if (!preferred.voice) return;

      const messages: Record<BreathPhase["kind"], string> = {
        Inhale: "Breathe in gently.",
        Hold: "Hold softly, without straining.",
        Exhale: "Breathe out slowly.",
      };

      const utterance = configureSpeech(
        new SpeechSynthesisUtterance(messages[phase.kind]),
        preferred.voice
      );

      window.speechSynthesis.speak(utterance);
    }

    void announcePhase();

    return () => {
      cancelled = true;
      stopSpeech();
    };
  }, [
    status,
    phaseIndex,
    technique,
    audioGuidance,
    phase.kind,
    stopSpeech,
  ]);

  // Stop spoken guidance immediately when switched OFF.
  useEffect(() => {
    if (!audioGuidance) {
      stopSpeech();
    }
  }, [audioGuidance, stopSpeech]);

  function toggleAudioGuidance() {
    const nextValue = !audioGuidance;

    if (!nextValue) {
      stopSpeech();
    }

    updatePreferences({
      audioGuidance: nextValue,
    });
  }

  function reset(
    nextTechnique = technique,
    nextMinutes = minutes
  ) {
    stopSpeech();
    setStatus("idle");
    setPhaseIndex(0);

    const total = nextMinutes * 60_000;
    const first = nextTechnique.phases[0]!.seconds * 1000;

    setRemaining(total);
    setPhaseRemaining(first);

    remainingRef.current = total;
    phaseRemainingRef.current = first;

    setSessionKey((key) => key + 1);
  }

  function chooseTechnique(next: BreathingTechnique) {
    setTechnique(next);

    const defaultMinutes = next.id === "reset" ? 1 : 3;

    setMinutes(defaultMinutes);
    reset(next, defaultMinutes);
  }

  function start() {
    stopSpeech();

    const now = performance.now();
    const total = minutes * 60_000;
    const first = technique.phases[0]!.seconds * 1000;

    remainingRef.current = total;
    phaseRemainingRef.current = first;

    sessionEnd.current = now + total;
    phaseEnd.current = now + first;

    setRemaining(total);
    setPhaseRemaining(first);
    setPhaseIndex(0);
    setSessionKey((key) => key + 1);
    setStatus("running");
  }

  function pause() {
    stopSpeech();

    const now = performance.now();

    remainingRef.current = Math.max(0, sessionEnd.current - now);
    phaseRemainingRef.current = Math.max(0, phaseEnd.current - now);

    setRemaining(remainingRef.current);
    setPhaseRemaining(phaseRemainingRef.current);
    setStatus("paused");
  }

  function resume() {
    const now = performance.now();

    sessionEnd.current = now + remainingRef.current;
    phaseEnd.current = now + phaseRemainingRef.current;

    setStatus("running");
  }

  function finish(completedNaturally = false) {
    stopSpeech();

    const elapsed = Math.max(
      0,
      minutes * 60_000 - remainingRef.current
    );

    setStatus("complete");
    setRemaining(0);

    if (elapsed >= 1000 || completedNaturally) {
      recordActivity({
        kind: "breathing",
        title: technique.name,
        minutes: Math.max(1, Math.round(elapsed / 60_000)),
      });

      toast.success(
        completedNaturally
          ? "Breathing session complete."
          : "Session finished. Even a short pause counts."
      );
    }
  }

  useEffect(() => {
    if (status !== "running") return;

    const timer = window.setInterval(() => {
      const now = performance.now();
      const sessionLeft = sessionEnd.current - now;
      let phaseLeft = phaseEnd.current - now;

      if (sessionLeft <= 0) {
        remainingRef.current = 0;
        window.clearInterval(timer);
        setStatus("complete");
        setRemaining(0);

        recordActivity({
          kind: "breathing",
          title: technique.name,
          minutes,
        });

        toast.success("Breathing session complete.");
        return;
      }

      if (phaseLeft <= 0) {
        let nextIndex = phaseIndex;
        let overshoot = -phaseLeft;

        do {
          nextIndex = (nextIndex + 1) % technique.phases.length;

          const nextDuration =
            technique.phases[nextIndex]!.seconds * 1000;

          if (overshoot < nextDuration) {
            phaseEnd.current = now + nextDuration - overshoot;
            phaseLeft = nextDuration - overshoot;
            break;
          }

          overshoot -= nextDuration;
        } while (true);

        setPhaseIndex(nextIndex);
      }

      remainingRef.current = sessionLeft;
      phaseRemainingRef.current = Math.max(0, phaseLeft);

      setRemaining(sessionLeft);
      setPhaseRemaining(Math.max(0, phaseLeft));
    }, 100);

    return () => window.clearInterval(timer);
  }, [status, phaseIndex, technique, minutes, recordActivity]);

  // Stop any outstanding speech when this component unmounts.
  useEffect(() => {
    return () => stopSpeech();
  }, [stopSpeech]);

  const holdScale =
    phase.kind === "Hold" &&
    phaseIndex > 0 &&
    technique.phases[phaseIndex - 1]?.kind === "Inhale";

  const progress =
    ((minutes * 60_000 - remaining) / (minutes * 60_000)) * 100;

  return (
    <div className="grid gap-5 xl:grid-cols-[0.68fr_1.32fr]">
      <Card className="h-fit p-5 sm:p-6">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
          Choose your rhythm
        </p>

        <div className="mt-4 space-y-2">
          {breathingTechniques.map((item) => (
            <button
              key={item.id}
              onClick={() => chooseTechnique(item)}
              aria-pressed={technique.id === item.id}
              className={cn(
                "w-full rounded-xl border border-transparent px-4 py-3 text-left transition-colors hover:bg-secondary/55",
                technique.id === item.id
                  ? "border-primary/20 bg-primary-soft/60"
                  : "bg-background/55"
              )}
            >
              <span className="flex items-center justify-between gap-3">
                <span className="text-sm font-bold">{item.name}</span>
                {technique.id === item.id && (
                  <span className="size-2 rounded-full bg-primary" />
                )}
              </span>

              <span className="mt-1 block text-[10px] leading-4 text-muted-foreground">
                {item.phases
                  .map(
                    (item) =>
                      `${item.kind.toLowerCase()} ${item.seconds}s`
                  )
                  .join(" · ")}
              </span>
            </button>
          ))}
        </div>

        <div className="mt-6 border-t border-border pt-5">
          <label
            htmlFor="session-duration"
            className="text-xs font-bold"
          >
            Session duration
          </label>

          <select
            id="session-duration"
            value={minutes}
            disabled={status === "running" || status === "paused"}
            onChange={(event) => {
              const value = Number(event.target.value);
              setMinutes(value);
              reset(technique, value);
            }}
            className="input-calm mt-2 min-h-11 text-sm"
          >
            <option value={1}>1 minute</option>
            <option value={3}>3 minutes</option>
            <option value={5}>5 minutes</option>
            <option value={10}>10 minutes</option>
          </select>
        </div>

        <div className="mt-6 border-t border-border pt-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {audioGuidance ? (
                <Volume2 className="size-4 text-primary" />
              ) : (
                <VolumeX className="size-4 text-muted-foreground" />
              )}

              <span className="text-xs font-bold">
                Audio guidance
              </span>
            </div>

            <Button
              size="sm"
              variant="outline"
              onClick={toggleAudioGuidance}
              aria-pressed={audioGuidance}
            >
              {audioGuidance ? "ON" : "OFF"}
            </Button>
          </div>

          <p className="mt-2 text-[10px] leading-5 text-muted-foreground">
            {audioGuidance
              ? "Spoken breathing cues will guide each phase. You can switch them off at any time."
              : "Spoken cues are off. Follow the visual breathing circle and written prompts instead."}
          </p>
        </div>

        <p className="mt-5 text-[10px] leading-5 text-muted-foreground">
          Keep every breath comfortable. If you feel light-headed,
          stop and return to your usual breathing.
        </p>
      </Card>

      <Card className="relative flex min-h-[38rem] flex-col overflow-hidden bg-secondary/45 p-6 text-center sm:p-8">
        <div className="relative z-10 flex items-center justify-between gap-3">
          <Badge className="bg-card">
            <Wind className="size-3.5" />
            {technique.name}
          </Badge>

          <span className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
            <Timer className="size-4" />
            {formatTime(remaining)}
          </span>
        </div>

        <p className="relative z-10 mx-auto mt-4 max-w-sm text-xs leading-5 text-muted-foreground">
          {technique.description}
        </p>

        <div className="relative my-auto flex min-h-72 items-center justify-center py-8">
          <div className="absolute size-64 rounded-full border border-primary/10 sm:size-80" />
          <div className="absolute size-52 rounded-full border border-primary/15 sm:size-64" />

          <div className="flex size-44 items-center justify-center sm:size-52">
            <div
              key={`${sessionKey}-${phaseIndex}`}
              className={cn(
                "flex size-full items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lifted",
                status === "idle" && "scale-[0.72]",
                phase.kind === "Hold" &&
                  (holdScale ? "scale-100" : "scale-[0.72]"),
                status !== "idle" &&
                  phase.kind === "Inhale" &&
                  "animate-breathe-in",
                status !== "idle" &&
                  phase.kind === "Exhale" &&
                  "animate-breathe-out"
              )}
              style={{
                animationDuration: `${phase.seconds}s`,
                animationPlayState:
                  status === "paused" ? "paused" : "running",
              }}
            >
              <div>
                <p className="font-display text-3xl">
                  {status === "idle"
                    ? "Ready"
                    : status === "complete"
                      ? "Complete"
                      : phase.kind}
                </p>

                {(status === "running" || status === "paused") && (
                  <p
                    className="mt-1 font-display text-5xl"
                    aria-live="polite"
                  >
                    {Math.max(1, Math.ceil(phaseRemaining / 1000))}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10">
          <p className="min-h-5 text-xs font-semibold text-secondary-foreground">
            {status === "idle"
              ? `${cycleDuration}-second cycle · follow the circle gently`
              : status === "paused"
                ? "Paused · resume whenever you are ready"
                : status === "complete"
                  ? "Notice how you feel, without needing anything to be different."
                  : phase.kind === "Hold"
                    ? "Hold softly, without straining"
                    : phase.kind === "Inhale"
                      ? "Breathe in comfortably"
                      : "Let the breath leave slowly"}
          </p>

          <ProgressBar
            value={progress}
            label="Breathing session progress"
            className="mx-auto mt-5 max-w-sm"
          />

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {status === "idle" && (
              <Button size="lg" onClick={start}>
                <Play />
                Start session
              </Button>
            )}

            {status === "running" && (
              <>
                <Button size="lg" onClick={pause}>
                  <Pause />
                  Pause
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => finish(false)}
                >
                  <Square />
                  Finish
                </Button>
              </>
            )}

            {status === "paused" && (
              <>
                <Button size="lg" onClick={resume}>
                  <Play />
                  Resume
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => finish(false)}
                >
                  <Square />
                  Finish
                </Button>
              </>
            )}

            {status === "complete" && (
              <Button size="lg" onClick={start}>
                <RotateCcw />
                Go again
              </Button>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}

