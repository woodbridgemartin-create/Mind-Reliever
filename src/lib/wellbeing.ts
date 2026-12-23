
import {
  assessmentQuestions,
  areaGuidance,
  type WellbeingArea,
} from "@/data/assessment";
import { getProgrammeLessons } from "@/data/programmes";
import type { ProgrammeId } from "@/state/wellbeing-schema";

export type ActivityKind =
  | "lesson"
  | "exercise"
  | "breathing"
  | "check-in"
  | "assessment"
  | "relaxation";

export type Activity = {
  id: string;
  kind: ActivityKind;
  title: string;
  completedAt: string;
  minutes?: number;
};

export type ProgrammeDefinition = {
  id: ProgrammeId;
  title: string;
  duration: number;
  description: string;
  stages: number;
};

export const programmes: ProgrammeDefinition[] = [
  {
    id: "30-day",
    title: "30-day programme",
    duration: 30,
    description:
      "Build a stronger foundation for everyday wellbeing, understand your stress and develop practical habits.",
    stages: 4,
  },
  {
    id: "90-day",
    title: "90-day programme",
    duration: 90,
    description:
      "Develop lasting change through deeper self-awareness, confidence, resilience and healthier relationships.",
    stages: 3,
  },
  {
    id: "365-day",
    title: "365-day programme",
    duration: 365,
    description:
      "A year-long journey of personal development, emotional wellbeing and sustainable everyday change.",
    stages: 12,
  },
];

export function getProgramme(programmeId: ProgrammeId) {
  const programme = programmes.find((item) => item.id === programmeId);

  if (!programme) {
    throw new Error("This programme is unavailable.");
  }

  return programme;
}

export function getProgrammeLength(programmeId: ProgrammeId) {
  return getProgramme(programmeId).duration;
}

export function calculateAssessment(answers: Record<string, number>) {
  if (
    assessmentQuestions.some(
      (question) => answers[question.id] === undefined
    )
  ) {
    throw new Error(
      "Every question must be answered before calculating a score."
    );
  }

  const areas = {} as Record<WellbeingArea, number>;
  const areaTotals = new Map<WellbeingArea, number[]>();

  for (const question of assessmentQuestions) {
    const answer = answers[question.id];

    if (
      answer === undefined ||
      answer < 0 ||
      answer > 4 ||
      !Number.isInteger(answer)
    ) {
      throw new Error(`Invalid response for ${question.id}.`);
    }

    const score = (question.positive ? answer : 4 - answer) * 25;
    const values = areaTotals.get(question.area) ?? [];

    values.push(score);
    areaTotals.set(question.area, values);
  }

  for (const [area, values] of areaTotals) {
    areas[area] = Math.round(
      values.reduce((sum, value) => sum + value, 0) / values.length
    );
  }

  const score = Math.round(
    Object.values(areas).reduce((sum, value) => sum + value, 0) /
      Object.values(areas).length
  );

  return { score, areas, scoringVersion: "wellbeing-v2" as const };
}

export function isLegacyAssessment(result: {
  score: number;
  scoringVersion?: string;
}) {
  return result.scoringVersion !== "wellbeing-v2";
}

export function scoreSummary(score: number) {
  if (score >= 80) {
    return {
      title: "A strong foundation",
      text: "Your responses suggest many supportive habits are working well. Keep making room for the practices that help.",
    };
  }

  if (score >= 60) {
    return {
      title: "A steady foundation",
      text: "You have useful resources to build on, with a few areas that may benefit from extra attention.",
    };
  }

  if (score >= 40) {
    return {
      title: "Some areas feel stretched",
      text: "Your responses suggest everyday pressures may be taking more energy. Small, regular practices could help.",
    };
  }

  return {
    title: "Extra support may help",
    text: "Things may feel particularly demanding right now. Begin gently, and consider speaking with a qualified professional if distress persists.",
  };
}

export function recommendedAreas(areas: Record<WellbeingArea, number>) {
  return (Object.entries(areas) as [WellbeingArea, number][])
    .sort((a, b) => a[1] - b[1])
    .slice(0, 3)
    .map(([area, score]) => ({
      area,
      score,
      ...areaGuidance[area],
    }));
}

export type ProgrammeAttempt = {
  id: string;
  startedAt: string;
  completedAt: string;
  completedDays: number[];
  programmeId?: ProgrammeId;
  reflections?: Record<string, string>;
};

export function restartedProgramme(
  currentAttemptId: string,
  completedDays: number[],
  startedAt: string,
  history: ProgrammeAttempt[],
  now = new Date(),
  programmeId?: ProgrammeId,
  reflections?: Record<string, string>
) {
  const timestamp = now.toISOString();

  const archived: ProgrammeAttempt[] =
    completedDays.length > 0
      ? [
          {
            id: currentAttemptId,
            startedAt: startedAt || timestamp,
            completedAt: timestamp,
            completedDays: [...completedDays].sort((a, b) => a - b),
            ...(programmeId ? { programmeId } : {}),
            ...(reflections ? { reflections: { ...reflections } } : {}),
          },
          ...history,
        ]
      : history;

  return {
    programmeHistory: archived,
    completedDays: [] as number[],
    currentAttemptId: `attempt-${now.getTime()}`,
    programmeStartedAt: timestamp,
  };
}

export function isDayUnlocked(
  day: number,
  completedDays: number[],
  programmeLength = 365
) {
  if (
    !Number.isInteger(day) ||
    day < 1 ||
    day > programmeLength
  ) {
    return false;
  }

  return day === 1 || completedDays.includes(day - 1);
}

export function nextLesson(
  completedDays: number[],
  programmeLength = 30,
  availableLessons = getProgrammeLessons("30-day")
) {
  const available = availableLessons.filter(
    (lesson) => lesson.day >= 1 && lesson.day <= programmeLength
  );

  const lesson = available.find(
    (item) =>
      !completedDays.includes(item.day) &&
      isDayUnlocked(item.day, completedDays, programmeLength)
  );

  if (lesson) return lesson;

  const lastAvailable = available
    .filter((item) => completedDays.includes(item.day))
    .sort((a, b) => b.day - a.day)[0];

  if (lastAvailable && available.length === programmeLength) {
    return lastAvailable;
  }

  if (available.length === 0) {
    throw new Error("The programme has no lessons available.");
  }

  throw new Error(
    "The next lesson is not available yet. Please try again later."
  );
}

export function localDateKey(date: Date | string) {
  const value = typeof date === "string" ? new Date(date) : date;
  const year = value.getFullYear();
  const month = String(value.getMonth() + 1).padStart(2, "0");
  const day = String(value.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function activityStreak(
  activities: Activity[],
  now = new Date()
) {
  const activeDays = new Set(
    activities.map((activity) => localDateKey(activity.completedAt))
  );

  const cursor = new Date(now);

  if (!activeDays.has(localDateKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
  }

  let streak = 0;

  while (activeDays.has(localDateKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}

export function weeklyActivity(
  activities: Activity[],
  now = new Date()
) {
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(now);
    date.setHours(12, 0, 0, 0);
    date.setDate(now.getDate() - (6 - index));

    const key = localDateKey(date);

    const items = activities.filter(
      (activity) => localDateKey(activity.completedAt) === key
    );

    return {
      key,
      label: new Intl.DateTimeFormat("en", {
        weekday: "narrow",
      }).format(date),
      fullLabel: new Intl.DateTimeFormat("en", {
        weekday: "long",
        day: "numeric",
        month: "short",
      }).format(date),
      count: items.length,
      minutes: items.reduce(
        (sum, item) => sum + (item.minutes ?? 0),
        0
      ),
    };
  });
}

export function formatActivityDate(value: string) {
  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));
}

