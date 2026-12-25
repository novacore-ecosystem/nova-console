"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { usePermissionCheck } from "@/features/auth";
import { Permissions } from "@/shared/authorization/permissions";
import {
  checkTenantConnection,
  initializeTenant,
  listTenantConnections,
  setTenantConnection,
  type ConnectionCheckResultDto,
  type TenantConnectionDto,
} from "@/services/tenant";
import { useErrorText } from "@/shared/i18n";
import { parseConnectionString } from "./connection-string";
import { TENANT_SERVICE_OPTIONS } from "./tenant-connections-panel.constants";

const DEFAULT_NAME = "default";
const DEFAULT_PORT = "5432";

/** Mirrors the server rule: lowercase letters and digits separated by - or _ */
const NAME_FORMAT = /^[a-z][a-z0-9]*([_-][a-z0-9]+)*$/;

export interface ConnectionForm {
  serviceCode: string;
  name: string;
  host: string;
  port: string;
  database: string;
  username: string;
  password: string;
  options: Record<string, string>;
}

const EMPTY: ConnectionForm = {
  serviceCode: "",
  name: DEFAULT_NAME,
  host: "",
  port: DEFAULT_PORT,
  database: "",
  username: "",
  password: "",
  options: {},
};

function toForm(connection: TenantConnectionDto): ConnectionForm {
  const parts = connection.parts;

  return {
    serviceCode: connection.serviceCode,
    name: connection.name,
    host: parts?.host ?? "",
    port: parts?.port ? String(parts.port) : DEFAULT_PORT,
    database: parts?.database ?? "",
    username: parts?.username ?? "",
    password: "",
    options: parts?.options ?? {},
  };
}

/** The password is write-only: the form keeps it empty unless the user enters a new one */
export function useTenantConnectionsPanel(tenantId: string) {
  const errorText = useErrorText();
  const queryClient = useQueryClient();
  const canManage = usePermissionCheck()(Permissions.Tenant.Manage);
  const key = ["tenant-connections", tenantId];

  const [isEditing, setEditing] = useState(false);
  const [form, setForm] = useState<ConnectionForm>(EMPTY);
  const [pasteText, setPasteText] = useState("");
  const [pasteError, setPasteError] = useState<string | null>(null);
  const [formVersion, setFormVersion] = useState(0);
  const [result, setResult] = useState<ConnectionCheckResultDto>();

  const list = useQuery({
    queryKey: key,
    queryFn: () => listTenantConnections(tenantId),
    gcTime: 0,
    staleTime: 0,
    retry: false,
  });
  const refresh = () => queryClient.invalidateQueries({ queryKey: key });

  const connections = list.data ?? [];
  const isKnownService = TENANT_SERVICE_OPTIONS.some((o) => o.value === form.serviceCode);
  const serviceOptions = form.serviceCode === "" || isKnownService
    ? TENANT_SERVICE_OPTIONS
    : [...TENANT_SERVICE_OPTIONS, { value: form.serviceCode, label: form.serviceCode }];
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

  const parts = {
    host: form.host.trim(),
    port: portNumber,
    database: form.database.trim(),
    username: form.username.trim() || undefined,
    password: form.password || undefined,
    options: form.options,
  };

  const save = useMutation({
    mutationFn: () =>
      setTenantConnection(tenantId, {
        serviceCode,
        name,
        provider: "PostgreSql",
        parts,
      }),
    onSuccess: async () => {
      setForm((current) => ({ ...current, password: "" }));
      setFormVersion((n) => n + 1);
      return refresh();
    },
  });
  const check = useMutation({
    mutationFn: () => checkTenantConnection(tenantId, serviceCode, name, parts),
    onSuccess: setResult,
  });
  // Saves, then checks the saved value; only a connection that passed is served to the services
  const activate = useMutation({
    mutationFn: async () => {
      await setTenantConnection(tenantId, {
        serviceCode,
        name,
        provider: "PostgreSql",
        parts,
      });
      return checkTenantConnection(tenantId, serviceCode, name);
    },
    onSuccess: (checked) => {
      setResult(checked);
      setForm((current) => ({ ...current, password: "" }));
      setFormVersion((n) => n + 1);
      return refresh();
    },
  });
  const initialize = useMutation({
    mutationFn: () => initializeTenant(tenantId),
  });

  const isEveryCheckSucceeded =
    connections.length > 0 && connections.every((c) => c.lastCheckStatus === "Succeeded");

  function onField<K extends keyof ConnectionForm>(field: K, value: ConnectionForm[K]) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function onSelect(connection: TenantConnectionDto) {
    setForm(toForm(connection));
    setFormVersion((n) => n + 1);
    setPasteText("");
    setPasteError(null);
  }

  function onNew() {
    setForm(EMPTY);
    setFormVersion((n) => n + 1);
    setPasteText("");
    setPasteError(null);
  }

  function onParse() {
    const result = parseConnectionString(pasteText);
    if (!result.ok) {
      setPasteError(result.reason);
      return;
    }

    setPasteError(null);
    setForm((current) => ({
      ...current,
      host: result.value.host,
      port: result.value.port || DEFAULT_PORT,
      database: result.value.database,
      username: result.value.username,
      password: result.value.password,
      options: result.value.options,
    }));
    setFormVersion((n) => n + 1);
    setPasteText("");
  }

  return {
    canManage,
    isEditing,
    onToggleEdit: () => setEditing((value) => !value),
    connections,
    isLoading: list.isLoading,
    isUnavailable: list.isError,
    onReload: () => void list.refetch(),
    serviceOptions,
    form,
    onField,
    formVersion,
    existing,
    pasteText,
    onPasteTextChange: (value: string) => {
      setPasteText(value);
      setPasteError(null);
    },
    pasteError,
    onParse,
    onSelect,
    onNew,
    isPortValid,
    isNameValid: name.length === 0 || isNameValid,
    canSave,
    canCheck: canSave,
    canInitialize: isEveryCheckSucceeded,
    onSave: () => save.mutate(),
    onCheck: () => check.mutate(),
    onActivate: () => activate.mutate(),
    isActivating: activate.isPending,
    onInitialize: () => initialize.mutate(),
    isSaving: save.isPending,
    isChecking: check.isPending,
    isInitializing: initialize.isPending,
    isSaved: save.isSuccess,
    isInitRequested: initialize.isSuccess,
    result,
    error: errorText(save.error ?? check.error ?? activate.error ?? initialize.error),
  };
}
