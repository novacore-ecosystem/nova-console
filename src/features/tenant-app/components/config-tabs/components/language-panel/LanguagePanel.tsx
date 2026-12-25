"use client";

import { Button, ErrorState, FormActions, PageSection, Select, SkeletonList, StatusBadge } from "@novacore-ecosystem/frontend-next-shadcn";

import type { ConfigOwner } from "@/services/tenant-app";
import { useAppTranslation } from "@/shared/i18n";
import { SavedNotice } from "@/shared/components";
import { LANGUAGE_OPTIONS } from "@/features/tenant-app/components/config-tabs/shared/tenant-app.constants";
import { useLanguagePanel } from "./useLanguagePanel";

const OPTIONS = LANGUAGE_OPTIONS;

export interface LanguagePanelProps {
  owner: ConfigOwner;
  tenantAppId: string;
  onDirtyChange: (dirty: boolean) => void;
}

export function LanguagePanel({ owner, tenantAppId, onDirtyChange }: LanguagePanelProps) {
  const { t } = useAppTranslation();
  const p = useLanguagePanel(owner, tenantAppId, onDirtyChange);

  return (
    <PageSection
      title={t("tenantApp.language.title", "Default language")}
      actions={
        <StatusBadge
          label={
            p.isOverridden
              ? t("tenantApp.scope.overridden", "Overridden here")
              : t("tenantApp.scope.inherited", "Inherited from the app")
          }
          tone={p.isOverridden ? "info" : "neutral"}
        />
      }
    >
      {p.isLoading ? (
        <SkeletonList rows={1} />
      ) : p.isError ? (
        <ErrorState description={t("tenantApp.loadError", "Failed to load.")} onRetry={() => p.refetch()} />
      ) : (
        <div className="grid gap-4">
          <p className="text-sm text-muted-foreground">
            {t(
              "tenantApp.language.affects",
              "Affects: the language served when a client sends none or one that is not supported.",
            )}
          </p>
          <div className="w-56">
            <Select
              options={OPTIONS}
              value={p.value || undefined}
              placeholder={t("tenantApp.language.pick", "Service default")}
              onValueChange={p.setValue}
            />
          </div>
          <SavedNotice show={p.isSaved} label={t("common.saved", "Saved")} />
          {p.error ? (
            <p role="alert" className="text-sm text-destructive">
              {p.error}
            </p>
          ) : null}
          <FormActions>
            <Button type="button" variant="outline" disabled={!p.isOverridden || p.isSaving} onClick={p.reset}>
              {t("tenantApp.scope.reset", "Reset to inherit")}
            </Button>
            <Button type="button" disabled={!p.canSave || p.isSaving} onClick={p.save}>
              {t("common.actions.save", "Save")}
            </Button>
          </FormActions>
        </div>
      )}
    </PageSection>
  );
}
