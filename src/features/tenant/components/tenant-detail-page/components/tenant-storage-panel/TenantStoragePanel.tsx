"use client";

import { Button, ErrorState, FormActions, FormField, PageSection, SkeletonList } from "@novacore-ecosystem/frontend-next-shadcn";

import { formatBytes, PanelEditButton, SizeInput, SIZE_UNITS } from "@/shared/components";
import { useAppTranslation } from "@/shared/i18n";
import { useTenantStoragePanel } from "./useTenantStoragePanel";

const { MB, GB } = SIZE_UNITS;
const QUOTA_PRESETS = [1 * GB, 5 * GB, 10 * GB, 50 * GB, 100 * GB];
const FILE_PRESETS = [5 * MB, 25 * MB, 100 * MB, 500 * MB, 1 * GB];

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
          <div className="grid gap-1">
            <p className="text-sm text-muted-foreground">
              {t("tenant.storage.used", "Used {{used}} of {{quota}}", {
                used: formatBytes(panel.quota.usedBytes),
                quota: formatBytes(panel.quota.quotaBytes),
              })}
              {panel.quota.isDefault ? ` · ${t("tenant.storage.isDefault", "Platform default")}` : ""}
            </p>
            <div className="h-2 overflow-hidden rounded-full bg-muted">
              <div className="h-full bg-primary" style={{ width: `${panel.usedPercent}%` }} />
            </div>
          </div>
          <FormField label={t("tenant.storage.quota", "Quota")} htmlFor="quota-size">
            <SizeInput
              id="quota-size"
              value={panel.quotaBytes}
              onChange={panel.setQuotaBytes}
              presets={QUOTA_PRESETS}
              disabled={!panel.isEditing}
            />
          </FormField>
          {panel.isBelowUsed ? (
            <p role="alert" className="text-sm text-destructive">
              {t("tenant.storage.belowUsed", "Below what is already used, new uploads will be refused.")}
            </p>
          ) : null}
          <FormField
            label={t("tenant.storage.maxFile", "Largest file")}
            htmlFor="max-file-size"
            error={panel.isValid ? undefined : t("tenant.storage.invalid", "Largest file must be within the quota.")}
          >
            <SizeInput
              id="max-file-size"
              value={panel.maxFileBytes}
              onChange={panel.setMaxFileBytes}
              presets={FILE_PRESETS}
              disabled={!panel.isEditing}
            />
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
