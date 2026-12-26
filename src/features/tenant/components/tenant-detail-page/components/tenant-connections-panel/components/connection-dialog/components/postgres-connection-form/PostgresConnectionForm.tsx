"use client";

import {
  Button,
  FormActions,
  FormField,
  Input,
  SecretField,
  Select,
  Textarea,
} from "@novacore-ecosystem/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";
import type { ConnectionFormProps } from "../../connection-dialog.types";
import { usePostgresConnectionForm } from "./usePostgresConnectionForm";

const PARSE_ERRORS = {
  empty: "Paste a connection string first.",
  format: "That does not look like a connection string (key=value pairs separated by semicolons).",
  host: "The connection string has no host.",
  database: "The connection string has no database.",
  port: "The port must be a number from 1 to 65535.",
} as const;

export function PostgresConnectionForm(props: ConnectionFormProps) {
  const { t } = useAppTranslation();
  const form = usePostgresConnectionForm(props);
  const { onBack, onClose } = props;
  const values = form.form;
  const secretLabels = {
    enterNew: t("tenant.secret.enterNew", "Enter new value"),
    cancel: t("tenant.secret.keepCurrent", "Keep current value"),
    newValue: t("tenant.secret.newValue", "New value"),
    confirmValue: t("tenant.secret.confirmValue", "Confirm new value"),
    mismatch: t("tenant.secret.mismatch", "Values do not match"),
  };

  return (
    <div className="grid gap-4">
      <FormField
        label={t("tenant.connections.paste", "Paste a connection string (optional)")}
        htmlFor="connectionPaste"
        error={form.pasteError ? t(`tenant.connections.parse.${form.pasteError}`, PARSE_ERRORS[form.pasteError as keyof typeof PARSE_ERRORS]) : undefined}
      >
        <div className="grid gap-2">
          <Textarea
            id="connectionPaste"
            rows={2}
            spellCheck={false}
            value={form.pasteText}
            placeholder="Host=…;Port=5432;Database=…;Username=…;Password=…"
            onChange={(e) => form.onPasteTextChange(e.target.value)}
          />
          <Button type="button" variant="outline" size="sm" className="justify-self-start" disabled={!form.pasteText.trim()} onClick={form.onParse}>
            {t("tenant.connections.fill", "Fill the fields")}
          </Button>
        </div>
      </FormField>

      <div className="grid items-start gap-4 sm:grid-cols-2">
        <FormField label={t("tenant.connections.service", "Service")} htmlFor="serviceCode">
          <Select
            id="serviceCode"
            value={values.serviceCode || undefined}
            options={form.serviceOptions}
            disabled={form.isIdentityLocked}
            placeholder={t("tenant.connections.servicePlaceholder", "Select a service")}
            onValueChange={(value) => form.onField("serviceCode", value)}
          />
        </FormField>
        <FormField
          label={t("tenant.connections.name", "Connection name")}
          htmlFor="connectionName"
          error={form.isNameValid ? undefined : t("tenant.connections.nameInvalid", "Use lowercase letters, digits, - or _.")}
        >
          <Input id="connectionName" value={values.name} disabled={form.isIdentityLocked} onChange={(e) => form.onField("name", e.target.value)} />
        </FormField>
        <FormField label={t("tenant.connections.host", "Host")} htmlFor="connHost">
          <Input id="connHost" value={values.host} onChange={(e) => form.onField("host", e.target.value)} />
        </FormField>
        <FormField
          label={t("tenant.connections.port", "Port")}
          htmlFor="connPort"
          error={form.isPortValid ? undefined : t("tenant.connections.portInvalid", "Port must be 1 to 65535.")}
        >
          <Input id="connPort" inputMode="numeric" value={values.port} onChange={(e) => form.onField("port", e.target.value)} />
        </FormField>
        <FormField label={t("tenant.connections.database", "Database")} htmlFor="connDatabase">
          <Input id="connDatabase" value={values.database} onChange={(e) => form.onField("database", e.target.value)} />
        </FormField>
        <FormField label={t("tenant.connections.username", "Username")} htmlFor="connUsername">
          <Input id="connUsername" autoComplete="off" value={values.username} onChange={(e) => form.onField("username", e.target.value)} />
        </FormField>
      </div>

      <FormField label={t("tenant.connections.note", "Note")} htmlFor="connNote">
        <Textarea
          id="connNote"
          rows={2}
          maxLength={500}
          value={values.note}
          placeholder={t("tenant.connections.notePlaceholder", "What this connection is for, who owns it, anything worth remembering")}
          onChange={(e) => form.onField("note", e.target.value)}
        />
      </FormField>

      <FormField label={t("tenant.connections.password", "Password")} htmlFor="connPassword">
        {form.existing?.parts?.maskedPassword ? (
          <SecretField
            key={`${form.formVersion}`}
            id="connPassword"
            maskedValue={form.existing.parts.maskedPassword}
            onChange={(v) => form.onField("password", v ?? "")}
            labels={secretLabels}
          />
        ) : (
          <Input
            key={`${form.formVersion}`}
            id="connPassword"
            type="password"
            autoComplete="new-password"
            value={values.password}
            onChange={(e) => form.onField("password", e.target.value)}
          />
        )}
      </FormField>

      {form.error ? (
        <p role="alert" className="text-sm text-destructive">
          {form.error}
        </p>
      ) : null}
      {form.result ? (
        <p role="status" className={form.result.status === "Succeeded" ? "text-sm text-emerald-600" : "text-sm text-destructive"}>
          {form.result.status === "Succeeded"
            ? t("tenant.connections.ok", "Connection works.")
            : t("tenant.connections.failed", "Connection failed: {{error}}", { error: form.result.error ?? "" })}
        </p>
      ) : null}

      <FormActions>
        {onBack ? (
          <Button type="button" variant="ghost" className="mr-auto" onClick={onBack}>
            {t("tenant.connections.dialog.back", "Back")}
          </Button>
        ) : null}
        <Button type="button" variant="ghost" onClick={onClose}>
          {t("common.actions.cancel", "Cancel")}
        </Button>
        {form.isEditing && form.isNoteChanged ? (
          <Button type="button" variant="outline" disabled={form.isSavingNote} loading={form.isSavingNote} onClick={form.onSaveNote}>
            {t("tenant.connections.saveNote", "Save note only")}
          </Button>
        ) : null}
        <Button type="button" variant="outline" disabled={!form.canSave || form.isSaving} loading={form.isSaving} onClick={form.onSave}>
          {t("tenant.connections.saveDraft", "Save draft")}
        </Button>
        <Button type="button" variant="outline" disabled={!form.canSave || form.isChecking} loading={form.isChecking} onClick={form.onCheck}>
          {t("tenant.connections.check", "Check connection")}
        </Button>
        <Button type="button" disabled={!form.canSave || form.isActivating} loading={form.isActivating} onClick={form.onActivate}>
          {t("tenant.connections.activate", "Save and activate")}
        </Button>
      </FormActions>
    </div>
  );
}
