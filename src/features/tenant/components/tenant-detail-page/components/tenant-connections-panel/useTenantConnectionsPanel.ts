"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  checkTenantConnection,
  initializeTenant,
  listTenantConnections,
  setTenantConnection,
} from "@/services/tenant";
import { useErrorText } from "@/shared/i18n";

const DEFAULT_NAME = "default";

/** The connection string is write-only: it is never read back, so the field always starts empty */
export function useTenantConnectionsPanel(tenantId: string) {
  const errorText = useErrorText();
  const queryClient = useQueryClient();
  const key = ["tenant-connections", tenantId];
  const [serviceCode, setServiceCode] = useState("");
  const [name, setName] = useState(DEFAULT_NAME);
  const [connectionString, setConnectionString] = useState("");
  const [saveCount, setSaveCount] = useState(0);

  const list = useQuery({
    queryKey: key,
    queryFn: () => listTenantConnections(tenantId),
    gcTime: 0,
    staleTime: 0,
  });
  const refresh = () => queryClient.invalidateQueries({ queryKey: key });

  const save = useMutation({
    mutationFn: () =>
      setTenantConnection(tenantId, {
        serviceCode: serviceCode.trim(),
        name: name.trim(),
        provider: "PostgreSql",
        connectionString,
      }),
    onSuccess: () => {
      setConnectionString("");
      setSaveCount((n) => n + 1);
      refresh();
    },
  });
  const check = useMutation({
    mutationFn: () => checkTenantConnection(tenantId, serviceCode.trim(), name.trim()),
    onSuccess: refresh,
  });
  const initialize = useMutation({
    mutationFn: () => initializeTenant(tenantId),
  });

  const connections = list.data ?? [];
  const existing = connections.find(
    (c) => c.serviceCode === serviceCode.trim() && c.name === name.trim(),
  );
  const hasTarget = serviceCode.trim().length > 0 && name.trim().length > 0;
  const canSave = hasTarget && connectionString.length > 0;
  const isEveryCheckSucceeded =
    connections.length > 0 && connections.every((c) => c.lastCheckStatus === "Succeeded");

  return {
    connections,
    isLoading: list.isLoading,
    serviceCode,
    setServiceCode,
    name,
    setName,
    connectionString,
    setConnectionString,
    existingMaskedValue: existing?.maskedValue ?? null,
    isExisting: existing !== undefined,
    secretKey: `${serviceCode}/${name}/${saveCount}`,
    canSave,
    canCheck: hasTarget,
    canInitialize: isEveryCheckSucceeded,
    onSave: () => save.mutate(),
    onCheck: () => check.mutate(),
    onInitialize: () => initialize.mutate(),
    isSaving: save.isPending,
    isChecking: check.isPending,
    isInitializing: initialize.isPending,
    isSaved: save.isSuccess,
    isInitRequested: initialize.isSuccess,
    result: check.data,
    error: errorText(save.error ?? check.error ?? initialize.error),
  };
}
