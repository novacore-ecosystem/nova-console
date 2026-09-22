import { z } from "zod";

import { msg } from "@/shared/forms/validation-message";

export const loginSchema = z.object({
  email: z.string().min(1, msg("validation.required")).email(msg("validation.invalidEmail")),
  password: z.string().min(1, msg("validation.required")),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
