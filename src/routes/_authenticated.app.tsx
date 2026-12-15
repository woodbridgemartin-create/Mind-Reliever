
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Activity,
  BookOpen,
  Check,
  ChevronRight,
  ClipboardCheck,
  Clock3,
  Flower2,
  Sparkles,
  TimerReset,
  Volume2,
  Wind,
  Zap,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { CheckInCard } from "@/components/check-in-card";
import {
  recommendedAreas,
  activityStreak,
  formatActivityDate,
  nextLesson,
  isLegacyAssessment,
} from "@/lib/wellbeing";
import { useWellbeing } from "@/state/wellbeing";
import { useAccount } from "@/state/account";

export const Route = createFileRoute("/_authenticated/app")({
  head: () => ({
    meta: [
      { title: "Today · Mind Reliever" },
      {
        name: "description",
        content:
          "Your personal wellbeing dashboard with guided programmes, daily reflections and wellbeing tools.",
      },
      { property: "og:title", content: "Today · Mind Reliever" },
      {
        property: "og:description",
        content: "Your personal wellbeing dashboard, programme and daily reflections.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: HomePage,
});

function getPreferredWelcomeVoice(): Promise<SpeechSynthesisVoice | null> {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return Promise.resolve(null);
  }

  const synthesis = window.speechSynthesis;

  const findVoice = () => {
    const voices = synthesis.getVoices();

    const femaleHints = [
      "female", "woman", "samantha", "victoria", "karen", "moira",
      "fiona", "serena", "kate", "susan", "zira", "tessa", "veena",
      "ava", "jenny", "aria", "libby", "sonia", "hazel", "siri",
      "emma", "olivia", "sarah", "sophie", "lucy", "amy",
    ];

    const maleHints = [
      "male", "man", "daniel", "george", "ryan", "arthur", "oliver",
      "thomas", "james", "fred", "guy", "tom", "aaron", "andrew",
      "david", "mark", "stephen", "matthew", "liam", "noah",
      "graham", "jack", "john", "richard", "william",
    ];

    const britishVoices = voices.filter((voice) =>
      voice.lang.toLowerCase().startsWith("en-gb")
    );

    const englishVoices = voices.filter((voice) =>
      voice.lang.toLowerCase().startsWith("en")
    );

    const isFemale = (voice: SpeechSynthesisVoice) =>
      femaleHints.some((hint) => voice.name.toLowerCase().includes(hint));

    const isMale = (voice: SpeechSynthesisVoice) =>
      maleHints.some((hint) => voice.name.toLowerCase().includes(hint));

    return (
      britishVoices.find((voice) => isMale(voice) && !isFemale(voice)) ??
      englishVoices.find((voice) => isMale(voice) && !isFemale(voice)) ??
      null
    );
  };

  const availableVoice = findVoice();
  if (availableVoice) return Promise.resolve(availableVoice);

  return new Promise((resolve) => {
    let finished = false;
    let timeout = 0;

    const finish = (voice: SpeechSynthesisVoice | null) => {
      if (finished) return;
      finished = true;
      synthesis.removeEventListener("voiceschanged", checkVoices);
      window.clearTimeout(timeout);
      resolve(voice);
    };

    const checkVoices = () => {
      const voice = findVoice();
      if (voice) finish(voice);
    };

    timeout = window.setTimeout(() => finish(findVoice()), 2000);
    synthesis.addEventListener("voiceschanged", checkVoices);
  });
}

function HomePage() {
  const { state, updatePreferences } = useWellbeing();
  const account = useAccount();

  const [welcomeMessage, setWelcomeMessage] = useState(
    "A little moment of calm, just for you."
  );

  const welcomeAttempted = useRef<string | null>(null);
  const welcomeSessionRef = useRef(0);

  const completed = state.completedDays.length;
  const progress = Math.round((completed / 15) * 100);
  const lesson = nextLesson(state.completedDays);
  const latestAssessment = state.assessments[0];

  const recommendations =
    latestAssessment && !isLegacyAssessment(latestAssessment)
      ? recommendedAreas(latestAssessment.areas)
      : [];

  const streak = activityStreak(state.activities);

  // Daily Welcome speech uses the same British male voice preference as the lessons.
  const speakWelcome = useCallback(async () => {
    if (
      typeof window === "undefined" ||
      !("speechSynthesis" in window)
    ) {
      setWelcomeMessage(
        "Audio greetings are not supported by this browser."
      );
      return;
    }

    const session = ++welcomeSessionRef.current;
    window.speechSynthesis.cancel();

    setWelcomeMessage("Finding a British male voice...");

    const selectedVoice = await getPreferredWelcomeVoice();

    if (session !== welcomeSessionRef.current) return;

    if (!selectedVoice) {
      setWelcomeMessage(
        "A British male voice is not available on this device. Please check its installed speech voices."
      );
      return;
    }

    const name = state.profile.name?.trim() || "there";
    const storageId = account.user?.id || "guest";
    const today = new Date();

    const dateKey = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, "0"),
      String(today.getDate()).padStart(2, "0"),
    ].join("-");

    const storageKey = `mind-reliever.daily-welcome.${storageId}`;

    const utterance = new SpeechSynthesisUtterance(
      `Hello, ${name}. It's good to see you. How are you feeling today? Take a moment for yourself. There's no rush.`
    );

    utterance.voice = selectedVoice;
    utterance.lang = selectedVoice.lang;
    utterance.rate = 0.9;
    utterance.pitch = 0.95;
    utterance.volume = 1;

    utterance.onstart = () => {
      if (session !== welcomeSessionRef.current) return;

      try {
        window.localStorage.setItem(storageKey, dateKey);
      } catch {
        // Audio can still play if local storage is unavailable.
      }

      setWelcomeMessage("Your British male voice welcome is playing.");
    };

    utterance.onend = () => {
      if (session !== welcomeSessionRef.current) return;

      setWelcomeMessage(
        "Your daily welcome is complete. Take today at your own pace."
      );
    };

    utterance.onerror = () => {
      if (session !== welcomeSessionRef.current) return;

      setWelcomeMessage(
        "Your browser may have blocked audio. Press Replay welcome to try again."
      );
    };

    try {
      window.speechSynthesis.speak(utterance);
      setWelcomeMessage("Your daily welcome is ready.");
    } catch {
      setWelcomeMessage(
        "Audio could not start automatically. Press Replay welcome to try again."
      );
    }
  }, [state.profile.name, account.user?.id]);

  // Dashboard toggle uses the same saved preference as the Profile page.
  const toggleDailyWelcome = useCallback(
    (enabled: boolean) => {
      if (
        !enabled &&
        typeof window !== "undefined" &&
        "speechSynthesis" in window
      ) {
        welcomeSessionRef.current += 1;
        window.speechSynthesis.cancel();
        setWelcomeMessage("Your Daily Welcome is turned off.");
      } else if (enabled) {
        setWelcomeMessage(
          "Your Daily Welcome is on. Your greeting will play once a day."
        );
      }

      updatePreferences({ dailyWelcome: enabled });
    },
    [updatePreferences]
  );

  // Stop audio if the preference is switched off elsewhere.
  useEffect(() => {
    if (
      !state.preferences.dailyWelcome &&
      typeof window !== "undefined" &&
      "speechSynthesis" in window
    ) {
      welcomeSessionRef.current += 1;
      window.speechSynthesis.cancel();
    }
  }, [state.preferences.dailyWelcome]);

  // Play once per day when the dashboard opens.
  useEffect(() => {
    if (account.loading) return;
    if (!state.preferences.dailyWelcome) return;

    const today = new Date();

    const dateKey = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, "0"),
      String(today.getDate()).padStart(2, "0"),
    ].join("-");

    const storageId = account.user?.id || "guest";
    const storageKey = `mind-reliever.daily-welcome.${storageId}`;
    const attemptKey = `${storageKey}:${dateKey}`;

    if (welcomeAttempted.current === attemptKey) return;

    let lastPlayed = "";

    try {
      lastPlayed = window.localStorage.getItem(storageKey) || "";
    } catch {
      // Continue without daily playback tracking if storage is unavailable.
    }

    if (lastPlayed === dateKey) return;

    welcomeAttempted.current = attemptKey;
    speakWelcome();
  }, [
    account.loading,
    account.user?.id,
    state.preferences.dailyWelcome,
    speakWelcome,
  ]);

  return (
    <div className="min-h-screen space-y-8 pb-8 sm:space-y-10">
      {/* Welcome */}
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#8B9F72] opacity-30" />
              <span className="relative inline-flex size-2 rounded-full bg-[#66845A]" />
            </span>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#66845A]">
              Your personal wellbeing space
            </p>
          </div>

          <h1 className="font-display text-3xl font-semibold tracking-[-0.045em] text-[#294B32] sm:text-4xl">
            Welcome back, {state.profile.name}.
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-6 text-[#718071]">
            A little progress, a little more clarity. Make today count in your
            own way.
          </p>
        </div>

        <div className="flex w-fit items-center gap-3 rounded-2xl border border-[#E1E5D9] bg-[#FFFDF7] px-4 py-3 shadow-sm">
          <div className="flex size-11 items-center justify-center rounded-xl bg-[#F5E9DE] text-[#A66E50]">
            <Zap className="size-5" />
          </div>
          <div>
            <p className="text-xl font-bold leading-none text-[#294B32]">
              {streak}
              <span className="ml-1 text-xs font-medium text-[#899286]">
                day{streak === 1 ? "" : "s"}
              </span>
            </p>
            <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[#899286]">
              Activity streak
            </p>
          </div>
        </div>
      </section>

      {/* Daily Welcome */}
      <section className="flex flex-col gap-4 rounded-2xl border border-[#DDE5D8] bg-gradient-to-r from-[#EAF0E5] to-[#FFFDF7] p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#DCE8D5] text-[#45694A]">
            <Volume2 className="size-5" />
          </div>

          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#58764F]">
              Your Daily Welcome
            </p>
            <p className="mt-1 text-sm font-semibold text-[#294B32]">
              A moment just for you.
            </p>
            <p className="mt-1 text-xs leading-5 text-[#718071]">
              {welcomeMessage}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-[#526453]">
              {state.preferences.dailyWelcome ? "On" : "Off"}
            </span>

            <button
              type="button"
              role="switch"
              aria-checked={state.preferences.dailyWelcome}
              aria-label="Daily Welcome"
              onClick={() =>
                toggleDailyWelcome(!state.preferences.dailyWelcome)
              }
              className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#66845A] focus-visible:ring-offset-2 ${
                state.preferences.dailyWelcome
                  ? "border-[#45694A] bg-[#45694A]"
                  : "border-[#B8CBB4] bg-[#D9DED4]"
              }`}
            >
              <span
                className={`inline-block size-5 rounded-full bg-white shadow-sm transition-transform ${
                  state.preferences.dailyWelcome
                    ? "translate-x-6"
                    : "translate-x-1"
                }`}
              />
            </button>
          </div>

          {state.preferences.dailyWelcome && (
            <button
              type="button"
              onClick={speakWelcome}
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-[#B8CBB4] bg-[#FFFDF7] px-4 text-xs font-bold text-[#34543A] transition-colors hover:bg-[#DCE8D8]"
            >
              <Volume2 className="size-4" />
              Replay welcome
            </button>
          )}
        </div>
      </section>

      {/* Main dashboard */}
      <div className="grid gap-6 xl:grid-cols-[1.45fr_0.85fr]">
        <div className="min-w-0 space-y-6">
          {/* Programme hero */}
          <section className="relative isolate overflow-hidden rounded-[26px] bg-gradient-to-br from-[#294B32] via-[#355B3D] to-[#49694A] p-6 text-white shadow-[0_18px_45px_rgba(41,75,50,0.15)] sm:p-9">
            <div className="pointer-events-none absolute -right-24 -top-32 -z-10 size-[390px] rounded-full border border-[#E5EDE1]/[0.15]" />
            <div className="pointer-events-none absolute -right-10 -top-20 -z-10 size-[280px] rounded-full border border-[#E5EDE1]/[0.12]" />
            <div className="pointer-events-none absolute right-10 top-10 -z-10 size-48 rounded-full bg-[#C8D6B8]/10 blur-[80px]" />
            <div className="pointer-events-none absolute -bottom-24 left-1/3 -z-10 size-64 rounded-full bg-[#A9BD91]/[0.12] blur-[90px]" />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE8D1]/20 bg-[#DCE8D1]/10 px-3 py-2">
                <Sparkles className="size-3.5 text-[#DCE8D1]" />
                <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#E7EEDF]">
                  Guided wellbeing programme
                </span>
              </div>

              <span className="rounded-full border border-white/15 bg-white/[0.08] px-3 py-2 text-[10px] font-semibold text-[#E8EDE3]">
                {completed} / 15 days completed
              </span>
            </div>

            <div className="mt-8 max-w-xl">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4E0C8]">
                {completed === 15
                  ? "Programme completed"
                  : `Your next step · Day ${lesson.day}`}
              </p>

              <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.12] tracking-[-0.04em] text-white sm:text-4xl">
                {completed === 15
                  ? "Keep building on your progress."
                  : lesson.title}
              </h2>

              <p className="mt-4 max-w-lg text-sm leading-7 text-[#E0E8DB]">
                {completed === 15
                  ? "Your 15-day programme is complete. Revisit a lesson or return to the practices that work for you."
                  : lesson.subtitle}
              </p>
            </div>

            <div className="mt-8 max-w-xl">
              <div className="mb-3 flex items-center justify-between text-xs">
                <span className="font-medium text-[#E0E8DB]">
                  Programme progress
                </span>
                <span className="font-bold tabular-nums text-[#E5EEDB]">
                  {progress}%
                </span>
              </div>

              <div
                className="h-2 overflow-hidden rounded-full bg-black/20 ring-1 ring-white/[0.10]"
                role="progressbar"
                aria-label="Programme completion"
                aria-valuenow={progress}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#D5E3C7] to-[#AFC69B] shadow-[0_0_14px_rgba(213,227,199,0.25)] transition-all duration-700"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                to="/programme/$day"
                params={{ day: String(lesson.day) }}
                className="inline-flex min-h-12 items-center gap-3 rounded-xl bg-[#E5EDDB] px-5 text-sm font-bold text-[#294B32] shadow-lg shadow-black/10 transition-all hover:-translate-y-0.5 hover:bg-white hover:shadow-xl"
              >
                {completed ? "Continue programme" : "Begin day one"}
                <ArrowRight className="size-4" />
              </Link>

              <span className="inline-flex items-center gap-2 text-xs text-[#E0E8DB]">
                <Clock3 className="size-4 text-[#D5E3C7]" />
                {lesson.duration} minutes · at your own pace
              </span>
            </div>

            <div className="mt-8 flex items-center gap-3 border-t border-white/15 pt-5">
              <div className="flex gap-1.5">
                {[1, 2, 3].map((item) => (
                  <span
                    key={item}
                    className="size-1.5 rounded-full bg-[#D5E3C7]"
                  />
                ))}
              </div>
              <p className="text-[10px] font-medium text-[#E0E8DB]">
                One step at a time. Progress at your own pace.
              </p>
            </div>
          </section>

          {/* Assessment prompt */}
          {!latestAssessment && (
            <Link
              to="/assessment"
              className="group flex flex-col justify-between gap-5 rounded-[22px] border border-[#DCE5D5] bg-gradient-to-r from-[#EAF0E5] to-[#FFFDF7] p-5 transition-all hover:border-[#AFC2A5] hover:shadow-md sm:flex-row sm:items-center sm:p-6"
            >
              <div className="flex items-start gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#DCE8D5] text-[#45694A]">
                  <ClipboardCheck className="size-5" />
                </div>

                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#58764F]">
                    Personalised guidance
                  </p>
                  <h2 className="mt-2 font-display text-xl font-semibold tracking-tight text-[#294B32]">
                    Understand your starting point.
                  </h2>
                  <p className="mt-2 max-w-md text-xs leading-5 text-[#718071]">
                    An 18-question wellbeing reflection can help identify
                    useful areas to focus on. About 6 minutes.
                  </p>
                </div>
              </div>

              <span className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#294B32] px-4 text-xs font-bold text-white transition-all group-hover:bg-[#3B6243]">
                Take assessment
                <ArrowUpRight className="size-4" />
              </span>
            </Link>
          )}

          {/* Recommendation */}
          {latestAssessment && recommendations[0] && (
            <Link
              to="/tools/exercises"
              className="group flex items-center gap-4 rounded-[22px] border border-[#DCE5D5] bg-gradient-to-r from-[#EAF0E5] to-[#FFFDF7] p-5 transition-all hover:border-[#AFC2A5] hover:shadow-sm"
            >
              <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#DCE8D5] text-[#45694A]">
                <Sparkles className="size-5" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#58764F]">
                  Suggested for you
                </p>
                <p className="mt-1 truncate text-sm font-bold text-[#294B32]">
                  {recommendations[0].exercise}
                </p>
                <p className="mt-1 text-xs text-[#718071]">
                  Based on your latest wellbeing reflection
                </p>
              </div>

              <ChevronRight className="size-5 shrink-0 text-[#66845A] transition-transform group-hover:translate-x-1" />
            </Link>
          )}

          {/* Wellbeing tools */}
          <section>
            <div className="mb-4 flex items-end justify-between gap-4">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#66845A]">
                  Explore your tools
                </p>
                <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-[#294B32]">
                  Support, when you need it.
                </h2>
                <p className="mt-1 text-xs text-[#718071]">
                  Practical exercises for wherever today finds you.
                </p>
              </div>

              <Link
                to="/tools"
                className="hidden items-center gap-1 text-xs font-bold text-[#45694A] transition-colors hover:text-[#294B32] sm:inline-flex"
              >
                All tools
                <ArrowRight className="size-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Link
                to="/tools/breathing"
                className="group relative overflow-hidden rounded-[22px] border border-[#D8E4D2] bg-gradient-to-br from-[#E5EDE1] to-[#FFFDF7] p-5 transition-all hover:-translate-y-1 hover:border-[#B7CBAE] hover:shadow-lg hover:shadow-[#294B32]/[0.06] sm:p-6"
              >
                <div className="pointer-events-none absolute -right-8 -top-8 size-32 rounded-full bg-[#B9CEAA]/25 blur-3xl" />

                <div className="relative flex items-center justify-between">
                  <div className="flex size-11 items-center justify-center rounded-2xl bg-[#D5E3CD] text-[#45694A]">
                    <Wind className="size-5" />
                  </div>
                  <ArrowUpRight className="size-4 text-[#58764F] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>

                <h3 className="relative mt-7 font-display text-xl font-semibold text-[#294B32]">
                  Breathe
                </h3>
                <p className="relative mt-2 text-[11px] leading-5 text-[#657464]">
                  Guided breathing patterns from 1–5 minutes.
                </p>
                <p className="relative mt-5 text-[9px] font-bold uppercase tracking-[0.15em] text-[#45694A]">
                  Explore breathing
                </p>
              </Link>

              <Link
                to="/tools/relaxation"
                className="group relative overflow-hidden rounded-[22px] border border-[#E9DCCE] bg-gradient-to-br from-[#F7EDE3] to-[#FFFDF7] p-5 transition-all hover:-translate-y-1 hover:border-[#D9BCA5] hover:shadow-lg hover:shadow-[#8A6248]/[0.06] sm:p-6"
              >
                <div className="pointer-events-none absolute -right-8 -top-8 size-32 rounded-full bg-[#DDB99C]/25 blur-3xl" />

                <div className="relative flex items-center justify-between">
                  <div className="flex size-11 items-center justify-center rounded-2xl bg-[#F0DFD0] text-[#986B4D]">
                    <Flower2 className="size-5" />
                  </div>
                  <ArrowUpRight className="size-4 text-[#986B4D] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>

                <h3 className="relative mt-7 font-display text-xl font-semibold text-[#294B32]">
                  Unwind
                </h3>
                <p className="relative mt-2 text-[11px] leading-5 text-[#75675B]">
                  Grounding, mindfulness and relaxation practices.
                </p>
                <p className="relative mt-5 text-[9px] font-bold uppercase tracking-[0.15em] text-[#986B4D]">
                  Explore relaxation
                </p>
              </Link>
            </div>

            <Link
              to="/tools"
              className="mt-3 flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#E1E5D9] bg-[#FFFDF7] text-xs font-bold text-[#587064] transition-colors hover:border-[#B7CBAE] hover:text-[#294B32] sm:hidden"
            >
              Explore all wellbeing tools
              <ArrowRight className="size-4" />
            </Link>
          </section>
        </div>

        {/* Daily check-in */}
        <div className="h-fit rounded-[24px] border border-[#E1E5D9] bg-[#FFFDF7] p-3 shadow-sm xl:sticky xl:top-24">
          <div className="rounded-[18px] bg-gradient-to-br from-[#294B32] to-[#49694A] p-5 text-white sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex size-10 items-center justify-center rounded-xl border border-[#DCE8D1]/20 bg-[#DCE8D1]/10 text-[#DCE8D1]">
                <Activity className="size-5" />
              </div>
              <span className="rounded-full border border-[#DCE8D1]/20 bg-[#DCE8D1]/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-[#E7EEDF]">
                Your daily moment
              </span>
            </div>

            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#D5E3C7]">
              Daily reflection
            </p>

            <h2 className="mt-2 font-display text-2xl font-semibold leading-tight tracking-tight text-white">
              How are you arriving today?
            </h2>

            <p className="mt-2 text-xs leading-5 text-[#E0E8DB]">
              Take a moment to notice how you feel. There is no right or wrong
              answer.
            </p>
          </div>

          <div className="px-2 pb-2 pt-4">
            <CheckInCard />
          </div>
        </div>
      </div>

      {/* Statistics */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#66845A]">
              Your journey
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-[#294B32]">
              Your progress at a glance.
            </h2>
          </div>

          <Link
            to="/progress"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#45694A] transition-colors hover:text-[#294B32]"
          >
            Full progress
            <ArrowRight className="size-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
          <StatCard
            label="Lessons completed"
            value={completed}
            icon={<BookOpen className="size-5" />}
            detail="Of 15 programme days"
            accent="green"
          />

          <StatCard
            label="Exercises explored"
            value={state.completedExercises.length}
            icon={<Flower2 className="size-5" />}
            detail="Practices completed"
            accent="sage"
          />

          <StatCard
            label="Daily check-ins"
            value={state.checkIns.length}
            icon={<Activity className="size-5" />}
            detail="Moments recorded"
            accent="olive"
          />

          <StatCard
            label={
              latestAssessment && isLegacyAssessment(latestAssessment)
                ? "Legacy score"
                : "Wellbeing score"
            }
            value={latestAssessment?.score ?? "—"}
            icon={<Sparkles className="size-5" />}
            detail={
              latestAssessment && isLegacyAssessment(latestAssessment)
                ? "Original · not comparable"
                : "Latest reflection"
            }
            accent="terracotta"
          />
        </div>
      </section>

      {/* Recent activity */}
      <section>
        <div className="mb-4 flex items-end justify-between">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#66845A]">
              Keep moving forward
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-[#294B32]">
              Recent activity.
            </h2>
          </div>

          <Link
            to="/progress"
            className="text-xs font-bold text-[#45694A] transition-colors hover:text-[#294B32]"
          >
            View history
          </Link>
        </div>

        <div className="overflow-hidden rounded-[22px] border border-[#E1E5D9] bg-[#FFFDF7] shadow-sm">
          {state.activities.length === 0 ? (
            <div className="px-6 py-10 text-center">
              <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-[#E8EFE5] text-[#58764F]">
                <TimerReset className="size-5" />
              </div>
              <h3 className="mt-4 text-sm font-bold text-[#294B32]">
                Your journey starts here.
              </h3>
              <p className="mx-auto mt-2 max-w-sm text-xs leading-5 text-[#718071]">
                Your completed lessons, practices and check-ins will appear
                here as you use Mind Reliever.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#E9EAE1]">
              {state.activities.slice(0, 4).map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-[#F5F6EF]"
                >
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#E8EFE5] text-[#45694A]">
                    <Check className="size-5" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-[#294B32]">
                      {activity.title}
                    </p>
                    <p className="mt-1 text-[10px] text-[#899286]">
                      {formatActivityDate(activity.completedAt)}
                    </p>
                  </div>

                  {activity.minutes !== undefined && (
                    <span className="shrink-0 rounded-lg border border-[#E1E5D9] bg-[#F5F6EF] px-3 py-2 text-[10px] font-semibold text-[#718071]">
                      {activity.minutes} min
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Disclaimer */}
      <div className="flex items-start gap-3 rounded-2xl border border-[#E1E5D9] bg-[#FFFDF7] px-5 py-4">
        <div className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg bg-[#E8EFE5] text-[#58764F]">
          <Sparkles className="size-3.5" />
        </div>
        <p className="text-[10px] leading-5 text-[#718071]">
          Mind Reliever supports everyday wellbeing and does not diagnose,
          cure, or treat anxiety disorders. If distress persists or affects
          daily life, consider speaking with a qualified professional.
        </p>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  icon,
  detail,
  accent,
}: {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  detail: string;
  accent: "green" | "sage" | "olive" | "terracotta";
}) {
  const accents = {
    green: "bg-[#E5EDE1] text-[#45694A]",
    sage: "bg-[#EDF1E8] text-[#627A5C]",
    olive: "bg-[#F0F0E1] text-[#777A45]",
    terracotta: "bg-[#F7EAE1] text-[#A66E50]",
  };

  return (
    <div className="group rounded-[20px] border border-[#E1E5D9] bg-[#FFFDF7] p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#B7CBAE] hover:shadow-md sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <div
          className={`flex size-10 items-center justify-center rounded-xl ${accents[accent]}`}
        >
          {icon}
        </div>
        <ArrowUpRight className="size-4 text-[#B0B6A9] transition-colors group-hover:text-[#58764F]" />
      </div>

      <p className="mt-6 font-display text-3xl font-semibold tracking-tight text-[#294B32]">
        {value}
      </p>

      <p className="mt-1 text-xs font-bold text-[#526453]">{label}</p>
      <p className="mt-1 text-[10px] text-[#899286]">{detail}</p>
    </div>
  );
}


