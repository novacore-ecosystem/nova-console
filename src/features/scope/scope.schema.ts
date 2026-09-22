import { z } from "zod";

import { msg } from "@/shared/forms/validation-message";

const codePattern = /^[a-z0-9][a-z0-9-]*[a-z0-9]$/;

export const createScopeSchema = z.object({
  code: z
    .string()
    .min(2, msg("validation.minLength", { min: 2 }))
    .max(64, msg("validation.maxLength", { max: 64 }))
    .regex(codePattern, msg("validation.slug")),
  name: z
    .string()
    .min(1, msg("validation.required"))
    .max(200, msg("validation.maxLength", { max: 200 })),
  description: z
    .string()
    .max(500, msg("validation.maxLength", { max: 500 }))
    .optional()
    .or(z.literal("")),
});

export const updateScopeSchema = z.object({
  name: z
    .string()
    .min(1, msg("validation.required"))
    .max(200, msg("validation.maxLength", { max: 200 })),
  description: z
    .string()
    .max(500, msg("validation.maxLength", { max: 500 }))
    .optional()
    .or(z.literal("")),
});

export type CreateScopeFormValues = z.infer<typeof createScopeSchema>;
export type UpdateScopeFormValues = z.infer<typeof updateScopeSchema>;
