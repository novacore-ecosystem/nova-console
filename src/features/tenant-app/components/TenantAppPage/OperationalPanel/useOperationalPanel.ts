"use client";

import { useEffect, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";

import { getTenantApp, patchRegistration, resetRegistration, type RegistrationSettings } from "@/services/tenant-app";
import { useErrorText } from "@/shared/i18n";

interface Form {
  requireApproval: boolean;
  displayNameRequired: boolean;
  phoneRequired: boolean;
}

const EMPTY: Form = { requireApproval: false, displayNameRequired: false, phoneRequired: false };

function read(settingsJson: string): { form: Form; isSet: boolean } {
  const registration = (JSON.parse(settingsJson || "{}") as { registration?: RegistrationSettings }).registration;
  return {
    isSet: !!registration,
    form: {
      requireApproval: registration?.requireApproval ?? false,
      displayNameRequired: registration?.fields?.displayName?.required ?? false,
      phoneRequired: registration?.fields?.phone?.required ?? false,
    },
  };
}

/** Registration group: read fresh on mount, saved on its own, reset removes the override */
export function useOperationalPanel(tenantAppId: string, onDirtyChange: (dirty: boolean) => void) {
  const errorText = useErrorText();
  const query = useQuery({
    queryKey: ["tenant-app", tenantAppId],
    queryFn: () => getTenantApp(tenantAppId),
    gcTime: 0,
    staleTime: 0,
  });

  const stored = query.data ? read(query.data.settingsJson) : null;
  const [form, setForm] = useState<Form>(EMPTY);

  useEffect(() => {
    if (stored) setForm(stored.form);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query.data]);

  const isDirty = !!stored && JSON.stringify(form) !== JSON.stringify(stored.form);

  useEffect(() => {
    onDirtyChange(isDirty);
  }, [isDirty, onDirtyChange]);

  const save = useMutation({
    mutationFn: () =>
      patchRegistration(tenantAppId, {
        requireApproval: form.requireApproval,
        fields: {
          displayName: { required: form.displayNameRequired },
          phone: { required: form.phoneRequired },
        },
      }),
    onSuccess: () => query.refetch(),
  });
  const reset = useMutation({
    mutationFn: () => resetRegistration(tenantAppId),
    onSuccess: () => query.refetch(),
  });

  return {
    form,
    setForm,
    isOverridden: stored?.isSet ?? false,
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: query.refetch,
    isDirty,
    save: () => save.mutate(),
    reset: () => reset.mutate(),
    isSaving: save.isPending || reset.isPending,
    error: errorText(save.error ?? reset.error),
  };
}
