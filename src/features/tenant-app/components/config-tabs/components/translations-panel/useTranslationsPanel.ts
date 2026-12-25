"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";

import { removeResource, type ConfigOwner } from "@/services/tenant-app";
import { useErrorText } from "@/shared/i18n";
import { LANGUAGE_OPTIONS } from "../../shared/tenant-app.constants";

/** Languages of an app: pick one to add, edit one at a time, delete one after a confirmation */
export function useTranslationsPanel(
  owner: ConfigOwner,
  tenantAppId: string,
  languages: string[],
  guard: (action: () => void) => void,
  onChanged: () => void,
) {
  const errorText = useErrorText();
  const [extra, setExtra] = useState<string[]>([]);
  const [editing, setEditing] = useState<string | null>(languages[0] ?? null);
  const [pick, setPick] = useState("");
  const [toDelete, setToDelete] = useState<string | null>(null);

  const all = [...new Set([...languages, ...extra])];
  const options = LANGUAGE_OPTIONS.filter((o) => !all.includes(o.value));
  const labelOf = (code: string) =>
    LANGUAGE_OPTIONS.find((o) => o.value === code)?.label ?? code;

  const remove = useMutation({
    mutationFn: (language: string) => removeResource(owner, tenantAppId, language),
    onSuccess: (_, language) => {
      setExtra((current) => current.filter((code) => code !== language));
      if (editing === language) setEditing(null);
      setToDelete(null);
      onChanged();
    },
  });

  function onAdd() {
    if (!pick) return;

    guard(() => {
      setExtra((current) => [...current, pick]);
      setEditing(pick);
      setPick("");
    });
  }

  function onConfirmDelete() {
    if (!toDelete) return;

    const isStored = languages.includes(toDelete);
    if (isStored) {
      remove.mutate(toDelete);
      return;
    }

    setExtra((current) => current.filter((code) => code !== toDelete));
    if (editing === toDelete) setEditing(null);
    setToDelete(null);
  }

  return {
    languages: all.map((code) => ({
      code,
      label: labelOf(code),
      isStored: languages.includes(code),
    })),
    options,
    pick,
    onPick: setPick,
    onAdd,
    editing,
    onEdit: (code: string) => guard(() => setEditing(code)),
    toDelete,
    onAskDelete: (code: string) => guard(() => setToDelete(code)),
    onCancelDelete: () => setToDelete(null),
    onConfirmDelete,
    isDeleting: remove.isPending,
    error: errorText(remove.error),
  };
}
