import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { WellbeingArea } from "@/data/assessment";
import { localDateKey, restartedProgramme, type Activity, type ActivityKind, type ProgrammeAttempt } from "@/lib/wellbeing";
import { useAccount } from "@/state/account";
import { toast } from "sonner";

export type Mood = "low" | "tender" | "steady" | "good" | "bright";
export type CheckIn = { id: string; createdAt: string; mood: Mood; stress: number; reflection: string };
export type AssessmentResult = { id: string; completedAt: string; answers: Record<string, number>; score: number; areas: Record<WellbeingArea, number>; scoringVersion?: "wellbeing-v2" };
export type Preferences = { notifications: boolean; reminderTime: string; weeklySummary: boolean; gentleMotion: boolean };
export type Profile = { id: string; name: string; email: string };

type WellbeingState = {
  profile: Profile;
  completedDays: number[];
  completedExercises: string[];
  checkIns: CheckIn[];
  assessments: AssessmentResult[];
  reflections: Record<number, string>;
  activities: Activity[];
  preferences: Preferences;
  programmeHistory: ProgrammeAttempt[];
  currentAttemptId: string;
  programmeStartedAt: string;
};

type NewActivity = { kind: ActivityKind; title: string; minutes?: number; id?: string };

type WellbeingContextValue = {
  state: WellbeingState;
  hydrated: boolean;
  completeDay: (day: number, reflection: string) => void;
  saveReflection: (day: number, reflection: string) => void;
  saveCheckIn: (mood: Mood, stress: number, reflection: string) => void;
  saveAssessment: (result: Omit<AssessmentResult, "id" | "completedAt">) => void;
  recordActivity: (activity: NewActivity) => void;
  completeExercise: (id: string, title: string, minutes: number, kind?: ActivityKind) => void;
  updateProfile: (profile: Pick<Profile, "name" | "email">) => Promise<void>;
  updatePreferences: (preferences: Partial<Preferences>) => void;
  restartProgramme: () => void;
  clearData: () => void;
};

const STORAGE_KEY = "mind-reliever.wellbeing.v1";
// Read the original local key during migration without discarding an existing user's data.
const LEGACY_STORAGE_KEY = ["anxi", "ethe", "wellbeing", "v1"].join(".");

const defaultState: WellbeingState = {
  profile: { id: "local-maya", name: "Maya", email: "" },
  completedDays: [],
  completedExercises: [],
  checkIns: [],
  assessments: [],
  reflections: {},
  activities: [],
  preferences: { notifications: false, reminderTime: "19:00", weeklySummary: false, gentleMotion: true },
  programmeHistory: [],
  currentAttemptId: "attempt-1",
  programmeStartedAt: "",
};

const WellbeingContext = createContext<WellbeingContextValue | null>(null);

function makeId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function isStoredState(value: unknown): value is WellbeingState {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Partial<WellbeingState>;
  return Boolean(
    candidate.profile && typeof candidate.profile.name === "string" &&
    Array.isArray(candidate.completedDays) && Array.isArray(candidate.completedExercises) &&
    Array.isArray(candidate.checkIns) && Array.isArray(candidate.assessments) &&
    Array.isArray(candidate.activities) && candidate.reflections && candidate.preferences,
  );
}

export function WellbeingProvider({ children }: { children: ReactNode }) {
  const account = useAccount();
  const [state, setState] = useState<WellbeingState>(defaultState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY) ?? window.localStorage.getItem(LEGACY_STORAGE_KEY);
      if (stored) {
        const parsed: unknown = JSON.parse(stored);
        if (isStoredState(parsed)) setState({ ...defaultState, ...parsed });
      }
    } catch {
      // A damaged or unavailable local store falls back to a clean private profile.
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // The app remains usable if private browsing prevents persistence.
    }
  }, [state, hydrated]);

  const recordActivity = useCallback((activity: NewActivity) => {
    setState((current) => {
      const id = activity.id ?? makeId(activity.kind);
      if (current.activities.some((item) => item.id === id)) return current;
      const next: Activity = { id, kind: activity.kind, title: activity.title, completedAt: new Date().toISOString() };
      if (activity.minutes !== undefined) next.minutes = activity.minutes;
      return { ...current, activities: [next, ...current.activities].slice(0, 500) };
    });
  }, []);

  const completeDay = useCallback((day: number, reflection: string) => {
    setState((current) => {
      const alreadyComplete = current.completedDays.includes(day);
      const id = `lesson-${current.currentAttemptId}-${day}`;
      const now = new Date().toISOString();
      const activity: Activity = { id, kind: "lesson", title: `Day ${day} completed`, completedAt: now, minutes: 8 };
      const completedInCurrentAttempt = current.activities.some((item) => item.id === id || (current.currentAttemptId === "attempt-1" && item.id === `lesson-${day}`));
      return {
        ...current,
        completedDays: alreadyComplete ? current.completedDays : [...current.completedDays, day].sort((a, b) => a - b),
        reflections: { ...current.reflections, [day]: reflection },
        activities: completedInCurrentAttempt ? current.activities : [activity, ...current.activities],
        programmeStartedAt: current.programmeStartedAt || now,
      };
    });
  }, []);

  const saveReflection = useCallback((day: number, reflection: string) => {
    setState((current) => ({ ...current, reflections: { ...current.reflections, [day]: reflection } }));
  }, []);

  const saveCheckIn = useCallback((mood: Mood, stress: number, reflection: string) => {
    setState((current) => {
      const now = new Date();
      const today = localDateKey(now);
      const existing = current.checkIns.find((item) => localDateKey(item.createdAt) === today);
      const id = existing?.id ?? makeId("check-in");
      const checkIn: CheckIn = { id, createdAt: now.toISOString(), mood, stress, reflection };
      const activity: Activity = { id: `check-in-${today}`, kind: "check-in", title: "Daily check-in", completedAt: now.toISOString(), minutes: 2 };
      return {
        ...current,
        checkIns: [checkIn, ...current.checkIns.filter((item) => item.id !== id)],
        activities: [activity, ...current.activities.filter((item) => item.id !== activity.id)],
      };
    });
  }, []);

  const saveAssessment = useCallback((result: Omit<AssessmentResult, "id" | "completedAt">) => {
    setState((current) => {
      const now = new Date().toISOString();
      const id = makeId("assessment");
      return {
        ...current,
        assessments: [{ ...result, id, completedAt: now }, ...current.assessments],
        activities: [{ id: `activity-${id}`, kind: "assessment", title: `Wellbeing check · ${result.score}/100`, completedAt: now, minutes: 6 }, ...current.activities],
      };
    });
  }, []);

  const completeExercise = useCallback((id: string, title: string, minutes: number, kind: ActivityKind = "exercise") => {
    setState((current) => {
      const activityId = makeId(kind);
      const activity: Activity = { id: activityId, kind, title, completedAt: new Date().toISOString(), minutes };
      return {
        ...current,
        completedExercises: current.completedExercises.includes(id) ? current.completedExercises : [...current.completedExercises, id],
        activities: [activity, ...current.activities],
      };
    });
  }, []);

  const updateProfile = useCallback(async (profile: Pick<Profile, "name" | "email">) => {
    if (account.user) {
      if (!account.profile) throw new Error("Wait for your account profile to load, or retry.");
      await account.save({ displayName: profile.name });
      return;
    }
    setState((current) => ({ ...current, profile: { ...current.profile, ...profile } }));
  }, [account]);

  const updatePreferences = useCallback((preferences: Partial<Preferences>) => {
    if (account.user) {
      if (!account.profile) { toast.error("Your account profile must load before changing preferences."); return; }
      void account.save({ preferences }).catch((error: unknown) => toast.error(error instanceof Error ? error.message : "Preferences could not be saved."));
      return;
    }
    setState((current) => ({ ...current, preferences: { ...current.preferences, ...preferences } }));
  }, [account]);

  const restartProgramme = useCallback(() => {
    setState((current) => ({
      ...current,
      ...restartedProgramme(current.currentAttemptId, current.completedDays, current.programmeStartedAt, current.programmeHistory),
    }));
  }, []);

  const clearData = useCallback(() => {
    setState((current) => ({ ...defaultState, profile: current.profile }));
  }, []);

  const value = useMemo(() => ({
    state: account.user ? { ...state, profile: { id: account.user.id, name: account.profile?.displayName || "Your profile", email: account.user.email ?? "" }, preferences: account.profile?.preferences ?? defaultState.preferences } : state, hydrated, completeDay, saveReflection, saveCheckIn, saveAssessment, recordActivity,
    completeExercise, updateProfile, updatePreferences, restartProgramme, clearData,
  }), [account.user, account.profile, state, hydrated, completeDay, saveReflection, saveCheckIn, saveAssessment, recordActivity, completeExercise, updateProfile, updatePreferences, restartProgramme, clearData]);

  return <WellbeingContext.Provider value={value}>{children}</WellbeingContext.Provider>;
}

export function useWellbeing() {
  const context = useContext(WellbeingContext);
  if (!context) throw new Error("useWellbeing must be used inside WellbeingProvider");
  return context;
}

export function getStoredStateForExport() {
  return window.localStorage.getItem(STORAGE_KEY) ?? window.localStorage.getItem(LEGACY_STORAGE_KEY) ?? JSON.stringify(defaultState, null, 2);
}
