"use client";

import { Button, FormActions, FormField, Input, Select } from "@novacore-ecosystem/frontend-next-shadcn";

import { Form, useFormErrorText } from "@/shared/forms";
import { useAppTranslation } from "@/shared/i18n";
import {
  useAppIdentityForm,
  type AppIdentityFormMode,
} from "@/features/app/components/AppPage/AppIdentityForm/useAppIdentityForm";
import type { AppDetailDto } from "@/services/app";

export interface AppIdentityFormProps {
  mode: AppIdentityFormMode;
  app?: AppDetailDto;
  onSuccess: (appId: string) => void;
  onCancel?: () => void;
}

/** The one component whose fields/API call change with `AppPage`'s action — see useAppIdentityForm. */
export function AppIdentityForm({ mode, app, onSuccess, onCancel }: AppIdentityFormProps) {
  const { t } = useAppTranslation();
  const fieldError = useFormErrorText();
  const { form, onSubmit, isActive, setIsActive, isSubmitting, errorMessage } = useAppIdentityForm({
    mode,
    app,
    onSuccess,
  });
  const {
    register,
    formState: { errors },
  } = form;

  return (
    <Form form={form} onSubmit={onSubmit} className="grid max-w-xl gap-4">
      <FormField
        label={t("app.form.code", "Code")}
        htmlFor="code"
        error={mode === "insert" ? fieldError(errors.code?.message) : undefined}
        description={
          mode === "insert"
            ? t("app.form.codeHint", 'Lowercase snake_case, e.g. "storefront_web". Cannot be changed after creation.')
            : undefined
        }
      >
        {mode === "insert" ? (
          <Input id="code" invalid={!!errors.code} {...register("code")} />
        ) : (
          <Input id="code" value={app?.code} disabled readOnly />
        )}
      </FormField>
      <FormField label={t("app.form.name", "Name")} htmlFor="name" error={fieldError(errors.name?.message)}>
        <Input id="name" invalid={!!errors.name} {...register("name")} />
      </FormField>
      {mode === "update" ? (
        <FormField label={t("app.table.status", "Status")} htmlFor="isActive">
          <Select
            value={isActive ? "active" : "inactive"}
            onValueChange={(value) => setIsActive(value === "active")}
            options={[
              { value: "active", label: t("app.status.active", "Active") },
              { value: "inactive", label: t("app.status.inactive", "Inactive") },
            ]}
          />
        </FormField>
      ) : null}
      {errorMessage ? (
        <p role="alert" className="text-sm text-destructive">
          {errorMessage}
        </p>
      ) : null}
      <FormActions>
        {onCancel ? (
          <Button type="button" variant="outline" onClick={onCancel}>
            {t("common.actions.cancel", "Cancel")}
          </Button>
        ) : null}
        <Button type="submit" loading={isSubmitting}>
          {mode === "insert" ? t("app.create.submit", "Create application") : t("app.edit.submit", "Save changes")}
        </Button>
      </FormActions>
    </Form>
  );
}
