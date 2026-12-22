"use client";

import { Button, FormActions, FormField, PasswordInput } from "@novacore-ecosystem/frontend-next-shadcn";

import { Form, useFormErrorText } from "@/shared/forms";
import { useAppTranslation } from "@/shared/i18n";
import { useChangePasswordForm } from "@/features/profile/components/ProfilePage/ChangePasswordForm/useChangePasswordForm";

export interface ChangePasswordFormProps {
  /** Called after the form is reset — returns the Password section to its normal (non-editing) state. */
  onCancel?: () => void;
}

export function ChangePasswordForm({ onCancel }: ChangePasswordFormProps = {}) {
  const { t } = useAppTranslation();
  const errorText = useFormErrorText();
  const { form, onSubmit, isSubmitting, isWrongCurrentPassword, errorMessage, reset } =
    useChangePasswordForm();
  const {
    register,
    formState: { errors },
  } = form;

  const handleCancel = () => {
    reset();
    onCancel?.();
  };

  return (
    <Form form={form} onSubmit={onSubmit} className="grid max-w-xl gap-4">
      <FormField
        label={t("profile.password.current", "Current password")}
        htmlFor="currentPassword"
        error={
          isWrongCurrentPassword
            ? t("profile.password.errors.currentIncorrect", "The current password is incorrect.")
            : errorText(errors.currentPassword?.message)
        }
      >
        <PasswordInput
          id="currentPassword"
          autoComplete="current-password"
          invalid={!!errors.currentPassword || isWrongCurrentPassword}
          {...register("currentPassword")}
        />
      </FormField>
      <FormField
        label={t("profile.password.new", "New password")}
        htmlFor="newPassword"
        description={t(
          "profile.password.hint",
          "At least 8 characters, different from your current password.",
        )}
        error={errorText(errors.newPassword?.message)}
      >
        <PasswordInput
          id="newPassword"
          autoComplete="new-password"
          invalid={!!errors.newPassword}
          {...register("newPassword")}
        />
      </FormField>
      <FormField
        label={t("profile.password.confirm", "Confirm new password")}
        htmlFor="confirmPassword"
        error={errorText(errors.confirmPassword?.message)}
      >
        <PasswordInput
          id="confirmPassword"
          autoComplete="new-password"
          invalid={!!errors.confirmPassword}
          {...register("confirmPassword")}
        />
      </FormField>
      <p className="text-sm text-muted-foreground">
        {t(
          "profile.password.signOutNotice",
          "You will be signed out on every device after changing your password.",
        )}
      </p>
      {errorMessage ? (
        <p role="alert" className="text-sm text-destructive">
          {errorMessage}
        </p>
      ) : null}
      <FormActions>
        <Button type="button" variant="outline" onClick={handleCancel} disabled={isSubmitting}>
          {t("common.actions.cancel", "Cancel")}
        </Button>
        <Button type="submit" loading={isSubmitting}>
          {t("profile.password.submit", "Change password")}
        </Button>
      </FormActions>
    </Form>
  );
}
