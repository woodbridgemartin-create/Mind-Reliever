import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';

export const readLesson = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator(z.number().int().min(1).max(15)).handler(async ({ context, data: day }) => {
  const { data: permitted, error } = await context.supabase.rpc('has_membership_access');
  if (error || !permitted) throw new Error('An active trial or membership is required for this programme.');
  const { getLesson } = await import('./content.server');
  const lesson = getLesson(day);
  if (!lesson) throw new Error('This lesson is unavailable.');
  return lesson;
});