"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";

import {
  checkTenantConnection,
  setTenantConnection,
  setTenantConnectionNote,
  type ConnectionCheckResultDto,
  type TenantConnectionDto,
} from "@/services/tenant";
import { useErrorText } from "@/shared/i18n";
import { parseConnectionString } from "../../../../connection-string";
import { TENANT_SERVICE_OPTIONS } from "../../../../tenant-connections-panel.constants";
import type { ConnectionFormProps } from "../../connection-dialog.types";

const DEFAULT_NAME = "default";
const DEFAULT_PORT = "5432";

/** Mirrors the server rule: lowercase letters and digits separated by - or _ */
const NAME_FORMAT = /^[a-z][a-z0-9]*([_-][a-z0-9]+)*$/;

export interface PostgresForm {
  serviceCode: string;
  name: string;
  host: string;
  port: string;
  database: string;
  username: string;
  password: string;
  note: string;
  options: Record<string, string>;
}

const EMPTY: PostgresForm = {
  serviceCode: "",
  name: DEFAULT_NAME,
  host: "",
  port: DEFAULT_PORT,
  database: "",
  username: "",
  password: "",
  note: "",
  options: {},
};

function toForm(connection: TenantConnectionDto): PostgresForm {
  const parts = connection.parts;

  return {
    serviceCode: connection.serviceCode,
    name: connection.name,
    host: parts?.host ?? "",
    port: parts?.port ? String(parts.port) : DEFAULT_PORT,
    database: parts?.database ?? "",
    username: parts?.username ?? "",
    password: "",
    note: connection.note ?? "",
    options: parts?.options ?? {},
  };
}

/** The password is write-only: the form keeps it empty unless the user enters a new one */
export function usePostgresConnectionForm({
  tenantId,
  connections,
  connection,
  onChanged,
  onClose,
}: ConnectionFormProps) {
  const errorText = useErrorText();
  const [form, setForm] = useState<PostgresForm>(connection ? toForm(connection) : EMPTY);
  const [pasteText, setPasteText] = useState("");
  const [pasteError, setPasteError] = useState<string | null>(null);
  const [formVersion, setFormVersion] = useState(0);
  const [result, setResult] = useState<ConnectionCheckResultDto>();

  const serviceCode = form.serviceCode.trim();
  const name = form.name.trim();
  const existing = connections.find((c) => c.serviceCode === serviceCode && c.name === name);
  const isNameValid = NAME_FORMAT.test(name) && name.length <= 50;
  const hasTarget = serviceCode.length > 0 && isNameValid;
  const hasEndpoint = form.host.trim().length > 0 && form.database.trim().length > 0;
  const portNumber = form.port.trim() ? Number(form.port) : undefined;
  const isPortValid = portNumber === undefined
    || (Number.isInteger(portNumber) && portNumber >= 1 && portNumber <= 65535);
  const needsPassword = existing === undefined;
  const canSave = hasTarget && hasEndpoint && isPortValid && (!needsPassword || form.password.length > 0);

  const isKnownService = TENANT_SERVICE_OPTIONS.some((o) => o.value === form.serviceCode);
  const serviceOptions = form.serviceCode === "" || isKnownService
    ? TENANT_SERVICE_OPTIONS
    : [...TENANT_SERVICE_OPTIONS, { value: form.serviceCode, label: form.serviceCode }];

  const parts = {
    host: form.host.trim(),
    port: portNumber,
    database: form.database.trim(),
    username: form.username.trim() || undefined,
    password: form.password || undefined,
    options: form.options,
  };
  const input = { serviceCode, name, provider: "PostgreSql" as const, parts };
  const storedNote = connection?.note ?? "";
  const trimmedNote = form.note.trim();
  const isNoteChanged = trimmedNote !== storedNote;
  const saveNoteIfChanged = async () => {
    if (isNoteChanged) await setTenantConnectionNote(tenantId, serviceCode, name, trimmedNote || null);
  };

  const save = useMutation({
    mutationFn: async () => {
      await setTenantConnection(tenantId, input);
      await saveNoteIfChanged();
    },
    onSuccess: () => {
      onChanged();
      onClose();
    },
  });
  const check = useMutation({
    mutationFn: () => checkTenantConnection(tenantId, serviceCode, name, parts),
    onSuccess: setResult,
  });
  const saveNote = useMutation({
    mutationFn: saveNoteIfChanged,
    onSuccess: () => {
      onChanged();
      onClose();
    },
  });
  // Saves, then checks the saved value; only a connection that passed is served to the services
  const activate = useMutation({
    mutationFn: async () => {
      await setTenantConnection(tenantId, input);
      await saveNoteIfChanged();
      return checkTenantConnection(tenantId, serviceCode, name);
    },
    onSuccess: (checked) => {
      onChanged();
      if (checked.status === "Succeeded") {
        onClose();
        return;
      }

      setResult(checked);
      setForm((current) => ({ ...current, password: "" }));
      setFormVersion((n) => n + 1);
    },
  });

  function onField<K extends keyof PostgresForm>(field: K, value: PostgresForm[K]) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function onParse() {
    const parsed = parseConnectionString(pasteText);
    if (!parsed.ok) {
      setPasteError(parsed.reason);
      return;
    }

    setPasteError(null);
    setForm((current) => ({
      ...current,
      host: parsed.value.host,
      port: parsed.value.port || DEFAULT_PORT,
      database: parsed.value.database,
      username: parsed.value.username,
      password: parsed.value.password,
      options: parsed.value.options,
    }));
    setFormVersion((n) => n + 1);
    setPasteText("");
  }

  return {
    form,
    onField,
    formVersion,
    isIdentityLocked: connection !== null,
    existing,
    serviceOptions,
    pasteText,
    onPasteTextChange: (value: string) => {
      setPasteText(value);
      setPasteError(null);
    },
    pasteError,
    onParse,
    isPortValid,
    isNameValid: name.length === 0 || isNameValid,
    canSave,
    isEditing: connection !== null,
    isNoteChanged,
    onSaveNote: () => saveNote.mutate(),
    isSavingNote: saveNote.isPending,
    onSave: () => save.mutate(),
    onCheck: () => check.mutate(),
    onActivate: () => activate.mutate(),
    isSaving: save.isPending,
    isChecking: check.isPending,
    isActivating: activate.isPending,
    result,
    error: errorText(save.error ?? check.error ?? activate.error ?? saveNote.error),
  };
}
