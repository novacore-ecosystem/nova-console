"use client";

import { Button, ErrorState, FormActions, PageSection, SkeletonList, StatusBadge, Switch } from "@novacore-ecosystem/frontend-next-shadcn";

import type { ConfigOwner } from "@/services/tenant-app";
import { useAppTranslation } from "@/shared/i18n";
import { SavedNotice } from "@/shared/components";
import { useOperationalPanel } from "./useOperationalPanel";

export interface OperationalPanelProps {
  owner: ConfigOwner;
  tenantAppId: string;
  onDirtyChange: (dirty: boolean) => void;
}

export function OperationalPanel({ owner, tenantAppId, onDirtyChange }: OperationalPanelProps) {
  const { t } = useAppTranslation();
  const p = useOperationalPanel(owner, tenantAppId, onDirtyChange);

  const rows = [
    {
      key: "requireApproval",
      label: t("tenantApp.registration.requireApproval", "Require admin approval before sign-in"),
      checked: p.form.requireApproval,
      set: (v: boolean) => p.setForm({ ...p.form, requireApproval: v }),
    },
    {
      key: "displayNameRequired",
      label: t("tenantApp.registration.displayName", "Require a display name"),
      checked: p.form.displayNameRequired,
      set: (v: boolean) => p.setForm({ ...p.form, displayNameRequired: v }),
    },
    {
      key: "phoneRequired",
      label: t("tenantApp.registration.phone", "Require a phone number"),
      checked: p.form.phoneRequired,
      set: (v: boolean) => p.setForm({ ...p.form, phoneRequired: v }),
    },
  ];

  return (
    <PageSection
      title={t("tenantApp.registration.title", "Registration")}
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
        <SkeletonList rows={3} />
      ) : p.isError ? (
        <ErrorState description={t("tenantApp.loadError", "Failed to load.")} onRetry={() => p.refetch()} />
      ) : (
        <div className="grid gap-4">
          <p className="text-sm text-muted-foreground">
            {t("tenantApp.registration.affects", "Affects: sign-up and the first sign-in of new users.")}
          </p>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {rows.map((row) => (
              <label key={row.key} className="flex items-center justify-between gap-4 rounded-lg border border-border p-4 text-sm">
                <span>{row.label}</span>
                <Switch checked={row.checked} onCheckedChange={row.set} />
              </label>
            ))}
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
            <Button type="button" disabled={!p.isDirty || p.isSaving} onClick={p.save}>
              {t("common.actions.save", "Save")}
            </Button>
          </FormActions>
        </div>
      )}
    </PageSection>
  );
}
