import { z } from 'zod';

// JSON-only transport: unknown values cannot cross the server-function boundary.
export const wellbeingDataSchema = z.object({
  completedDays: z.array(z.number().int().min(1).max(15)),
  completedExercises: z.array(z.string()),
  checkIns: z.array(z.object({ id: z.string(), createdAt: z.string(), mood: z.enum(['low', 'tender', 'steady', 'good', 'bright']), stress: z.number().min(0).max(10), reflection: z.string() })),
  assessments: z.array(z.object({ id: z.string(), completedAt: z.string(), answers: z.record(z.string(), z.number()), score: z.number(), areas: z.record(z.string(), z.number()), scoringVersion: z.literal('wellbeing-v2').optional() })),
  reflections: z.record(z.string(), z.string()),
  activities: z.array(z.object({ id: z.string(), kind: z.enum(['lesson', 'exercise', 'breathing', 'check-in', 'assessment', 'relaxation']), title: z.string(), completedAt: z.string(), minutes: z.number().optional() })),
  preferences: z.never().optional(),
  programmeHistory: z.array(z.object({ id: z.string(), startedAt: z.string(), completedAt: z.string(), completedDays: z.array(z.number()), reflections: z.record(z.string(), z.string()).optional() })),
  currentAttemptId: z.string(),
  programmeStartedAt: z.string(),
});

export type CloudData = z.infer<typeof wellbeingDataSchema>;

export function mergeImportedData(account: CloudData, device: CloudData): CloudData {
  const unique = <T extends { id: string }>(own: T[], other: T[]) => [...own, ...other.filter(item => !own.some(saved => saved.id === item.id))];
  const emptyProgramme = account.completedDays.length === 0 && account.programmeHistory.length === 0 && Object.keys(account.reflections).length === 0;
  const archivedDevice = device.completedDays.length > 0 && !emptyProgramme && device.currentAttemptId !== account.currentAttemptId
    ? [{ id: device.currentAttemptId, startedAt: device.programmeStartedAt, completedAt: device.activities[0]?.completedAt ?? device.programmeStartedAt, completedDays: device.completedDays, reflections: device.reflections }]
    : [];
  return { ...account,
    completedDays: emptyProgramme ? device.completedDays : account.completedDays,
    currentAttemptId: emptyProgramme ? device.currentAttemptId : account.currentAttemptId,
    programmeStartedAt: emptyProgramme ? device.programmeStartedAt : account.programmeStartedAt,
    reflections: emptyProgramme ? device.reflections : { ...device.reflections, ...account.reflections },
    completedExercises: [...new Set([...account.completedExercises, ...device.completedExercises])],
    checkIns: unique(account.checkIns, device.checkIns), assessments: unique(account.assessments, device.assessments),
    activities: unique(account.activities, device.activities),
    programmeHistory: unique(account.programmeHistory, [...device.programmeHistory, ...archivedDevice]),
  };
}