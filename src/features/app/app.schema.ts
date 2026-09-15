import { z } from "zod";

/** Mirrors Auth.Domain's `AppCode` value object exactly — lowercase snake_case, e.g. "storefront_web". */
const codePattern = /^[a-z][a-z0-9]*(_[a-z0-9]+)*$/;

export const createAppSchema = z.object({
  code: z
    .string()
    .min(1, "Code is required")
    .max(100, "Code must be 100 characters or fewer")
    .regex(codePattern, 'Use lowercase snake_case — start with a letter, e.g. "storefront_web"'),
  name: z.string().min(1, "Name is required").max(200, "Name must be 200 characters or fewer"),
});

export type CreateAppFormValues = z.infer<typeof createAppSchema>;

export const appTranslationSchema = z.object({
  displayName: z.string().min(1, "Display name is required").max(200, "Display name must be 200 characters or fewer"),
  description: z.string().max(1000, "Description must be 1000 characters or fewer").optional().or(z.literal("")),
});

export type AppTranslationFormValues = z.infer<typeof appTranslationSchema>;
