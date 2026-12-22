
import { z } from 'zod';

export const preferencesSchema = z.object({
  notifications: z.boolean(),
  reminderTime: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/),
  weeklySummary: z.boolean(),
  gentleMotion: z.boolean(),
  dailyWelcome: z.boolean().default(true),
  audioGuidance: z.boolean().default(true),
});

export const profileUpdateSchema = z.object({
  displayName: z.string().trim().min(1).max(60).optional(),
  preferences: preferencesSchema.partial().optional(),
});

export const defaultAccountPreferences = {
  notifications: false,
  reminderTime: '19:00',
  weeklySummary: false,
  gentleMotion: true,
  dailyWelcome: true,
  audioGuidance: true,
};

export type AccountPreferences = z.infer<typeof preferencesSchema>;

export type AccountProfile = {
  id: string;
  displayName: string;
  preferences: AccountPreferences;
};
