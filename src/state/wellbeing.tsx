
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { WellbeingArea } from "@/data/assessment";
import {
  localDateKey,
  type Activity,
  type ActivityKind,
  type ProgrammeAttempt,
} from "@/lib/wellbeing";
import type { ProgrammeId } from "@/state/wellbeing-schema";
import { mergeImportedData } from "@/lib/account/wellbeing-schema";
import { useAccount } from "@/state/account";
import {
  readWellbeingData,
  saveWellbeingData,
} from "@/lib/account/wellbeing.functions";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";

export type Mood = "low" | "tender" | "steady" | "good" | "bright";

export type CheckIn = {
  id: string;
  createdAt: string;
  mood: Mood;
  stress: number;
  reflection: string;
};

export type AssessmentResult = {
  id: string;
  completedAt: string;
  answers: Record<string, number>;
  score: number;
  areas: Record<WellbeingArea, number>;
  scoringVersion?: "wellbeing-v2";
};

export type Preferences = {
  notifications: boolean;
  reminderTime: string;
  weeklySummary: boolean;
  gentleMotion: boolean;
  dailyWelcome: boolean;
  audioGuidance: boolean;
};

export type Profile = { id: string; name: string; email: string };

export type ProgrammeProgress = {
  attemptId: string;
  startedAt: string;
  completedDays: number[];
  reflections: Record<string, string>;
};

export type ProgrammeHistoryEntry = ProgrammeAttempt & {
  programmeId?: ProgrammeId;
  reflections?: Record<string, string>;
};

type WellbeingState = {
  profile: Profile;
  completedDays: number[];
  completedExercises: string[];
  checkIns: CheckIn[];
  assessments: AssessmentResult[];
  reflections: Record<number, string>;
  activities: Activity[];
  preferences: Preferences;
  programmeHistory: ProgrammeHistoryEntry[];
  currentAttemptId: string;
  programmeStartedAt: string;
  programmeProgress: Partial<Record<ProgrammeId, ProgrammeProgress>>;
  activeProgrammeId: ProgrammeId;
};

type CloudWellbeingData = Omit<WellbeingState, "profile" | "preferences">;

type NewActivity = {
  kind: ActivityKind;
  title: string;
  minutes?: number;
  id?: string;
};

type WellbeingContextValue = {
  state: WellbeingState;
  hydrated: boolean;
  completeDay: (day: number, reflection: string, programmeId?: ProgrammeId) => void;
  saveReflection: (day: number, reflection: string, programmeId?: ProgrammeId) => void;
  setActiveProgramme: (programmeId: ProgrammeId) => void;
  saveCheckIn: (mood: Mood, stress: number, reflection: string) => void;
  saveAssessment: (
    result: Omit<AssessmentResult, "id" | "completedAt">
  ) => void;
  recordActivity: (activity: NewActivity) => void;
  completeExercise: (
    id: string,
    title: string,
    minutes: number,
    kind?: ActivityKind
  ) => void;
  updateProfile: (profile: Pick<Profile, "name" | "email">) => Promise<void>;
  updatePreferences: (preferences: Partial<Preferences>) => void;
  restartProgramme: (programmeId?: ProgrammeId) => void;
  clearData: () => void;
};

const STORAGE_KEY = "mind-reliever.wellbeing.v1";
const LEGACY_STORAGE_KEY = ["anxi", "ethe", "wellbeing", "v1"].join(".");
const OWNER_KEY = "mind-reliever.wellbeing.owner.v1";
const CLEAR_KEY_PREFIX = "mind-reliever.wellbeing.cleared.";

const programmeLengths: Record<ProgrammeId, number> = {
  "30-day": 30,
  "90-day": 90,
  "365-day": 365,
};

const defaultPreferences: Preferences = {
  notifications: false,
  reminderTime: "19:00",
  weeklySummary: false,
  gentleMotion: true,
  dailyWelcome: true,
  audioGuidance: true,
};

const defaultState: WellbeingState = {
  profile: { id: "local-guest", name: "", email: "" },
  completedDays: [],
  completedExercises: [],
  checkIns: [],
  assessments: [],
  reflections: {},
  activities: [],
  preferences: defaultPreferences,
  programmeHistory: [],
  currentAttemptId: "attempt-1",
  programmeStartedAt: "",
  programmeProgress: {},
  activeProgrammeId: "30-day",
};

const WellbeingContext = createContext<WellbeingContextValue | null>(null);

function makeId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function accountStorageKey(userId: string) {
  return `${STORAGE_KEY}.account.${userId}`;
}

function isProgrammeId(value: unknown): value is ProgrammeId {
  return (
    value === "30-day" ||
    value === "90-day" ||
    value === "365-day"
  );
}

function normaliseProgress(
  progress: Partial<Record<ProgrammeId, ProgrammeProgress>> | undefined
): Partial<Record<ProgrammeId, ProgrammeProgress>> {
  const result: Partial<Record<ProgrammeId, ProgrammeProgress>> = {};

  if (!progress || typeof progress !== "object") return result;

  for (const programmeId of Object.keys(programmeLengths) as ProgrammeId[]) {
    const item = progress[programmeId];

    if (!item || typeof item !== "object") continue;

    result[programmeId] = {
      attemptId:
        typeof item.attemptId === "string"
          ? item.attemptId
          : makeId("attempt"),
      startedAt:
        typeof item.startedAt === "string" ? item.startedAt : "",
      completedDays: Array.isArray(item.completedDays)
        ? [...new Set(
            item.completedDays.filter(
              (day) =>
                Number.isInteger(day) &&
                day >= 1 &&
                day <= programmeLengths[programmeId]
            )
          )].sort((a, b) => a - b)
        : [],
      reflections:
        item.reflections && typeof item.reflections === "object"
          ? item.reflections
          : {},
    };
  }

  return result;
}

/**
 * Migrate the original single-programme progress into the new 30-day journey.
 * Existing completed days and reflections are preserved.
 */
function migrateProgrammeState(state: WellbeingState): WellbeingState {
  const programmeProgress = normaliseProgress(state.programmeProgress);

  if (!programmeProgress["30-day"]) {
    programmeProgress["30-day"] = {
      attemptId: state.currentAttemptId || "attempt-1",
      startedAt: state.programmeStartedAt || "",
      completedDays: [...state.completedDays]
        .filter((day) => Number.isInteger(day) && day >= 1 && day <= 30)
        .sort((a, b) => a - b),
      reflections: Object.fromEntries(
        Object.entries(state.reflections).map(([day, reflection]) => [
          String(day),
          reflection,
        ])
      ),
    };
  }

  const activeProgrammeId = isProgrammeId(state.activeProgrammeId)
    ? state.activeProgrammeId
    : "30-day";

  const activeProgress = programmeProgress[activeProgrammeId];

  return {
    ...state,
    activeProgrammeId,
    programmeProgress,
    completedDays: activeProgress?.completedDays ?? [],
    reflections: Object.fromEntries(
      Object.entries(activeProgress?.reflections ?? {}).map(
        ([day, reflection]) => [Number(day), reflection]
      )
    ),
    currentAttemptId:
      activeProgress?.attemptId ?? state.currentAttemptId,
    programmeStartedAt:
      activeProgress?.startedAt ?? state.programmeStartedAt,
  };
}

/**
 * Remove only the original built-in sample profile.
 * Any genuine user-entered name is preserved.
 */
function removeSampleProfile(state: WellbeingState): WellbeingState {
  const isOriginalSample =
    state.profile.id === "local-maya" &&
    state.profile.name === "Maya" &&
    !state.profile.email;

  if (!isOriginalSample) return state;

  return {
    ...state,
    profile: {
      id: "local-guest",
      name: "",
      email: "",
    },
  };
}

function isStoredState(value: unknown): value is Partial<WellbeingState> & {
  profile: Profile;
  completedDays: number[];
  completedExercises: string[];
  checkIns: CheckIn[];
  assessments: AssessmentResult[];
  activities: Activity[];
  reflections: Record<number, string>;
  preferences: Preferences;
} {
  if (!value || typeof value !== "object") return false;

  const candidate = value as Partial<WellbeingState>;

  return Boolean(
    candidate.profile &&
      typeof candidate.profile.name === "string" &&
      Array.isArray(candidate.completedDays) &&
      Array.isArray(candidate.completedExercises) &&
      Array.isArray(candidate.checkIns) &&
      Array.isArray(candidate.assessments) &&
      Array.isArray(candidate.activities) &&
      candidate.reflections &&
      typeof candidate.reflections === "object" &&
      candidate.preferences
  );
}

function isCloudWellbeingData(value: unknown): value is CloudWellbeingData {
  if (!value || typeof value !== "object") return false;

  const candidate = value as Partial<CloudWellbeingData>;

  return Boolean(
    Array.isArray(candidate.completedDays) &&
      Array.isArray(candidate.completedExercises) &&
      Array.isArray(candidate.checkIns) &&
      Array.isArray(candidate.assessments) &&
      Array.isArray(candidate.activities) &&
      candidate.reflections &&
      typeof candidate.reflections === "object" &&
      Array.isArray(candidate.programmeHistory) &&
      typeof candidate.currentAttemptId === "string" &&
      typeof candidate.programmeStartedAt === "string"
  );
}

function toCloudData(state: WellbeingState): CloudWellbeingData {
  const {
    profile: _profile,
    preferences: _preferences,
    ...data
  } = state;

  return {
    ...data,
    reflections: Object.fromEntries(
      Object.entries(state.reflections).map(([day, reflection]) => [
        String(day),
        reflection,
      ])
    ),
    programmeProgress: normaliseProgress(state.programmeProgress),
    activeProgrammeId: state.activeProgrammeId,
  };
}

function readLocalState(key: string): WellbeingState | null {
  try {
    const stored = window.localStorage.getItem(key);
    if (!stored) return null;

    const parsed: unknown = JSON.parse(stored);

    if (isStoredState(parsed)) {
      return removeSampleProfile(
        migrateProgrammeState({
          ...defaultState,
          ...parsed,
          preferences: {
            ...defaultPreferences,
            ...parsed.preferences,
          },
          programmeHistory: parsed.programmeHistory ?? [],
          programmeProgress: parsed.programmeProgress ?? {},
          activeProgrammeId: isProgrammeId(parsed.activeProgrammeId)
            ? parsed.activeProgrammeId
            : "30-day",
        })
      );
    }
  } catch {
    // Ignore damaged local data and retain the safe default state.
  }

  return null;
}

export function WellbeingProvider({ children }: { children: ReactNode }) {
  const account = useAccount();
  const readCloud = useServerFn(readWellbeingData);
  const writeCloud = useServerFn(saveWellbeingData);

  const [state, setState] = useState<WellbeingState>(defaultState);
  const [hydrated, setHydrated] = useState(false);
  const [cloudReady, setCloudReady] = useState(false);

  const stateRef = useRef(state);
  const ownerRef = useRef<string | null>(null);
  const cloudIdentityRef = useRef<string | null>(null);

  const cloudUpdatedAtRef = useRef<string | null>(null);
  const cloudSaveQueueRef = useRef<Promise<void>>(Promise.resolve());

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  useEffect(() => {
    try {
      const owner = window.localStorage.getItem(OWNER_KEY);
      ownerRef.current = owner;

      const stored =
        window.localStorage.getItem(STORAGE_KEY) ??
        window.localStorage.getItem(LEGACY_STORAGE_KEY);

      if (stored) {
        const parsed: unknown = JSON.parse(stored);

        if (isStoredState(parsed)) {
          const next = removeSampleProfile(
            migrateProgrammeState({
              ...defaultState,
              ...parsed,
              preferences: {
                ...defaultPreferences,
                ...parsed.preferences,
              },
              programmeHistory: parsed.programmeHistory ?? [],
              programmeProgress: parsed.programmeProgress ?? {},
              activeProgrammeId: isProgrammeId(parsed.activeProgrammeId)
                ? parsed.activeProgrammeId
                : "30-day",
            })
          );

          setState(next);
          stateRef.current = next;
        }
      }
    } catch {
      // Keep the default state if local storage is unavailable.
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated || account.loading) return;

    if (account.user && (!account.profile || account.error)) return;

    let active = true;
    const userId = account.user?.id ?? null;

    setCloudReady(false);
    cloudUpdatedAtRef.current = null;

    const synchronise = async () => {
      if (!userId) {
        cloudIdentityRef.current = null;
        cloudUpdatedAtRef.current = null;

        if (ownerRef.current && ownerRef.current !== "guest") {
          const guestState = readLocalState(`${STORAGE_KEY}.guest`);
          const next = guestState ?? defaultState;
          setState(next);
          stateRef.current = next;
        }

        if (!ownerRef.current) {
          ownerRef.current = "guest";

          try {
            window.localStorage.setItem(OWNER_KEY, "guest");
          } catch {
            // Local storage may be unavailable.
          }
        }

        if (active) setCloudReady(true);
        return;
      }

      cloudIdentityRef.current = userId;

      if (ownerRef.current && ownerRef.current !== userId) {
        const accountState = readLocalState(accountStorageKey(userId));
        const next = accountState ?? defaultState;
        setState(next);
        stateRef.current = next;
      } else if (!ownerRef.current) {
        ownerRef.current = userId;

        try {
          window.localStorage.setItem(OWNER_KEY, userId);
        } catch {
          // Cloud storage remains available if local storage is unavailable.
        }
      }

      try {
        const remote = await readCloud();

        if (!active || cloudIdentityRef.current !== userId) return;

        if (remote?.data) {
          if (!isCloudWellbeingData(remote.data)) {
            throw new Error(
              "The saved wellbeing data has an unexpected format."
            );
          }

          cloudUpdatedAtRef.current = remote.updatedAt;

          const clearMarker = `${CLEAR_KEY_PREFIX}${userId}`;
          const wasCleared = window.localStorage.getItem(clearMarker);

          // An intentional deletion takes priority over older cloud data.
          // Otherwise, reconcile matching attempts and preserve offline data.
          const reconciledData = wasCleared
            ? toCloudData(stateRef.current)
            : mergeImportedData(
                remote.data,
                toCloudData(stateRef.current)
              );

          const saved = await writeCloud({
            data: {
              data: reconciledData,
              expectedUpdatedAt: remote.updatedAt,
            },
          });

          if (!active || cloudIdentityRef.current !== userId) return;

          cloudUpdatedAtRef.current = saved.updatedAt;

          if (wasCleared) {
            window.localStorage.removeItem(clearMarker);
          }

          const next = removeSampleProfile(
            migrateProgrammeState({
              ...defaultState,
              ...saved.data,
              profile: stateRef.current.profile,
              preferences: {
                ...defaultPreferences,
                ...stateRef.current.preferences,
              },
              programmeHistory: saved.data.programmeHistory ?? [],
              programmeProgress: saved.data.programmeProgress ?? {},
              activeProgrammeId: isProgrammeId(
                saved.data.activeProgrammeId
              )
                ? saved.data.activeProgrammeId
                : "30-day",
            })
          );

          setState(next);
          stateRef.current = next;
        } else {
          const saved = await writeCloud({
            data: {
              data: toCloudData(stateRef.current),
              expectedUpdatedAt: null,
            },
          });

          if (!active || cloudIdentityRef.current !== userId) return;

          cloudUpdatedAtRef.current = saved.updatedAt;
        }

        if (active && cloudIdentityRef.current === userId) {
          setCloudReady(true);
        }
      } catch (error) {
        console.error(
          "[Wellbeing] Initial cloud synchronisation failed:",
          error
        );

        if (active) {
          toast.error(
            error instanceof Error
              ? error.message
              : "Your wellbeing data could not be synchronised. Please retry."
          );
          setCloudReady(false);
        }
      }
    };

    void synchronise();

    return () => {
      active = false;
    };
  }, [
    hydrated,
    account.loading,
    account.user?.id,
    Boolean(account.profile),
    account.error,
    readCloud,
    writeCloud,
  ]);

  useEffect(() => {
    if (!hydrated) return;

    const userId = account.user?.id ?? null;

    if (userId) {
      if (!cloudReady || cloudIdentityRef.current !== userId) return;

      try {
        window.localStorage.setItem(
          accountStorageKey(userId),
          JSON.stringify(state)
        );
      } catch {
        // Cloud backup remains available if local storage is unavailable.
      }

      const timeout = window.setTimeout(() => {
        if (cloudIdentityRef.current !== userId) return;

        const job = cloudSaveQueueRef.current
          .catch(() => {})
          .then(async () => {
            if (cloudIdentityRef.current !== userId) return;

            const saved = await writeCloud({
              data: {
                data: toCloudData(state),
                expectedUpdatedAt: cloudUpdatedAtRef.current,
              },
            });

            if (cloudIdentityRef.current === userId) {
              cloudUpdatedAtRef.current = saved.updatedAt;
            }
          });

        cloudSaveQueueRef.current = job;

        void job.catch((error: unknown) => {
          console.error("[Wellbeing] Cloud save failed:", error);

          toast.error(
            error instanceof Error
              ? error.message
              : "Your wellbeing changes could not be backed up. Please retry."
          );
        });
      }, 700);

      return () => window.clearTimeout(timeout);
    }

    if (ownerRef.current === "guest" || !ownerRef.current) {
      try {
        window.localStorage.setItem(
          `${STORAGE_KEY}.guest`,
          JSON.stringify(state)
        );
        window.localStorage.setItem(OWNER_KEY, "guest");
        ownerRef.current = "guest";
      } catch {
        // The app remains usable if local storage is unavailable.
      }
    }
  }, [state, hydrated, cloudReady, account.user?.id, writeCloud]);

  const recordActivity = useCallback((activity: NewActivity) => {
    setState((current) => {
      const id = activity.id ?? makeId(activity.kind);
      if (current.activities.some((item) => item.id === id)) return current;

      const next: Activity = {
        id,
        kind: activity.kind,
        title: activity.title,
        completedAt: new Date().toISOString(),
      };

      if (activity.minutes !== undefined) next.minutes = activity.minutes;

      return {
        ...current,
        activities: [next, ...current.activities].slice(0, 500),
      };
    });
  }, []);

  const setActiveProgramme = useCallback((programmeId: ProgrammeId) => {
    setState((current) => {
      const migrated = migrateProgrammeState(current);
      const progress = migrated.programmeProgress[programmeId] ?? {
        attemptId: makeId("attempt"),
        startedAt: "",
        completedDays: [],
        reflections: {},
      };

      return {
        ...migrated,
        activeProgrammeId: programmeId,
        completedDays: progress.completedDays,
        reflections: Object.fromEntries(
          Object.entries(progress.reflections).map(([day, reflection]) => [
            Number(day),
            reflection,
          ])
        ),
        currentAttemptId: progress.attemptId,
        programmeStartedAt: progress.startedAt,
      };
    });
  }, []);

  const completeDay = useCallback(
    (day: number, reflection: string, requestedProgrammeId?: ProgrammeId) => {
      setState((current) => {
        const migrated = migrateProgrammeState(current);
        const programmeId =
          requestedProgrammeId ?? migrated.activeProgrammeId;

        if (
          !Number.isInteger(day) ||
          day < 1 ||
          day > programmeLengths[programmeId]
        ) {
          return current;
        }

        const existing = migrated.programmeProgress[programmeId] ?? {
          attemptId: makeId("attempt"),
          startedAt: "",
          completedDays: [],
          reflections: {},
        };

        const now = new Date().toISOString();
        const alreadyComplete = existing.completedDays.includes(day);
        const activityId = `lesson-${existing.attemptId}-${programmeId}-${day}`;

        const activity: Activity = {
          id: activityId,
          kind: "lesson",
          title: `Day ${day} completed`,
          completedAt: now,
          minutes: 8,
        };

        const alreadyRecorded = migrated.activities.some(
          (item) => item.id === activityId
        );

        const updatedProgress: ProgrammeProgress = {
          ...existing,
          startedAt: existing.startedAt || now,
          completedDays: alreadyComplete
            ? existing.completedDays
            : [...existing.completedDays, day].sort((a, b) => a - b),
          reflections: {
            ...existing.reflections,
            [String(day)]: reflection,
          },
        };

        const programmeProgress = {
          ...migrated.programmeProgress,
          [programmeId]: updatedProgress,
        };

        const next: WellbeingState = {
          ...migrated,
          programmeProgress,
          activities: alreadyRecorded
            ? migrated.activities
            : [activity, ...migrated.activities].slice(0, 500),
        };

        if (programmeId === next.activeProgrammeId) {
          next.completedDays = updatedProgress.completedDays;
          next.reflections = Object.fromEntries(
            Object.entries(updatedProgress.reflections).map(
              ([key, value]) => [Number(key), value]
            )
          );
          next.currentAttemptId = updatedProgress.attemptId;
          next.programmeStartedAt = updatedProgress.startedAt;
        }

        return next;
      });
    },
    []
  );

  const saveReflection = useCallback(
    (day: number, reflection: string, requestedProgrammeId?: ProgrammeId) => {
      setState((current) => {
        const migrated = migrateProgrammeState(current);
        const programmeId =
          requestedProgrammeId ?? migrated.activeProgrammeId;

        if (
          !Number.isInteger(day) ||
          day < 1 ||
          day > programmeLengths[programmeId]
        ) {
          return current;
        }

        const existing = migrated.programmeProgress[programmeId] ?? {
          attemptId: makeId("attempt"),
          startedAt: "",
          completedDays: [],
          reflections: {},
        };

        const updatedProgress = {
          ...existing,
          reflections: {
            ...existing.reflections,
            [String(day)]: reflection,
          },
        };

        const next: WellbeingState = {
          ...migrated,
          programmeProgress: {
            ...migrated.programmeProgress,
            [programmeId]: updatedProgress,
          },
        };

        if (programmeId === next.activeProgrammeId) {
          next.reflections = Object.fromEntries(
            Object.entries(updatedProgress.reflections).map(
              ([key, value]) => [Number(key), value]
            )
          );
        }

        return next;
      });
    },
    []
  );

  // Each submission is stored as a separate check-in.
  const saveCheckIn = useCallback(
    (mood: Mood, stress: number, reflection: string) => {
      setState((current) => {
        const now = new Date();
        const today = localDateKey(now);

        const checkIn: CheckIn = {
          id: makeId("check-in"),
          createdAt: now.toISOString(),
          mood,
          stress,
          reflection,
        };

        const activity: Activity = {
          id: `check-in-${today}`,
          kind: "check-in",
          title: "Daily check-in",
          completedAt: now.toISOString(),
          minutes: 2,
        };

        return {
          ...current,
          checkIns: [checkIn, ...current.checkIns],
          activities: [
            activity,
            ...current.activities.filter((item) => item.id !== activity.id),
          ],
        };
      });
    },
    []
  );

  const saveAssessment = useCallback(
    (result: Omit<AssessmentResult, "id" | "completedAt">) => {
      setState((current) => {
        const now = new Date().toISOString();
        const id = makeId("assessment");

        return {
          ...current,
          assessments: [
            { ...result, id, completedAt: now },
            ...current.assessments,
          ],
          activities: [
            {
              id: `activity-${id}`,
              kind: "assessment",
              title: `Wellbeing check · ${result.score}/100`,
              completedAt: now,
              minutes: 6,
            },
            ...current.activities,
          ],
        };
      });
    },
    []
  );

  const completeExercise = useCallback(
    (
      id: string,
      title: string,
      minutes: number,
      kind: ActivityKind = "exercise"
    ) => {
      setState((current) => {
        const activityId = makeId(kind);
        const activity: Activity = {
          id: activityId,
          kind,
          title,
          completedAt: new Date().toISOString(),
          minutes,
        };

        return {
          ...current,
          completedExercises: current.completedExercises.includes(id)
            ? current.completedExercises
            : [...current.completedExercises, id],
          activities: [activity, ...current.activities],
        };
      });
    },
    []
  );

  const updateProfile = useCallback(
    async (profile: Pick<Profile, "name" | "email">) => {
      if (account.user) {
        if (!account.profile) {
          throw new Error("Wait for your account profile to load, or retry.");
        }

        await account.save({ displayName: profile.name });
        return;
      }

      setState((current) => ({
        ...current,
        profile: { ...current.profile, ...profile },
      }));
    },
    [account]
  );

  const updatePreferences = useCallback(
    (preferences: Partial<Preferences>) => {
      if (account.user) {
        if (!account.profile) {
          toast.error(
            "Your account profile must load before changing preferences."
          );
          return;
        }

        void account
          .save({ preferences })
          .catch((error: unknown) =>
            toast.error(
              error instanceof Error
                ? error.message
                : "Preferences could not be saved."
            )
          );
        return;
      }

      setState((current) => ({
        ...current,
        preferences: { ...current.preferences, ...preferences },
      }));
    },
    [account]
  );

  const restartProgramme = useCallback(
    (requestedProgrammeId?: ProgrammeId) => {
      setState((current) => {
        const migrated = migrateProgrammeState(current);
        const programmeId =
          requestedProgrammeId ?? migrated.activeProgrammeId;

        const existing = migrated.programmeProgress[programmeId] ?? {
          attemptId: makeId("attempt"),
          startedAt: "",
          completedDays: [],
          reflections: {},
        };

        const now = new Date().toISOString();

        const historyEntry: ProgrammeHistoryEntry = {
          id: existing.attemptId,
          programmeId,
          startedAt: existing.startedAt || now,
          completedAt: now,
          completedDays: [...existing.completedDays],
          reflections: { ...existing.reflections },
        };

        const updatedProgress: ProgrammeProgress = {
          attemptId: makeId("attempt"),
          startedAt: "",
          completedDays: [],
          reflections: {},
        };

        const next: WellbeingState = {
          ...migrated,
          programmeHistory: [
            ...migrated.programmeHistory,
            historyEntry,
          ],
          programmeProgress: {
            ...migrated.programmeProgress,
            [programmeId]: updatedProgress,
          },
        };

        if (programmeId === next.activeProgrammeId) {
          next.completedDays = [];
          next.reflections = {};
          next.currentAttemptId = updatedProgress.attemptId;
          next.programmeStartedAt = "";
        }

        return next;
      });
    },
    []
  );

  const clearData = useCallback(() => {
    setState((current) => {
      const next: WellbeingState = {
        ...defaultState,
        profile: current.profile,
      };

      try {
        const userId = account.user?.id;

        if (userId) {
          window.localStorage.setItem(
            `${CLEAR_KEY_PREFIX}${userId}`,
            "true"
          );

          window.localStorage.setItem(
            accountStorageKey(userId),
            JSON.stringify(next)
          );
        } else {
          window.localStorage.setItem(
            `${STORAGE_KEY}.guest`,
            JSON.stringify(next)
          );
        }
      } catch {
        toast.error(
          "Your data was cleared on this device, but the deletion marker could not be saved."
        );
      }

      return next;
    });
  }, [account.user?.id]);

  const value = useMemo(
    () => ({
      state: account.user
        ? {
            ...state,
            profile: {
              id: account.user.id,
              name: account.profile?.displayName || "Your profile",
              email: account.user.email ?? "",
            },
            preferences: {
              ...defaultPreferences,
              ...account.profile?.preferences,
            },
          }
        : state,
      hydrated,
      completeDay,
      saveReflection,
      setActiveProgramme,
      saveCheckIn,
      saveAssessment,
      recordActivity,
      completeExercise,
      updateProfile,
      updatePreferences,
      restartProgramme,
      clearData,
    }),
    [
      account.user,
      account.profile,
      state,
      hydrated,
      completeDay,
      saveReflection,
      setActiveProgramme,
      saveCheckIn,
      saveAssessment,
      recordActivity,
      completeExercise,
      updateProfile,
      updatePreferences,
      restartProgramme,
      clearData,
    ]
  );

  return (
    <WellbeingContext.Provider value={value}>
      {children}
    </WellbeingContext.Provider>
  );
}

export function useWellbeing() {
  const context = useContext(WellbeingContext);

  if (!context) {
    throw new Error("useWellbeing must be used inside WellbeingProvider");
  }

  return context;
}

export function getStoredStateForExport() {
  return (
    window.localStorage.getItem(STORAGE_KEY) ??
    window.localStorage.getItem(LEGACY_STORAGE_KEY) ??
    JSON.stringify(defaultState, null, 2)
  );
}

