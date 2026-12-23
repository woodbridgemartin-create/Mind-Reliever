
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

  // Users only need records for programmes they have started.
  programmeProgress: z
    .partialRecord(z.enum(programmeIds), programmeProgressSchema)
    .optional(),

  activeProgrammeId: z.enum(programmeIds).optional(),
});

export type CloudData = z.infer<typeof wellbeingDataSchema>;

type ProgressEntry = z.infer<typeof programmeProgressSchema>;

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

  const legacyProgress = (data: CloudData): ProgressEntry => ({
    attemptId: data.currentAttemptId,
    startedAt: data.programmeStartedAt,
    completedDays: data.completedDays,
    reflections: data.reflections,
  });

  const accountProgress: Partial<Record<ProgrammeId, ProgressEntry>> = {
    ...account.programmeProgress,
  };

  const deviceProgress: Partial<Record<ProgrammeId, ProgressEntry>> = {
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

  const programmeProgress: Partial<
    Record<ProgrammeId, ProgressEntry>
  > = {};

  const archivedAttempts: CloudData['programmeHistory'] = [];

  for (const programmeId of programmeIds) {
    const accountAttempt = accountProgress[programmeId];
    const deviceAttempt = deviceProgress[programmeId];

    if (!accountAttempt && !deviceAttempt) continue;

    if (!accountAttempt) {
      programmeProgress[programmeId] = deviceAttempt!;
      continue;
    }

    if (!deviceAttempt) {
      programmeProgress[programmeId] = accountAttempt;
      continue;
    }

    if (accountAttempt.attemptId === deviceAttempt.attemptId) {
      // Same attempt: merge completed days and preserve saved reflections.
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

      continue;
    }

    // A history entry indicates that its attempt was ended by a restart.
    const accountArchivedDevice = account.programmeHistory.some(
      (entry) =>
        entry.id === deviceAttempt.attemptId &&
        (!entry.programmeId || entry.programmeId === programmeId),
    );

    const deviceArchivedAccount = device.programmeHistory.some(
      (entry) =>
        entry.id === accountAttempt.attemptId &&
        (!entry.programmeId || entry.programmeId === programmeId),
    );

    // If the device archived the cloud attempt, the device has restarted.
    // Otherwise retain the account attempt.
    const deviceIsNewer =
      deviceArchivedAccount && !accountArchivedDevice;

    const selectedAttempt = deviceIsNewer
      ? deviceAttempt
      : accountAttempt;

    const rejectedAttempt = deviceIsNewer
      ? accountAttempt
      : deviceAttempt;

    programmeProgress[programmeId] = selectedAttempt;

    // Preserve the rejected attempt if it contains progress and is not
    // already present in either history.
    const hasRejectedProgress =
      rejectedAttempt.completedDays.length > 0 ||
      Object.keys(rejectedAttempt.reflections).length > 0;

    const alreadyArchived = [
      ...account.programmeHistory,
      ...device.programmeHistory,
    ].some(
      (entry) =>
        entry.id === rejectedAttempt.attemptId &&
        (!entry.programmeId || entry.programmeId === programmeId),
    );

    if (hasRejectedProgress && !alreadyArchived) {
      const sourceData = deviceIsNewer ? account : device;

      const lastActivity = sourceData.activities.find((activity) =>
        activity.id.includes(rejectedAttempt.attemptId),
      );

      archivedAttempts.push({
        id: rejectedAttempt.attemptId,
        programmeId,
        startedAt: rejectedAttempt.startedAt,
        completedAt:
          lastActivity?.completedAt ??
          rejectedAttempt.startedAt ??
          new Date().toISOString(),
        completedDays: [...rejectedAttempt.completedDays],
        reflections: { ...rejectedAttempt.reflections },
      });
    }
  }

  const activeProgress = programmeProgress[activeProgrammeId];

  const programmeHistory = unique(
    account.programmeHistory,
    [
      ...device.programmeHistory,
      ...archivedAttempts,
    ],
  );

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

    programmeHistory,

    programmeProgress,

    activeProgrammeId,
  };
}

