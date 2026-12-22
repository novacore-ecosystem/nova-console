"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";

import { checkTenantConnection, setTenantConnection } from "@/services/tenant";
import { useErrorText } from "@/shared/i18n";

const DEFAULT_NAME = "default";

/** The connection string is write-only: it is never read back, so the field always starts empty */
export function useTenantConnectionsPanel(tenantId: string) {
  const errorText = useErrorText();
  const [serviceCode, setServiceCode] = useState("");
  const [name, setName] = useState(DEFAULT_NAME);
  const [connectionString, setConnectionString] = useState("");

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
      check.reset();
    },
  });
  const check = useMutation({
    mutationFn: () => checkTenantConnection(tenantId, serviceCode.trim(), name.trim()),
  });

  const hasTarget = serviceCode.trim().length > 0 && name.trim().length > 0;
  const canSave = hasTarget && connectionString.length > 0;

  return {
    serviceCode,
    setServiceCode,
    name,
    setName,
    connectionString,
    setConnectionString,
    canSave,
    canCheck: hasTarget,
    onSave: () => save.mutate(),
    onCheck: () => check.mutate(),
    isSaving: save.isPending,
    isChecking: check.isPending,
    isSaved: save.isSuccess,
    result: check.data,
    error: errorText(save.error ?? check.error),
  };
}
