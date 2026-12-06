
import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  AudioLines,
  Clock3,
  Play,
  Pause,
  Square,
  Volume2,
} from "lucide-react";
import { Badge, Button, Card, PageHeader } from "@/components/ui";
import { relaxationAudio } from "@/data/exercises";

export const Route = createFileRoute("/tools/audio")({
  head: () => ({
    meta: [
      { title: "Relaxation audio · Mind Reliever" },
      {
        name: "description",
        content: "Listen to guided relaxation practices with Mind Reliever.",
      },
    ],
  }),
  component: AudioPage,
});

const guidance: Record<string, string> = {
  "audio-evening":
    "Welcome to your evening settling practice. Find a comfortable position and allow yourself to relax and prepare for sleep. Gently release the tension in your shoulders. Take a slow breath in, and slowly breathe out. Let the events of the day begin to fade into the background. You do not need to solve anything right now. Allow yourself this quiet moment to rest. Continue breathing gently, and when you are ready, let your body settle into the evening.",

  "audio-body":
    "Welcome to your restful body scan. Find a comfortable position and gently close your eyes if that feels comfortable. Bring your attention to your feet. Notice how they feel, without needing to change anything. Slowly move your attention up through your legs, your hips, your stomach and your chest. Allow your shoulders to soften. Notice your arms, your hands, your neck and your face. If you notice tension, simply acknowledge it and let yourself relax. Take one slow breath, and enjoy this moment of stillness.",
};

function AudioPage() {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    return () => window.speechSynthesis?.cancel();
  }, []);

  function stopAudio() {
    window.speechSynthesis?.cancel();
    setPlayingId(null);
    setPaused(false);
  }

  function playAudio(id: string) {
    const text = guidance[id];

    if (!text || !("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    // Slower, gentler speech settings
    utterance.rate = 0.72;
    utterance.pitch = 0.85;
    utterance.volume = 0.8;

    utterance.onend = () => {
      setPlayingId(null);
      setPaused(false);
    };

    utterance.onerror = () => {
      setPlayingId(null);
      setPaused(false);
    };

    setPlayingId(id);
    setPaused(false);

    window.speechSynthesis.speak(utterance);
  }

  function togglePause() {
    if (paused) {
      window.speechSynthesis.resume();
      setPaused(false);
    } else {
      window.speechSynthesis.pause();
      setPaused(true);
    }
  }

  return (
    <div className="mx-auto max-w-4xl">
      <Link
        to="/tools/relaxation"
        className="mb-5 inline-flex min-h-10 items-center gap-2 text-xs font-bold text-muted-foreground"
      >
        <ArrowLeft className="size-4" />
        Relaxation studio
      </Link>

      <PageHeader
        eyebrow="Relaxation audio"
        title="Take a moment to unwind."
        description="Choose a guided listening practice and give yourself a little space to slow down."
      />

      <div className="mb-6 flex items-start gap-3 rounded-xl bg-sand/55 p-4 text-xs leading-5 text-sand-foreground">
        <Volume2 className="mt-0.5 size-4 shrink-0" />
        <p>
          <span className="font-bold">Listening guidance:</span> Audio is
          spoken using your device's built-in voice. Available voices may
          vary between devices.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {relaxationAudio.map((audio) => {
          const available = Boolean(guidance[audio.id]);
          const isPlaying = playingId === audio.id;

          return (
            <Card
              key={audio.id}
              className="flex min-h-[18rem] flex-col p-6"
            >
              <div className="flex size-12 items-center justify-center rounded-2xl bg-secondary text-primary">
                <AudioLines className="size-5" />
              </div>

              <Badge className="mt-5 w-fit bg-muted text-muted-foreground">
                {available ? "Guided listening" : "Coming soon"}
              </Badge>

              <h2 className="mt-4 font-display text-2xl">
                {audio.name}
              </h2>

              <p className="mt-2 flex-1 text-xs leading-5 text-muted-foreground">
                {audio.description}
              </p>

              <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-4 text-[10px] font-semibold text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Clock3 className="size-3" />
                  {audio.duration} min
                </span>
                <AudioLines className="size-4" />
              </div>

              {available ? (
                <div className="mt-4 flex gap-2">
                  {isPlaying ? (
                    <>
                      <Button
                        className="flex-1"
                        size="sm"
                        variant="secondary"
                        onClick={togglePause}
                      >
                        {paused ? (
                          <Play className="size-4" />
                        ) : (
                          <Pause className="size-4" />
                        )}
                        {paused ? "Resume" : "Pause"}
                      </Button>

                      <Button
                        size="sm"
                        variant="outline"
                        onClick={stopAudio}
                      >
                        <Square className="size-3.5" />
                        Stop
                      </Button>
                    </>
                  ) : (
                    <Button
                      className="w-full"
                      size="sm"
                      onClick={() => playAudio(audio.id)}
                    >
                      <Play className="size-4" />
                      Listen
                    </Button>
                  )}
                </div>
              ) : (
                <p className="mt-4 text-xs text-muted-foreground">
                  Genuine ambient rain audio will be added later.
                </p>
              )}
            </Card>
          );
        })}
      </div>

      <p className="mt-6 text-center text-[10px] leading-5 text-muted-foreground">
        You can pause or stop a practice at any time. These are spoken
        introductions rather than full-length recordings.
      </p>
    </div>
  );
}


