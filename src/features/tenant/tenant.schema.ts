import { z } from "zod";

import { msg } from "@/shared/forms/validation-message";

/** Mirrors Auth.Domain's `TenantCode` value object exactly — lowercase snake_case, e.g. "acme_corp". */
const codePattern = /^[a-z][a-z0-9]*(_[a-z0-9]+)*$/;

export const createTenantSchema = z.object({
  code: z
    .string()
    .min(2, msg("validation.minLength", { min: 2 }))
    .max(100, msg("validation.maxLength", { max: 100 }))
    .regex(codePattern, msg("validation.snakeCase", { example: "acme_corp" })),
  name: z
    .string()
    .min(1, msg("validation.required"))
    .max(200, msg("validation.maxLength", { max: 200 })),
  logoUrl: z.string().url(msg("validation.invalidUrl")).optional().or(z.literal("")),
  faviconUrl: z.string().url(msg("validation.invalidUrl")).optional().or(z.literal("")),
});

/**
 * Branding is a full replace on the backend (`UpdateTenant` overwrites Name/LogoUrl/
 * FaviconUrl wholesale, not a merge) — this form must always be seeded from the full
 * `TenantDetailDto`, never the lightweight list DTO, or an unedited field gets wiped.
 */
export const updateTenantSchema = z.object({
  name: z
    .string()
    .min(1, msg("validation.required"))
    .max(200, msg("validation.maxLength", { max: 200 })),
  logoUrl: z.string().url(msg("validation.invalidUrl")).optional().or(z.literal("")),
  faviconUrl: z.string().url(msg("validation.invalidUrl")).optional().or(z.literal("")),
});

export type CreateTenantFormValues = z.infer<typeof createTenantSchema>;
export type UpdateTenantFormValues = z.infer<typeof updateTenantSchema>;
