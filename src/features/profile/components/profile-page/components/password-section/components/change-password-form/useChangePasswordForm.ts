"use client";

import { HttpError } from "@novacore-ecosystem/frontend-foundation";

import { useAppForm } from "@/shared/forms";
import { useErrorText } from "@/shared/i18n/useErrorText";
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
  const errorText = useErrorText();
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

  const errorMessage = wrongCurrentPassword ? null : errorText(error);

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
