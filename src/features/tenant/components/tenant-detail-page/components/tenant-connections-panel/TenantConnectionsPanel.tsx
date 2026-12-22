"use client";

import { Button, FormActions, FormField, Input, PageSection, SecretField } from "@novacore-ecosystem/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import { TenantSyncEventsDialog } from "./components";
import { useTenantConnectionsPanel } from "./useTenantConnectionsPanel";

export function TenantConnectionsPanel({ tenantId }: { tenantId: string }) {
  const { t } = useAppTranslation();
  const panel = useTenantConnectionsPanel(tenantId);

  return (
    <PageSection title={t("tenant.connections.title", "Database connections")}>
      <div className="grid max-w-xl gap-4">
        <p className="text-sm text-muted-foreground">
          {t("tenant.connections.hint", "PostgreSQL connection of one service for this tenant. The saved value is never shown again; to change it, enter a new one.")}
        </p>
        <FormField label={t("tenant.connections.service", "Service code")} htmlFor="serviceCode">
          <Input id="serviceCode" value={panel.serviceCode} placeholder="account_service" onChange={(e) => panel.setServiceCode(e.target.value)} />
        </FormField>
        <FormField label={t("tenant.connections.name", "Connection name")} htmlFor="connectionName">
          <Input id="connectionName" value={panel.name} onChange={(e) => panel.setName(e.target.value)} />
        </FormField>
        <FormField label={t("tenant.connections.value", "New connection string")} htmlFor="connectionString">
          {panel.isExisting ? (
            <SecretField
              key={panel.secretKey}
              id="connectionString"
              maskedValue={panel.existingMaskedValue}
              onChange={(v) => panel.setConnectionString(v ?? "")}
              labels={{
                enterNew: t("tenant.secret.enterNew", "Enter new value"),
                cancel: t("tenant.secret.keepCurrent", "Keep current value"),
                newValue: t("tenant.secret.newValue", "New value"),
                confirmValue: t("tenant.secret.confirmValue", "Confirm new value"),
                mismatch: t("tenant.secret.mismatch", "Values do not match"),
              }}
            />
          ) : (
            <Input
              key={panel.secretKey}
              id="connectionString"
              type="password"
              autoComplete="new-password"
              value={panel.connectionString}
              onChange={(e) => panel.setConnectionString(e.target.value)}
            />
          )}
        </FormField>
        {panel.error ? (
          <p role="alert" className="text-sm text-destructive">
            {panel.error}
          </p>
        ) : null}
        {panel.isSaved ? (
          <p className="text-sm text-muted-foreground">{t("tenant.connections.saved", "Saved. Check the connection before initializing the database.")}</p>
        ) : null}
        {panel.isInitRequested ? (
          <p role="status" className="text-sm text-muted-foreground">{t("tenant.connections.initRequested", "Initialization requested. Services apply it in the background.")}</p>
        ) : null}
        {panel.result ? (
          <p role="status" className={panel.result.status === "Succeeded" ? "text-sm text-emerald-600" : "text-sm text-destructive"}>
            {panel.result.status === "Succeeded"
              ? t("tenant.connections.ok", "Connection works.")
              : t("tenant.connections.failed", "Connection failed: {{error}}", { error: panel.result.error ?? "" })}
          </p>
        ) : null}
        <ul className="grid gap-1 text-sm">
          {panel.connections.map((c) => (
            <li key={`${c.serviceCode}/${c.name}`} className="flex flex-wrap items-center gap-2">
              <span className="font-medium">{c.serviceCode}</span>
              <span className="text-muted-foreground">{c.name} · {c.maskedValue}</span>
              <span className={c.lastCheckStatus === "Succeeded" ? "text-emerald-600" : "text-muted-foreground"}>
                {c.lastCheckStatus
                  ? t(`tenant.connections.status${c.lastCheckStatus}`, c.lastCheckStatus)
                  : t("tenant.connections.statusUnchecked", "Not checked")}
              </span>
            </li>
          ))}
        </ul>
        <FormActions>
          <Button type="button" variant="outline" disabled={!panel.canCheck || panel.isChecking || panel.isSaving} onClick={panel.onCheck}>
            {t("tenant.connections.check", "Check connection")}
          </Button>
          <Button type="button" disabled={!panel.canSave || panel.isSaving} onClick={panel.onSave}>
            {t("common.actions.save", "Save")}
          </Button>
          <Button type="button" disabled={!panel.canInitialize || panel.isInitializing} onClick={panel.onInitialize}>
            {t("tenant.connections.initialize", "Initialize database")}
          </Button>
          <TenantSyncEventsDialog tenantId={tenantId} />
        </FormActions>
      </div>
    </PageSection>
  );
}
