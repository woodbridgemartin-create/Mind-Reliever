
import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { wellbeingDataSchema } from './wellbeing-schema';

export const readWellbeingData = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase
      .from('wellbeing_data')
      .select('data, updated_at')
      .eq('user_id', context.userId)
      .maybeSingle();

    if (error) {
      console.error('[Wellbeing] Cloud read failed:', error);
      throw new Error('Your wellbeing data could not be loaded. Please retry.');
    }

    return data
      ? {
          data: wellbeingDataSchema.parse(data.data),
          updatedAt: data.updated_at,
        }
      : null;
  });

export const saveWellbeingData = createServerFn({ method: 'POST' })
  .inputValidator(z.object({ data: wellbeingDataSchema, expectedUpdatedAt: z.string().nullable() }))
  .middleware([requireSupabaseAuth])
  .handler(async ({ context, data }) => {
    const updatedAt = new Date().toISOString();
    const query = data.expectedUpdatedAt === null
      ? context.supabase.from('wellbeing_data').insert({ user_id: context.userId, data: data.data, updated_at: updatedAt })
      : context.supabase.from('wellbeing_data').update({ data: data.data, updated_at: updatedAt }).eq('user_id', context.userId).eq('updated_at', data.expectedUpdatedAt);
    const { data: saved, error } = await query
      .select('data, updated_at')
      .maybeSingle();

    if (error || !saved) {
      console.error('[Wellbeing] Cloud save failed:', error);
      throw new Error(!saved || error?.code === '23505' ? 'Newer account data is available. Reload before making further changes; your unsaved copy is kept on this device.' : 'Your wellbeing data could not be saved. Please retry.');
    }

    return {
      data: wellbeingDataSchema.parse(saved.data),
      updatedAt: saved.updated_at,
    };
  });

