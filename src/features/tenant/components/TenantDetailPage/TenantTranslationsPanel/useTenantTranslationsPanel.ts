"use client";

import { useMemo, useState } from "react";
import type { TranslationDictionary } from "@novacore/frontend-foundation";

import { flattenDictionary, useErrorText } from "@/shared/i18n";
import { useUpsertTenantTranslationMutation } from "@/features/tenant/api/tenant.queries";
import type { TenantDetailDto } from "@/services/tenant";

export interface TenantTranslationRow {
  key: string;
  value: string;
}

function isDictionary(value: unknown): value is TranslationDictionary {
  return typeof value === "object" && value !== null;
}

/**
 * `GET /auth/tenants/{id}` returns every language's merged translations in one payload — no
 * per-language fetch endpoint exists (same backend gap as Configuration, see
 * TenantConfigurationPanel's doc comment; verified against Auth.Application's
 * GetTenantHandler / TenantTranslationMerger.BuildEffective, which always builds every
 * supported language). Nothing here needs to change to get the lazy *rendering* win though:
 * `dictionary`/`rows` are already derived from only the single selected `language`, and the
 * DataTable below mounts once for that language, not once per supported language — adding
 * more languages doesn't add render/DOM cost, only more entries in the (cheap) language
 * Select.
 */
export function useTenantTranslationsPanel(tenant: TenantDetailDto) {
  const errorText = useErrorText();
  const [language, setLanguage] = useState(tenant.supportedLanguages[0] ?? "en");
  const [search, setSearch] = useState("");
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [isJsonDialogOpen, setJsonDialogOpen] = useState(false);

  const upsertMutation = useUpsertTenantTranslationMutation(tenant.id);

  const dictionary = tenant.effectiveTranslations[language]?.dictionary;

  const rows = useMemo<TenantTranslationRow[]>(() => {
    const flat = isDictionary(dictionary) ? flattenDictionary(dictionary) : {};
    const term = search.trim().toLowerCase();
    return Object.entries(flat)
      .map(([key, value]) => ({ key, value }))
      .filter((row) => !term || row.key.toLowerCase().includes(term) || row.value.toLowerCase().includes(term))
      .sort((a, b) => a.key.localeCompare(b.key));
  }, [dictionary, search]);

  const editingRow = rows.find((row) => row.key === editingKey) ?? null;

  const saveTranslation = async (value: string) => {
    if (!editingKey) return;
    await upsertMutation.mutateAsync({ language, key: editingKey, value });
    setEditingKey(null);
  };

  return {
    language,
    setLanguage,
    search,
    setSearch,
    rows,
    editingRow,
    openEdit: (key: string) => setEditingKey(key),
    closeEdit: () => setEditingKey(null),
    saveTranslation,
    isSaving: upsertMutation.isPending,
    saveError: errorText(upsertMutation.error),
    isJsonDialogOpen,
    openJsonDialog: () => setJsonDialogOpen(true),
    setJsonDialogOpen,
    dictionary,
  };
}
