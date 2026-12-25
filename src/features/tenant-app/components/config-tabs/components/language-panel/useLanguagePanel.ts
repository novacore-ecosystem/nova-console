"use client";

import { useEffect, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";

import { getConfigOwner, patchLanguage, resetLanguage, type ConfigOwner } from "@/services/tenant-app";
import { useErrorText } from "@/shared/i18n";

/** Language group: read fresh on mount, saved on its own, reset removes the override */
export function useLanguagePanel(owner: ConfigOwner, tenantAppId: string, onDirtyChange: (dirty: boolean) => void) {
  const errorText = useErrorText();
  const query = useQuery({
    queryKey: ["config-owner", owner, tenantAppId, "language"],
    queryFn: () => getConfigOwner(owner, tenantAppId),
    gcTime: 0,
    staleTime: 0,
  });

  const stored = query.data
    ? ((JSON.parse(query.data.settingsJson || "{}") as { language?: { defaultLanguage?: string } }).language
        ?.defaultLanguage ?? "")
    : null;
  const [value, setValue] = useState("");

  useEffect(() => {
    if (stored !== null) setValue(stored);
  }, [stored]);

  const isDirty = stored !== null && value !== stored;

  useEffect(() => {
    onDirtyChange(isDirty);
  }, [isDirty, onDirtyChange]);

  // a closed panel holds no edits, so leaving it never asks to discard
  useEffect(() => () => onDirtyChange(false), [onDirtyChange]);

  const save = useMutation({
    mutationFn: () => patchLanguage(owner, tenantAppId, { defaultLanguage: value }),
    onSuccess: () => query.refetch(),
  });
  const reset = useMutation({
    mutationFn: () => resetLanguage(owner, tenantAppId),
    onSuccess: () => query.refetch(),
  });

  return {
    value,
    setValue,
    isOverridden: !!stored,
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: query.refetch,
    isDirty,
    canSave: isDirty && value !== "",
    save: () => save.mutate(),
    reset: () => reset.mutate(),
    isSaving: save.isPending || reset.isPending,
    isSaved: save.isSuccess,
    error: errorText(save.error ?? reset.error),
  };
}
