
import { createServerFn } from '@tanstack/react-start';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import {
  defaultAccountPreferences,
  preferencesSchema,
  profileUpdateSchema,
} from './profile';

export const readAccountProfile = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase
      .from('profiles')
      .select('id, display_name, preferences')
      .eq('id', context.userId)
      .single();

    if (error) {
      console.error('[Account] Profile read failed:', {
        code: error.code,
        message: error.message,
        details: error.details,
        hint: error.hint,
      });

      throw new Error(
        'Your account profile could not be loaded. Please retry.',
      );
    }

    return {
      id: data.id,
      displayName: data.display_name,
      preferences: preferencesSchema.parse(data.preferences),
    };
  });

export const saveAccountProfile = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth])
  .inputValidator(profileUpdateSchema)
  .handler(async ({ context, data }) => {
    const updates: {
      display_name?: string;
      preferences?: Record<string, boolean | string>;
    } = {};

    if (data.displayName !== undefined) {
      updates.display_name = data.displayName;
    }

    if (data.preferences) {
      const { data: existing, error } = await context.supabase
        .from('profiles')
        .select('preferences')
        .eq('id', context.userId)
        .single();

      if (error) {
        console.error('[Account] Preferences read failed:', {
          code: error.code,
          message: error.message,
          details: error.details,
          hint: error.hint,
        });

        throw new Error('Your preferences could not be loaded.');
      }

      updates.preferences = preferencesSchema.parse({
        ...defaultAccountPreferences,
        ...preferencesSchema.parse(existing.preferences),
        ...data.preferences,
      });
    }

    const { data: saved, error } = await context.supabase
      .from('profiles')
      .update(updates)
      .eq('id', context.userId)
      .select('id, display_name, preferences')
      .single();

    if (error) {
      console.error('[Account] Profile save failed:', {
        code: error.code,
        message: error.message,
        details: error.details,
        hint: error.hint,
      });

      throw new Error(
        'Your account changes could not be saved. Please retry.',
      );
    }

    return {
      id: saved.id,
      displayName: saved.display_name,
      preferences: preferencesSchema.parse(saved.preferences),
    };
  });
