"use client";

import { useState } from "react";

import { useAppForm } from "@/shared/forms";
import { useCreateAppMutation, useUpdateAppMutation } from "@/features/app/api/app.queries";
import { createAppSchema, type CreateAppFormValues } from "@/features/app/app.schema";
import type { AppDetailDto } from "@/services/app";
import { useErrorText } from "@/shared/i18n";

export type AppIdentityFormMode = "insert" | "update";

export interface UseAppIdentityFormArgs {
  mode: AppIdentityFormMode;
  /** Required (and used to seed defaults) when `mode` is `"update"`. */
  app?: AppDetailDto;
  onSuccess: (appId: string) => void;
}

/**
 * Backs both App creation and App Detail's `action=update` mode — the only piece that
 * changes shape between the two is which mutation/payload `onSubmit` sends, and whether
 * `code` is rendered editable. `isActive` stays a plain `useState` outside the RHF/zod-bound
 * form (it's a Select, not a text input) per the project's established non-text-field
 * convention (see `PackageIdentityForm`'s `status` field) — merged into the mutation
 * payload at submit time. New Apps are always created active (matches the backend's
 * `App.Create` default), so the toggle only renders in update mode.
 */
export function useAppIdentityForm({ mode, app, onSuccess }: UseAppIdentityFormArgs) {
  const errorText = useErrorText();
  const createMutation = useCreateAppMutation();
  const updateMutation = useUpdateAppMutation(app?.id ?? "");
  const [isActive, setIsActive] = useState(app?.isActive ?? true);

  const form = useAppForm(createAppSchema, {
    defaultValues: {
      code: mode === "update" ? (app?.code ?? "") : "",
      name: mode === "update" ? (app?.name ?? "") : "",
    },
  });

  const onSubmit = async (values: CreateAppFormValues) => {
    try {
      if (mode === "insert") {
        const id = await createMutation.mutateAsync({ code: values.code, name: values.name });
        onSuccess(id);
      } else if (app) {
        await updateMutation.mutateAsync({
          name: values.name,
          description: app.description,
          isActive,
        });
        onSuccess(app.id);
      }
    } catch {
      // surfaced via errorMessage below
    }
  };

  const mutation = mode === "insert" ? createMutation : updateMutation;

  return {
    form,
    onSubmit,
    isActive,
    setIsActive,
    isSubmitting: mutation.isPending,
    errorMessage: errorText(mutation.error),
  };
}
