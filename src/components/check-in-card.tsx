
import { useEffect, useState } from "react";
import { Cloud, CloudRain, Minus, Sparkles, Sun } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui";
import { localDateKey } from "@/lib/wellbeing";
import { cn } from "@/lib/utils";
import { useWellbeing, type Mood } from "@/state/wellbeing";

const moods: { value: Mood; label: string; icon: typeof Sun }[] = [
  { value: "low", label: "Low", icon: CloudRain },
  { value: "tender", label: "Tender", icon: Cloud },
  { value: "steady", label: "Steady", icon: Minus },
  { value: "good", label: "Good", icon: Sun },
  { value: "bright", label: "Bright", icon: Sparkles },
];

export function CheckInCard() {
  const { state, saveCheckIn } = useWellbeing();

  const today = state.checkIns.find(
    (item) =>
      localDateKey(item.createdAt) === localDateKey(new Date()),
  );

  const [mood, setMood] = useState<Mood | null>(today?.mood ?? null);
  const [stress, setStress] = useState(today?.stress ?? 5);
  const [reflection, setReflection] = useState(today?.reflection ?? "");

  useEffect(() => {
    if (!today) return;
    setMood(today.mood);
    setStress(today.stress);
    setReflection(today.reflection);
  }, [today?.id]);

  function submit() {
    if (!mood) {
      toast("Choose the mood closest to this moment first.");
      return;
    }

    saveCheckIn(mood, stress, reflection.trim());

    toast.success(
      today
        ? "Today’s check-in has been updated."
        : "Today’s check-in is saved on this device.",
    );
  }

  return (
    <div className="text-[#263329]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#667267]">
            A moment for you
          </p>

          <h2 className="mt-2 font-display text-2xl font-semibold leading-tight text-[#294B32]">
            How are you arriving today?
          </h2>
        </div>

        {today && (
          <span className="shrink-0 rounded-full border border-[#C8D8C4] bg-[#E5EDE1] px-3 py-1.5 text-xs font-semibold text-[#294B32]">
            Checked in
          </span>
        )}
      </div>

      <div
        className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-5"
        role="group"
        aria-label="Today's mood"
      >
        {moods.map(({ value, label, icon: Icon }) => {
          const selected = mood === value;

          return (
            <button
              key={value}
              type="button"
              onClick={() => setMood(value)}
              aria-pressed={selected}
              className={cn(
                "flex min-h-[76px] flex-col items-center justify-center gap-2 rounded-xl border px-2 py-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#49694A] focus-visible:ring-offset-2",
                selected
                  ? "border-[#294B32] bg-[#E5EDE1] text-[#294B32] shadow-sm"
                  : "border-[#DEDCCF] bg-[#FFFDF7] text-[#344238] hover:border-[#82977D] hover:bg-[#F5F3EA]",
              )}
            >
              <Icon className="size-5" strokeWidth={1.8} />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-6">
        <div className="mb-3 flex items-center justify-between gap-3">
          <label
            htmlFor="home-stress"
            className="text-sm font-semibold text-[#344238]"
          >
            Stress level
          </label>

          <span className="rounded-lg bg-[#E5EDE1] px-3 py-1 text-sm font-bold tabular-nums text-[#294B32]">
            {stress} / 10
          </span>
        </div>

        <input
          id="home-stress"
          className="range-calm w-full"
          style={{ accentColor: "#294B32" }}
          type="range"
          min="1"
          max="10"
          value={stress}
          onChange={(event) => setStress(Number(event.target.value))}
        />

        <div className="mt-2 flex justify-between gap-3 text-xs text-[#667267]">
          <span>Very settled</span>
          <span>Very stretched</span>
        </div>
      </div>

      <div className="mt-6">
        <label
          htmlFor="home-reflection"
          className="block text-sm font-semibold text-[#344238]"
        >
          Anything you want to notice?
          <span className="ml-1 font-normal text-[#788276]">
            (Optional)
          </span>
        </label>

        <textarea
          id="home-reflection"
          value={reflection}
          onChange={(event) => setReflection(event.target.value)}
          className="mt-2 min-h-24 w-full resize-y rounded-xl border border-[#DEDCCF] bg-[#FFFDF7] px-4 py-3 text-sm leading-relaxed text-[#263329] placeholder:text-[#899187] focus:border-[#49694A] focus:outline-none focus:ring-2 focus:ring-[#49694A]/20"
          placeholder="A sentence is enough…"
          maxLength={1200}
        />
      </div>

      <Button
        className="mt-4 w-full bg-[#294B32] text-white hover:bg-[#203C28]"
        onClick={submit}
      >
        {today ? "Update today’s check-in" : "Save today’s check-in"}
      </Button>

      <p className="mt-3 text-center text-xs leading-relaxed text-[#788276]">
        Take a moment for yourself. You can update your check-in at any time.
      </p>
    </div>
  );
}

