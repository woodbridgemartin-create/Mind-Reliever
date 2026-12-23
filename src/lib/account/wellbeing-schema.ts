
import { z } from 'zod';

const programmeIds = ['30-day', '90-day', '365-day'] as const;

const programmeProgressSchema = z.object({
  attemptId: z.string(),
  startedAt: z.string(),
  completedDays: z.array(z.number().int().min(1).max(365)),
  reflections: z.record(z.string(), z.string()),
});

const programmeHistorySchema = z.object({
  id: z.string(),
  startedAt: z.string(),
  completedAt: z.string(),
  completedDays: z.array(z.number().int().min(1).max(365)),
  reflections: z.record(z.string(), z.string()).optional(),
  programmeId: z.enum(programmeIds).optional(),
});

export const wellbeingDataSchema = z.object({
  // Legacy progress is retained for existing accounts.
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

  // Legacy reflections are retained during migration.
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

  programmeHistory: z.array(programmeHistorySchema),

  currentAttemptId: z.string(),
  programmeStartedAt: z.string(),

  // New independent progress for each programme.
  // Optional so existing cloud records remain valid.
  programmeProgress: z
    .object({
      '30-day': programmeProgressSchema.optional(),
      '90-day': programmeProgressSchema.optional(),
      '365-day': programmeProgressSchema.optional(),
    })
    .optional(),
});

export type CloudData = z.infer<typeof wellbeingDataSchema>;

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

  const mergedProgrammeProgress = Object.fromEntries(
    programmeIds.map((programmeId) => {
      const accountProgress =
        account.programmeProgress?.[programmeId];
      const deviceProgress =
        device.programmeProgress?.[programmeId];

      if (!accountProgress) {
        return [programmeId, deviceProgress];
      }

      if (!deviceProgress) {
        return [programmeId, accountProgress];
      }

      return [
        programmeId,
        {
          // Prefer the account attempt identity where both exist.
          ...deviceProgress,
          ...accountProgress,
          completedDays: [
            ...new Set([
              ...deviceProgress.completedDays,
              ...accountProgress.completedDays,
            ]),
          ],
          reflections: {
            ...deviceProgress.reflections,
            ...accountProgress.reflections,
          },
        },
      ];
    }),
  ) as CloudData['programmeProgress'];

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

    programmeProgress: mergedProgrammeProgress,
  };
}
