
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const lessonRequestSchema = z.union([
  z.number().int().min(1).max(365),
  z.object({
    programmeId: z.enum(["30-day", "90-day", "365-day"]),
    day: z.number().int().min(1).max(365),
  }),
]);

export const readLesson = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(lessonRequestSchema)
  .handler(async ({ context, data }) => {
    const { data: permitted, error } =
      await context.supabase.rpc("has_membership_access");

    if (error || !permitted) {
      throw new Error(
        "An active trial or membership is required for this programme.",
      );
    }

    const programmeId =
      typeof data === "number" ? "30-day" : data.programmeId;

    const day = typeof data === "number" ? data : data.day;

    const { getProgrammeLesson } = await import(
      "@/data/programmes"
    );

    const lesson = getProgrammeLesson(programmeId, day);

    if (!lesson) {
      throw new Error("This lesson is unavailable.");
    }

    return lesson;
  });
