import { describe, expect, it } from "vitest";
import { assessmentQuestions } from "@/data/assessment";
import { getProgrammeLessons } from "@/data/programmes";
import {
  activityStreak,
  calculateAssessment,
  isDayUnlocked,
  isLegacyAssessment,
  localDateKey,
  nextLesson,
  restartedProgramme,
} from "@/lib/wellbeing";

function answersFor(value: number) {
  return Object.fromEntries(
    assessmentQuestions.map((question) => [
      question.id,
      question.positive ? 4 - value : value,
    ])
  );
}

describe("wellbeing assessment", () => {
  it("marks future scores as wellbeing-v2 and leaves legacy scores unchanged", () => {
    const legacy = { score: 73, areas: { Worry: 75 } };
    expect(isLegacyAssessment(legacy)).toBe(true);
    expect(legacy).toEqual({ score: 73, areas: { Worry: 75 } });

    const future = calculateAssessment(answersFor(2));
    expect(future.scoringVersion).toBe("wellbeing-v2");
    expect(isLegacyAssessment(future)).toBe(false);
  });

  it("scores the most comfortable responses as 100 in every area", () => {
    const result = calculateAssessment(answersFor(0));
    expect(result.score).toBe(100);
    expect(Object.values(result.areas).every((score) => score === 100)).toBe(true);
  });

  it("scores the most difficult responses as 0", () => {
    expect(calculateAssessment(answersFor(4)).score).toBe(0);
  });

  it("requires all 18 answers before producing a result", () => {
    const answers = answersFor(2);
    delete answers["sleep-1"];
    expect(() => calculateAssessment(answers)).toThrow(
      "Every question must be answered"
    );
  });
});

describe("programme access", () => {
  it("starts each programme at day one", () => {
    for (const programmeId of ["30-day", "90-day", "365-day"] as const) {
      const lessons = getProgrammeLessons(programmeId);
      expect(nextLesson([], lessons.length, lessons).day).toBe(1);
    }
  });

  it("returns the final day when each programme is completed", () => {
    for (const programmeId of ["30-day", "90-day", "365-day"] as const) {
      const lessons = getProgrammeLessons(programmeId);
      const completedDays = lessons.map((lesson) => lesson.day);

      expect(
        nextLesson(completedDays, lessons.length, lessons).day
      ).toBe(lessons.length);
    }
  });

  it("unlocks only day one before any lesson is complete", () => {
    expect(isDayUnlocked(1, [])).toBe(true);
    expect(isDayUnlocked(2, [])).toBe(false);
  });

  it("unlocks the next day only after the previous day is complete", () => {
    expect(isDayUnlocked(2, [1])).toBe(true);
    expect(isDayUnlocked(3, [1])).toBe(false);
    expect(isDayUnlocked(3, [1, 2])).toBe(true);
  });
});

describe("programme restart", () => {
  it("archives the completed attempt and preserves its history", () => {
    const now = new Date("2026-12-04T07:00:00.000Z");
    const previous = [
      {
        id: "attempt-0",
        startedAt: "2026-11-01T08:00:00.000Z",
        completedAt: "2026-11-15T08:00:00.000Z",
        completedDays: Array.from({ length: 15 }, (_, i) => i + 1),
      },
    ];

    const result = restartedProgramme(
      "attempt-1",
      Array.from({ length: 15 }, (_, i) => i + 1),
      "2026-12-01T08:00:00.000Z",
      previous,
      now
    );

    expect(result.completedDays).toEqual([]);
    expect(result.programmeHistory).toHaveLength(2);
    expect(result.programmeHistory[1]).toEqual(previous[0]);
    expect(result.programmeHistory[0]?.completedDays).toHaveLength(15);
    expect(result.currentAttemptId).not.toBe("attempt-1");
  });
});

describe("activity streak", () => {
  it("counts consecutive days and allows today to be pending", () => {
    const now = new Date(2026, 11, 3, 12);
    const activities = [
      new Date(2026, 11, 2, 9),
      new Date(2026, 11, 1, 18),
    ].map((date, index) => ({
      id: String(index),
      kind: "exercise" as const,
      title: "Practice",
      completedAt: date.toISOString(),
    }));

    expect(activityStreak(activities, now)).toBe(2);
    expect(localDateKey(now)).toBe("2026-12-03");
  });
});
