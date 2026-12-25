"use client";

import {
  Button,
  FormActions,
  FormField,
  Input,
  PageSection,
  SecretField,
  Select,
  Skeleton,
  Textarea,
} from "@novacore-ecosystem/frontend-next-shadcn";
import { Database, Plus } from "lucide-react";

import { LoadUnavailable, PanelEditButton } from "@/shared/components";
import { useAppTranslation } from "@/shared/i18n";
import { TenantSyncEventsDialog } from "./components";
import { useTenantConnectionsPanel } from "./useTenantConnectionsPanel";

const PARSE_ERRORS = {
  empty: "Paste a connection string first.",
  format: "That does not look like a connection string (key=value pairs separated by semicolons).",
  host: "The connection string has no host.",
  database: "The connection string has no database.",
  port: "The port must be a number from 1 to 65535.",
} as const;

export function TenantConnectionsPanel({ tenantId }: { tenantId: string }) {
  const { t } = useAppTranslation();
  const panel = useTenantConnectionsPanel(tenantId);
  const { form } = panel;
  const secretLabels = {
    enterNew: t("tenant.secret.enterNew", "Enter new value"),
    cancel: t("tenant.secret.keepCurrent", "Keep current value"),
    newValue: t("tenant.secret.newValue", "New value"),
    confirmValue: t("tenant.secret.confirmValue", "Confirm new value"),
    mismatch: t("tenant.secret.mismatch", "Values do not match"),
  };

  return (
    <PageSection
      title={t("tenant.connections.title", "Database connections")}
      actions={
        panel.canManage ? (
          <PanelEditButton isEditing={panel.isEditing} onToggle={panel.onToggleEdit} />
        ) : undefined
      }
    >
      {panel.isUnavailable ? (
        <LoadUnavailable onRetry={panel.onReload} />
      ) : panel.isLoading ? (
        <Skeleton className="h-24 w-full" />
      ) : (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div className="grid content-start gap-2">
            {panel.connections.length === 0 ? (
              <p className="rounded-lg border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
                {t("tenant.connections.empty", "No database connection yet.")}
              </p>
            ) : (
              <ul className="divide-y divide-border rounded-lg border border-border">
                {panel.connections.map((c) => (
                  <li key={`${c.serviceCode}/${c.name}`}>
                    <button
                      type="button"
                      disabled={!panel.isEditing}
                      onClick={() => panel.onSelect(c)}
                      className="flex w-full items-center gap-3 px-3 py-2 text-left text-sm enabled:hover:bg-accent/40"
                    >
                      <Database className="h-4 w-4 shrink-0 text-muted-foreground" />
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium">{c.serviceCode}</span>
                        <span className="block truncate text-xs text-muted-foreground">
                          {c.name} · {c.parts?.host ?? c.maskedValue}
                          {c.parts?.database ? ` / ${c.parts.database}` : ""}
                        </span>
                      </span>
                      <span className={c.lastCheckStatus === "Succeeded" ? "text-xs text-emerald-600" : "text-xs text-muted-foreground"}>
                        {c.lastCheckStatus
                          ? t(`tenant.connections.status${c.lastCheckStatus}`, c.lastCheckStatus)
                          : t("tenant.connections.statusUnchecked", "Inactive")}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {panel.isEditing ? (
              <Button type="button" variant="outline" size="sm" onClick={panel.onNew}>
                <Plus />
                {t("tenant.connections.new", "New connection")}
              </Button>
            ) : null}
          </div>

          {panel.isEditing ? (
            <div className="grid content-start gap-4 rounded-lg border border-border p-4">
              <FormField
                label={t("tenant.connections.paste", "Paste a connection string (optional)")}
                htmlFor="connectionPaste"
                error={panel.pasteError ? t(`tenant.connections.parse.${panel.pasteError}`, PARSE_ERRORS[panel.pasteError as keyof typeof PARSE_ERRORS]) : undefined}
              >
                <div className="grid gap-2">
                  <Textarea
                    id="connectionPaste"
                    rows={2}
                    spellCheck={false}
                    value={panel.pasteText}
                    placeholder="Host=…;Port=5432;Database=…;Username=…;Password=…"
                    onChange={(e) => panel.onPasteTextChange(e.target.value)}
                  />
                  <Button type="button" variant="outline" size="sm" className="justify-self-start" disabled={!panel.pasteText.trim()} onClick={panel.onParse}>
                    {t("tenant.connections.fill", "Fill the fields")}
                  </Button>
                </div>
              </FormField>

              <div className="grid items-start gap-4 sm:grid-cols-2">
                <FormField label={t("tenant.connections.service", "Service")} htmlFor="serviceCode">
                  <Select
                    id="serviceCode"
                    value={form.serviceCode || undefined}
                    options={panel.serviceOptions}
                    placeholder={t("tenant.connections.servicePlaceholder", "Select a service")}
                    onValueChange={(value) => panel.onField("serviceCode", value)}
                  />
                </FormField>
                <FormField
                  label={t("tenant.connections.name", "Connection name")}
                  htmlFor="connectionName"
                  error={panel.isNameValid ? undefined : t("tenant.connections.nameInvalid", "Use lowercase letters, digits, - or _.")}
                >
                  <Input id="connectionName" value={form.name} onChange={(e) => panel.onField("name", e.target.value)} />
                </FormField>
                <FormField label={t("tenant.connections.host", "Host")} htmlFor="connHost">
                  <Input id="connHost" value={form.host} onChange={(e) => panel.onField("host", e.target.value)} />
                </FormField>
                <FormField
                  label={t("tenant.connections.port", "Port")}
                  htmlFor="connPort"
                  error={panel.isPortValid ? undefined : t("tenant.connections.portInvalid", "Port must be 1 to 65535.")}
                >
                  <Input id="connPort" inputMode="numeric" value={form.port} onChange={(e) => panel.onField("port", e.target.value)} />
                </FormField>
                <FormField label={t("tenant.connections.database", "Database")} htmlFor="connDatabase">
                  <Input id="connDatabase" value={form.database} onChange={(e) => panel.onField("database", e.target.value)} />
                </FormField>
                <FormField label={t("tenant.connections.username", "Username")} htmlFor="connUsername">
                  <Input id="connUsername" autoComplete="off" value={form.username} onChange={(e) => panel.onField("username", e.target.value)} />
                </FormField>
              </div>

              <FormField label={t("tenant.connections.password", "Password")} htmlFor="connPassword">
                {panel.existing?.parts?.maskedPassword ? (
                  <SecretField
                    key={`${panel.formVersion}`}
                    id="connPassword"
                    maskedValue={panel.existing.parts.maskedPassword}
                    onChange={(v) => panel.onField("password", v ?? "")}
                    labels={secretLabels}
                  />
                ) : (
                  <Input
                    key={`${panel.formVersion}`}
                    id="connPassword"
                    type="password"
                    autoComplete="new-password"
                    value={form.password}
                    onChange={(e) => panel.onField("password", e.target.value)}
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
              {panel.result ? (
                <p role="status" className={panel.result.status === "Succeeded" ? "text-sm text-emerald-600" : "text-sm text-destructive"}>
                  {panel.result.status === "Succeeded"
                    ? t("tenant.connections.ok", "Connection works.")
                    : t("tenant.connections.failed", "Connection failed: {{error}}", { error: panel.result.error ?? "" })}
                </p>
              ) : null}

              <FormActions>
                <Button type="button" disabled={!panel.canSave || panel.isSaving} loading={panel.isSaving} onClick={panel.onSave}>
                  {t("tenant.connections.saveDraft", "Save draft")}
                </Button>
                <Button type="button" variant="outline" disabled={!panel.canCheck || panel.isChecking} loading={panel.isChecking} onClick={panel.onCheck}>
                  {t("tenant.connections.check", "Check connection")}
                </Button>
                <Button type="button" disabled={!panel.canCheck || panel.isActivating} loading={panel.isActivating} onClick={panel.onActivate}>
                  {t("tenant.connections.activate", "Save and activate")}
                </Button>
              </FormActions>
            </div>
          ) : null}

          <div className="flex flex-wrap items-center gap-2 lg:col-span-2">
            {panel.isInitRequested ? (
              <p role="status" className="text-sm text-muted-foreground">
                {t("tenant.connections.initRequested", "Initialization requested. Services apply it in the background.")}
              </p>
            ) : null}
            {panel.canManage ? (
              <Button type="button" disabled={!panel.canInitialize || panel.isInitializing} loading={panel.isInitializing} onClick={panel.onInitialize}>
                {t("tenant.connections.initialize", "Initialize database")}
              </Button>
            ) : null}
            <TenantSyncEventsDialog tenantId={tenantId} />
          </div>
        </div>
      )}
    </PageSection>
  );
}
