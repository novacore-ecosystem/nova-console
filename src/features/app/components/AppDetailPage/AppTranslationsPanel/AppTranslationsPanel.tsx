"use client";

import { LOCALE_METADATA, type Locale } from "@novacore/frontend-foundation";
import { Button, DataTable, type DataTableColumn, PageSection } from "@novacore/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import {
  useAppTranslationsPanel,
  type AppTranslationRow,
} from "@/features/app/components/AppDetailPage/AppTranslationsPanel/useAppTranslationsPanel";
import { AppTranslationEditDialog } from "@/features/app/components/AppDetailPage/AppTranslationsPanel/AppTranslationEditDialog";
import type { AppDetailDto } from "@/services/app";

export interface AppTranslationsPanelProps {
  app: AppDetailDto;
}

/**
 * A per-App localized display name/description — unrelated to Tenant's "Translations" tab,
 * which is a full i18n dictionary editor. This is just two rows (en/vi), each with an
 * inline "Edit" action.
 */
export function AppTranslationsPanel({ app }: AppTranslationsPanelProps) {
  const { t } = useAppTranslation();
  const { rows, editingRow, openEdit, closeEdit, saveTranslation, isSaving, saveError } =
    useAppTranslationsPanel(app);

  const columns: DataTableColumn<AppTranslationRow>[] = [
    {
      id: "languageCode",
      header: t("app.translations.language", "Language"),
      cell: (row) => LOCALE_METADATA[row.languageCode as Locale]?.nativeName ?? row.languageCode,
    },
    {
      id: "displayName",
      header: t("app.translations.displayName", "Display name"),
      cell: (row) => row.displayName ?? "—",
    },
    {
      id: "description",
      header: t("app.translations.description", "Description"),
      cell: (row) => row.description ?? "—",
    },
    {
      id: "actions",
      header: "",
      cell: (row) => (
        <Button variant="ghost" size="sm" onClick={() => openEdit(row.languageCode)}>
          {t("common.actions.edit", "Edit")}
        </Button>
      ),
    },
  ];

  return (
    <PageSection
      title={t("app.translations.title", "Translations")}
      description={t(
        "app.translations.panelDescription",
        "Localized display name shown for this application, per language.",
      )}
    >
      <DataTable data={rows} columns={columns} getRowId={(row) => row.languageCode} loading={false} />

      {editingRow ? (
        <AppTranslationEditDialog
          key={editingRow.languageCode}
          row={editingRow}
          isSaving={isSaving}
          saveError={saveError}
          onClose={closeEdit}
          onSave={saveTranslation}
        />
      ) : null}
    </PageSection>
  );
}
