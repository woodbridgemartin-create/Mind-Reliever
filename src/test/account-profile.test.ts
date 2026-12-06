import { describe, expect, it } from 'vitest';
import { defaultAccountPreferences, preferencesSchema, profileUpdateSchema } from '@/lib/account/profile';
describe('account profiles', () => {
  it('accepts the account display name and preferences together', () => {
    expect(profileUpdateSchema.parse({ displayName: ' Martin ', preferences: { gentleMotion: false } })).toEqual({ displayName: 'Martin', preferences: { gentleMotion: false } });
  });
  it('keeps reminder and motion defaults without enabling reminders', () => {
    expect(preferencesSchema.parse(defaultAccountPreferences)).toEqual({ notifications: false, reminderTime: '19:00', weeklySummary: false, gentleMotion: true });
  });
  it('rejects invalid reminder times', () => {
    expect(preferencesSchema.safeParse({ ...defaultAccountPreferences, reminderTime: '25:99' }).success).toBe(false);
  });
});
