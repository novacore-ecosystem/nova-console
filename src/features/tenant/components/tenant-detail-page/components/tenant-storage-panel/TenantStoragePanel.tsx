"use client";

import { Button, ErrorState, FormActions, FormField, Input, PageSection, SkeletonList } from "@novacore-ecosystem/frontend-next-shadcn";

import { PanelEditButton } from "@/shared/components";
import { useAppTranslation } from "@/shared/i18n";
import { useTenantStoragePanel } from "./useTenantStoragePanel";

const MB = 1024 * 1024;

export function TenantStoragePanel({ tenantId }: { tenantId: string }) {
  const { t } = useAppTranslation();
  const panel = useTenantStoragePanel(tenantId);

  return (
    <PageSection
      title={t("tenant.storage.title", "Storage")}
      actions={
        panel.canEdit ? (
          <PanelEditButton isEditing={panel.isEditing} onToggle={panel.onToggleEdit} />
        ) : undefined
      }
    >
      {panel.isLoading ? (
        <SkeletonList rows={2} />
      ) : panel.isError || !panel.quota ? (
        <ErrorState description={t("tenant.storage.loadError", "Failed to load storage.")} onRetry={() => panel.refetch()} />
      ) : (
        <div className="grid max-w-xl gap-4">
          <p className="text-sm text-muted-foreground">
            {t("tenant.storage.used", "Used {{used}} MB", { used: Math.round(panel.quota.usedBytes / MB) })}
            {panel.quota.isDefault ? ` · ${t("tenant.storage.isDefault", "Platform default")}` : ""}
          </p>
          <FormField label={t("tenant.storage.quota", "Quota (MB)")} htmlFor="quotaMb">
            <Input id="quotaMb" type="number" disabled={!panel.isEditing} min={1} value={panel.quotaMb} onChange={(e) => panel.setQuotaMb(e.target.value)} />
          </FormField>
          <FormField
            label={t("tenant.storage.maxFile", "Largest file (MB)")}
            htmlFor="maxFileMb"
            error={panel.isValid ? undefined : t("tenant.storage.invalid", "Largest file must be within the quota.")}
          >
            <Input id="maxFileMb" type="number" disabled={!panel.isEditing} min={1} value={panel.maxFileMb} onChange={(e) => panel.setMaxFileMb(e.target.value)} />
          </FormField>
          {panel.error ? (
            <p role="alert" className="text-sm text-destructive">
              {panel.error}
            </p>
          ) : null}
          {panel.isEditing ? (
          <FormActions>
            <Button type="button" variant="outline" disabled={panel.isSaving || panel.quota.isDefault} onClick={panel.reset}>
              {t("tenant.storage.reset", "Use platform default")}
            </Button>
            <Button type="button" disabled={panel.isSaving || !panel.isDirty || !panel.isValid} onClick={panel.save}>
              {t("common.actions.save", "Save")}
            </Button>
          </FormActions>
          ) : null}
        </div>
      )}
    </PageSection>
  );
}
