"use client";

import { HttpError, translateError } from "@novacore/frontend-foundation";

import { useAppForm } from "@/shared/forms";
import { useLocale } from "@/shared/i18n";
import { useChangePasswordMutation } from "@/features/profile/api/profile.queries";
import {
  changePasswordSchema,
  type ChangePasswordFormValues,
} from "@/features/profile/profile.schema";

const EMPTY_VALUES: ChangePasswordFormValues = {
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

/** 401 on this call is the backend's "Current password is incorrect" — the session itself is valid, we just loaded this page. */
export function isWrongCurrentPassword(error: unknown): boolean {
  return error instanceof HttpError && error.status === 401;
}

export function useChangePasswordForm() {
  const { locale } = useLocale();
  const form = useAppForm(changePasswordSchema, { defaultValues: EMPTY_VALUES });
  const mutation = useChangePasswordMutation();

  const onSubmit = async (values: ChangePasswordFormValues) => {
    try {
      await mutation.mutateAsync(values);
    } catch (error) {
      // Surfaced via the field/banner errors below. A rejected current password is cleared so it isn't resubmitted blindly.
      if (isWrongCurrentPassword(error)) form.resetField("currentPassword");
    }
  };

  const error = mutation.error;
  const wrongCurrentPassword = isWrongCurrentPassword(error);

  const errorMessage =
    error && !wrongCurrentPassword
      ? translateError(
          error instanceof HttpError
            ? { messageCode: error.code, message: error.message }
            : { message: String(error) },
          { locale },
        )
      : null;

  return {
    form,
    onSubmit,
    isSubmitting: mutation.isPending,
    isWrongCurrentPassword: wrongCurrentPassword,
    errorMessage,
    reset: () => {
      form.reset(EMPTY_VALUES);
      mutation.reset();
    },
  };
}
