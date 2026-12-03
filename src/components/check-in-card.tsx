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
  const today = state.checkIns.find((item) => localDateKey(item.createdAt) === localDateKey(new Date()));
  const [mood, setMood] = useState<Mood | null>(today?.mood ?? null);
  const [stress, setStress] = useState(today?.stress ?? 5);
  const [reflection, setReflection] = useState(today?.reflection ?? "");

  useEffect(() => {
    if (!today) return;
    setMood(today.mood);
    setStress(today.stress);
    setReflection(today.reflection);
  }, [today?.id]); // Only restore when another saved check-in is selected.

  function submit() {
    if (!mood) {
      toast("Choose the mood closest to this moment first.");
      return;
    }
    saveCheckIn(mood, stress, reflection.trim());
    toast.success(today ? "Today’s check-in has been updated." : "Today’s check-in is saved on this device.");
  }

  return (
    <div>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">A moment for you</p>
          <h2 className="mt-2 font-display text-3xl">How are you arriving today?</h2>
        </div>
        {today && <span className="rounded-full bg-primary-soft px-3 py-1 text-[10px] font-bold text-primary">Checked in</span>}
      </div>
      <div className="mt-6 grid grid-cols-5 gap-1.5 sm:gap-2" role="group" aria-label="Today's mood">
        {moods.map(({ value, label, icon: Icon }) => (
          <button key={value} type="button" onClick={() => setMood(value)} aria-pressed={mood === value} className={cn("flex min-h-[4.6rem] flex-col items-center justify-center gap-2 rounded-xl border border-transparent bg-background/70 text-[10px] font-semibold text-muted-foreground transition-all hover:border-border hover:bg-secondary/60", mood === value && "border-primary/25 bg-primary-soft text-primary shadow-soft")}>
            <Icon className="size-5" strokeWidth={1.7} />
            {label}
          </button>
        ))}
      </div>
      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between text-xs font-semibold">
          <label htmlFor="home-stress">Stress level</label>
          <span className="text-primary">{stress}/10</span>
        </div>
        <input id="home-stress" className="range-calm" type="range" min="1" max="10" value={stress} onChange={(event) => setStress(Number(event.target.value))} />
        <div className="flex justify-between text-[10px] text-muted-foreground"><span>Very settled</span><span>Very stretched</span></div>
      </div>
      <label htmlFor="home-reflection" className="mt-5 block text-xs font-semibold">Anything you want to notice? <span className="font-normal text-muted-foreground">Optional</span></label>
      <textarea id="home-reflection" value={reflection} onChange={(event) => setReflection(event.target.value)} className="input-calm mt-2 min-h-20 resize-none text-sm" placeholder="A sentence is enough…" maxLength={1200} />
      <Button className="mt-4 w-full" onClick={submit}>{today ? "Update today’s check-in" : "Save today’s check-in"}</Button>
      <p className="mt-3 text-center text-[10px] leading-4 text-muted-foreground">Private to this browser. Nothing is sent anywhere.</p>
    </div>
  );
}
