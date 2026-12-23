
import { z } from 'zod';

// Available programme journeys.
export const programmeIds = ['30-day', '90-day', '365-day'] as const;

export type ProgrammeId = (typeof programmeIds)[number];

// Progress is stored separately for each programme.
export const programmeProgressSchema = z.object({
  attemptId: z.string(),
  startedAt: z.string(),
  completedDays: z.array(z.number().int().min(1).max(365)),
  reflections: z.record(z.string(), z.string()),
});

// Historical programme attempts are retained.
export const programmeHistorySchema = z.object({
  id: z.string(),
  programmeId: z.enum(programmeIds).optional(),
  startedAt: z.string(),
  completedAt: z.string(),
  completedDays: z.array(z.number().int().min(1).max(365)),
  reflections: z.record(z.string(), z.string()).optional(),
});

// Main account data.
// Legacy fields remain so existing users' data can be migrated safely.
export const wellbeingDataSchema = z.object({
  // Legacy programme progress, retained for compatibility.
  completedDays: z.array(z.number().int().min(1).max(365)),

  completedExercises: z.array(z.string()),

  checkIns: z.array(
    z.object({
      id: z.string(),
      createdAt: z.string(),
      mood: z.enum(['low', 'tender', 'steady', 'good', 'bright']),
      stress: z.number().min(0).max(10),
      reflection: z.string(),
    }),
  ),

  assessments: z.array(
    z.object({
      id: z.string(),
      completedAt: z.string(),
      answers: z.record(z.string(), z.number()),
      score: z.number(),
      areas: z.record(z.string(), z.number()),
      scoringVersion: z.literal('wellbeing-v2').optional(),
    }),
  ),

  // Legacy reflections, retained for existing users.
  reflections: z.record(z.string(), z.string()),

  activities: z.array(
    z.object({
      id: z.string(),
      kind: z.enum([
        'lesson',
        'exercise',
        'breathing',
        'check-in',
        'assessment',
        'relaxation',
      ]),
      title: z.string(),
      completedAt: z.string(),
      minutes: z.number().optional(),
    }),
  ),

  preferences: z.never().optional(),

  // Existing programme history is retained.
  programmeHistory: z.array(programmeHistorySchema),

  currentAttemptId: z.string(),
  programmeStartedAt: z.string(),

  // New independent progress for each programme.
  programmeProgress: z
    .record(z.enum(programmeIds), programmeProgressSchema)
    .optional(),

  // The programme currently selected by the user.
  activeProgrammeId: z.enum(programmeIds).optional(),
});

export type CloudData = z.infer<typeof wellbeingDataSchema>;

// Merge account and device data without discarding existing records.
export function mergeImportedData(
  account: CloudData,
  device: CloudData,
): CloudData {
  const unique = <T extends { id: string }>(own: T[], other: T[]) => [
    ...own,
    ...other.filter((item) => !own.some((saved) => saved.id === item.id)),
  ];

  const emptyProgramme =
    account.completedDays.length === 0 &&
    account.programmeHistory.length === 0 &&
    Object.keys(account.reflections).length === 0;

  const archivedDevice =
    device.completedDays.length > 0 &&
    !emptyProgramme &&
    device.currentAttemptId !== account.currentAttemptId
      ? [
          {
            id: device.currentAttemptId,
            startedAt: device.programmeStartedAt,
            completedAt:
              device.activities[0]?.completedAt ??
              device.programmeStartedAt,
            completedDays: device.completedDays,
            reflections: device.reflections,
          },
        ]
      : [];

  // Merge progress independently for each programme.
  const programmeProgress = { ...device.programmeProgress };

  for (const programmeId of programmeIds) {
    const accountProgress = account.programmeProgress?.[programmeId];
    const deviceProgress = device.programmeProgress?.[programmeId];

    if (accountProgress && deviceProgress) {
      programmeProgress[programmeId] = {
        attemptId: accountProgress.attemptId,
        startedAt: accountProgress.startedAt,
        completedDays: [
          ...new Set([
            ...accountProgress.completedDays,
            ...deviceProgress.completedDays,
          ]),
        ].sort((a, b) => a - b),
        reflections: {
          ...deviceProgress.reflections,
          ...accountProgress.reflections,
        },
      };
    } else if (accountProgress) {
      programmeProgress[programmeId] = accountProgress;
    } else if (deviceProgress) {
      programmeProgress[programmeId] = deviceProgress;
    }
  }

  // Migrate legacy progress into the 30-day programme when appropriate.
  if (!programmeProgress['30-day']) {
    programmeProgress['30-day'] = {
      attemptId: emptyProgramme
        ? device.currentAttemptId
        : account.currentAttemptId,
      startedAt: emptyProgramme
        ? device.programmeStartedAt
        : account.programmeStartedAt,
      completedDays: emptyProgramme
        ? device.completedDays
        : account.completedDays,
      reflections: emptyProgramme
        ? device.reflections
        : account.reflections,
    };
  }

  return {
    ...account,

    completedDays: emptyProgramme
      ? device.completedDays
      : account.completedDays,

    currentAttemptId: emptyProgramme
      ? device.currentAttemptId
      : account.currentAttemptId,

    programmeStartedAt: emptyProgramme
      ? device.programmeStartedAt
      : account.programmeStartedAt,

    reflections: emptyProgramme
      ? device.reflections
      : { ...device.reflections, ...account.reflections },

    completedExercises: [
      ...new Set([
        ...account.completedExercises,
        ...device.completedExercises,
      ]),
    ],

    checkIns: unique(account.checkIns, device.checkIns),

    assessments: unique(account.assessments, device.assessments),

    activities: unique(account.activities, device.activities),

    programmeHistory: unique(account.programmeHistory, [
      ...device.programmeHistory,
      ...archivedDevice,
    ]),

    programmeProgress,

    activeProgrammeId:
      account.activeProgrammeId ??
      device.activeProgrammeId ??
      '30-day',
  };
}
