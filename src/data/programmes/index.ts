
import type { ProgrammeId, ProgrammeLesson } from "./types";

import { programme30Day } from "./30-day";
import { programme90Day } from "./90-day";
import { programme365Day } from "./365-day";

export * from "./types";

export const programmeCollections = {
  "30-day": programme30Day,
  "90-day": programme90Day,
  "365-day": programme365Day,
};

export function getProgrammeLessons(programmeId: ProgrammeId) {
  return programmeCollections[programmeId].lessons;
}

export function getProgrammeLesson(
  programmeId: ProgrammeId,
  day: number,
): ProgrammeLesson | undefined {
  return programmeCollections[programmeId].lessons.find(
    (lesson) => lesson.day === day,
  );
}

export function getProgrammeDuration(programmeId: ProgrammeId) {
  return programmeCollections[programmeId].duration;
}
