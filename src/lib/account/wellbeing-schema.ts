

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

// Reconcile account and device data without mixing separate attempts.
export function mergeImportedData(
  account: CloudData,
  device: CloudData,
): CloudData {
  const unique = <T extends { id: string }>(own: T[], other: T[]) => [
    ...own,
    ...other.filter((item) => !own.some((saved) => saved.id === item.id)),
  ];

  const activeProgrammeId =
    account.activeProgrammeId ??
    device.activeProgrammeId ??
    '30-day';

  const legacyProgress = (data: CloudData) => ({
    attemptId: data.currentAttemptId,
    startedAt: data.programmeStartedAt,
    completedDays: data.completedDays,
    reflections: data.reflections,
  });

  const accountProgress = {
    ...account.programmeProgress,
  };

  const deviceProgress = {
    ...device.programmeProgress,
  };

  // Recover legacy progress only when no independent programme data exists.
  if (Object.keys(accountProgress).length === 0) {
    accountProgress[account.activeProgrammeId ?? '30-day'] =
      legacyProgress(account);
  }

  if (Object.keys(deviceProgress).length === 0) {
    deviceProgress[device.activeProgrammeId ?? '30-day'] =
      legacyProgress(device);
  }

  const programmeProgress: NonNullable<CloudData['programmeProgress']> = {};
  const archivedAttempts: CloudData['programmeHistory'] = [];

  for (const programmeId of programmeIds) {
    const accountAttempt = accountProgress[programmeId];
    const deviceAttempt = deviceProgress[programmeId];

    if (accountAttempt && deviceAttempt) {
      if (accountAttempt.attemptId === deviceAttempt.attemptId) {
        // Same attempt: safely merge completed days and reflections.
        programmeProgress[programmeId] = {
          ...accountAttempt,
          completedDays: [
            ...new Set([
              ...accountAttempt.completedDays,
              ...deviceAttempt.completedDays,
            ]),
          ].sort((a, b) => a - b),
          reflections: {
            ...deviceAttempt.reflections,
            ...accountAttempt.reflections,
          },
        };
      } else {
        // Different attempts: never combine their progress.
        programmeProgress[programmeId] = accountAttempt;

        const hasDeviceProgress =
          deviceAttempt.completedDays.length > 0 ||
          Object.keys(deviceAttempt.reflections).length > 0;

        if (hasDeviceProgress) {
          const lastActivity = device.activities.find((activity) =>
            activity.id.includes(deviceAttempt.attemptId),
          );

          archivedAttempts.push({
            id: deviceAttempt.attemptId,
            programmeId,
            startedAt: deviceAttempt.startedAt,
            completedAt:
              lastActivity?.completedAt ??
              deviceAttempt.startedAt ??
              new Date().toISOString(),
            completedDays: [...deviceAttempt.completedDays],
            reflections: { ...deviceAttempt.reflections },
          });
        }
      }
    } else if (accountAttempt) {
      programmeProgress[programmeId] = accountAttempt;
    } else if (deviceAttempt) {
      programmeProgress[programmeId] = deviceAttempt;
    }
  }

  const activeProgress = programmeProgress[activeProgrammeId];

  return {
    ...account,

    completedDays:
      activeProgress?.completedDays ?? account.completedDays,

    reflections:
      activeProgress?.reflections ?? account.reflections,

    currentAttemptId:
      activeProgress?.attemptId ?? account.currentAttemptId,

    programmeStartedAt:
      activeProgress?.startedAt ?? account.programmeStartedAt,

    completedExercises: [
      ...new Set([
        ...account.completedExercises,
        ...device.completedExercises,
      ]),
    ],

    checkIns: unique(account.checkIns, device.checkIns),
    assessments: unique(account.assessments, device.assessments),
    activities: unique(account.activities, device.activities),

    programmeHistory: unique(
      account.programmeHistory,
      [...device.programmeHistory, ...archivedAttempts],
    ),

    programmeProgress,

    activeProgrammeId,
  };
}
