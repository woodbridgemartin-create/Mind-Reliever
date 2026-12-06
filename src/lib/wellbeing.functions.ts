
import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';

const wellbeingDataSchema = z.record(z.string(), z.unknown());

export const readWellbeingData = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase
      .from('wellbeing_data')
      .select('data, updated_at')
      .eq('user_id', context.userId)
      .maybeSingle();

    if (error) {
      console.error('[Wellbeing] Cloud read failed:', {
        code: error.code,
        message: error.message,
        details: error.details,
        hint: error.hint,
      });

      throw new Error(
        'Your wellbeing data could not be loaded. Please retry.',
      );
    }

    return data
      ? {
          data: wellbeingDataSchema.parse(data.data),
          updatedAt: data.updated_at,
        }
      : null;
  });

export const saveWellbeingData = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth])
  .inputValidator(
    z.object({
      data: wellbeingDataSchema,
    }),
  )
  .handler(async ({ context, data }) => {
    const { data: saved, error } = await context.supabase
      .from('wellbeing_data')
      .upsert(
        {
          user_id: context.userId,
          data: data.data,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'user_id' },
      )
      .select('data, updated_at')
      .single();

    if (error) {
      console.error('[Wellbeing] Cloud save failed:', {
        code: error.code,
        message: error.message,
        details: error.details,
        hint: error.hint,
      });

      throw new Error(
        'Your wellbeing data could not be saved. Please retry.',
      );
    }

    return {
      data: wellbeingDataSchema.parse(saved.data),
      updatedAt: saved.updated_at,
    };
  });
