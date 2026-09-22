"use client";

import { useState } from "react";

import { useUpsertAppTranslationMutation } from "@/features/app/api/app.queries";
import { APP_SUPPORTED_LANGUAGES, type AppDetailDto } from "@/services/app";
import { useErrorText } from "@/shared/i18n";

export interface AppTranslationRow {
  languageCode: string;
  displayName: string | null;
  description: string | null;
}

/**
 * Rows are always exactly `APP_SUPPORTED_LANGUAGES` (en/vi) — not just whichever
 * translations happen to exist yet — so an operator can see and fill in a missing
 * language, not just edit ones that already have a row.
 */
export function useAppTranslationsPanel(app: AppDetailDto) {
  const errorText = useErrorText();
  const [editingLanguage, setEditingLanguage] = useState<string | null>(null);
  const mutation = useUpsertAppTranslationMutation(app.id);

  const rows: AppTranslationRow[] = APP_SUPPORTED_LANGUAGES.map((languageCode) => {
    const existing = app.translations.find((translation) => translation.languageCode === languageCode);
    return {
      languageCode,
      displayName: existing?.displayName ?? null,
      description: existing?.description ?? null,
    };
  });

  const editingRow = rows.find((row) => row.languageCode === editingLanguage) ?? null;

  const saveTranslation = async (values: { displayName: string; description?: string }) => {
    if (!editingLanguage) return;
    await mutation.mutateAsync({
      languageCode: editingLanguage,
      displayName: values.displayName,
      description: values.description || undefined,
    });
    setEditingLanguage(null);
  };

  return {
    rows,
    editingRow,
    openEdit: setEditingLanguage,
    closeEdit: () => setEditingLanguage(null),
    saveTranslation,
    isSaving: mutation.isPending,
    saveError: errorText(mutation.error),
  };
}
