import { z } from "zod";

import { msg } from "@/shared/forms/validation-message";

/** `groupId`/`tagIds`/`status` are kept outside this schema and managed as plain hook state — same pattern as `ScopeFormDialog`'s `parentScopeId` (see useScopeFormDialog.ts): non-text-input fields don't need zod validation, so they stay out of the RHF-bound form entirely. */
export const packageSchema = z.object({
  name: z.string().min(1, msg("validation.required")).max(200, msg("validation.maxLength", { max: 200 })),
  description: z.string().max(1000, msg("validation.maxLength", { max: 1000 })).optional().or(z.literal("")),
});

export const groupSchema = z.object({
  name: z.string().min(1, msg("validation.required")).max(200, msg("validation.maxLength", { max: 200 })),
  description: z
    .string()
    .max(500, msg("validation.maxLength", { max: 500 }))
    .optional()
    .or(z.literal("")),
});

export const tagSchema = z.object({
  name: z.string().min(1, msg("validation.required")).max(100, msg("validation.maxLength", { max: 100 })),
});

export type PackageFormValues = z.infer<typeof packageSchema>;
export type GroupFormValues = z.infer<typeof groupSchema>;
export type TagFormValues = z.infer<typeof tagSchema>;
