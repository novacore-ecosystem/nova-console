import { z } from "zod";

/** Mirrors Auth's `ResetPasswordValidator` (min 8, must differ from the current password). Messages are translation keys — resolved at render time so they follow the active locale. */
export const PASSWORD_MIN_LENGTH = 8;

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "profile.password.errors.currentRequired"),
    newPassword: z.string().min(PASSWORD_MIN_LENGTH, "profile.password.errors.newTooShort"),
    confirmPassword: z.string().min(1, "profile.password.errors.confirmRequired"),
  })
  .refine((values) => values.newPassword !== values.currentPassword, {
    path: ["newPassword"],
    message: "profile.password.errors.sameAsCurrent",
  })
  .refine((values) => values.newPassword === values.confirmPassword, {
    path: ["confirmPassword"],
    message: "profile.password.errors.mismatch",
  });

export type ChangePasswordFormValues = z.infer<typeof changePasswordSchema>;
