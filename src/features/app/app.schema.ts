import { z } from "zod";

import { msg } from "@/shared/forms/validation-message";

/** Mirrors Auth.Domain's `AppCode` value object exactly — lowercase snake_case, e.g. "storefront_web". */
const codePattern = /^[a-z][a-z0-9]*(_[a-z0-9]+)*$/;

export const createAppSchema = z.object({
  code: z
    .string()
    .min(1, msg("validation.required"))
    .max(100, msg("validation.maxLength", { max: 100 }))
    .regex(codePattern, msg("validation.snakeCase", { example: "storefront_web" })),
  name: z.string().min(1, msg("validation.required")).max(200, msg("validation.maxLength", { max: 200 })),
});

export type CreateAppFormValues = z.infer<typeof createAppSchema>;

export const appTranslationSchema = z.object({
  displayName: z.string().min(1, msg("validation.required")).max(200, msg("validation.maxLength", { max: 200 })),
  description: z.string().max(1000, msg("validation.maxLength", { max: 1000 })).optional().or(z.literal("")),
});

export type AppTranslationFormValues = z.infer<typeof appTranslationSchema>;
