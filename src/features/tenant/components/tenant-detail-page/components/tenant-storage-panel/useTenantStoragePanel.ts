"use client";

import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { usePermissionCheck } from "@/features/auth";
import { Permissions } from "@/shared/authorization/permissions";
import { getTenantQuota, patchTenantQuota, resetTenantQuota } from "@/services/storage-quota";
import { useErrorText } from "@/shared/i18n";

const MB = 1024 * 1024;

/** Not cached across tab switches: every mount reads the server again */
export function useTenantStoragePanel(tenantId: string) {
  const errorText = useErrorText();
  const queryClient = useQueryClient();
  const key = ["tenant-quota", tenantId];

  const query = useQuery({ queryKey: key, queryFn: () => getTenantQuota(tenantId), gcTime: 0, staleTime: 0 });
  const quota = query.data;
  const canEdit = usePermissionCheck()(Permissions.Tenant.Manage);
  const [isEditing, setEditing] = useState(false);

  const [quotaMb, setQuotaMb] = useState("");
  const [maxFileMb, setMaxFileMb] = useState("");

  useEffect(() => {
    if (!quota) return;
    setQuotaMb(String(Math.round(quota.quotaBytes / MB)));
    setMaxFileMb(String(Math.round(quota.maxFileSizeBytes / MB)));
  }, [quota]);

  const save = useMutation({
    mutationFn: () =>
      patchTenantQuota(tenantId, {
        quotaBytes: Math.round(Number(quotaMb) * MB),
        maxFileSizeBytes: Math.round(Number(maxFileMb) * MB),
      }),
    onSuccess: () => {
      setEditing(false);
      return queryClient.invalidateQueries({ queryKey: key });
    },
  });
  const reset = useMutation({
    mutationFn: () => resetTenantQuota(tenantId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: key }),
  });

  const isValid = Number(quotaMb) > 0 && Number(maxFileMb) > 0 && Number(maxFileMb) <= Number(quotaMb);
  const isDirty =
    !!quota &&
    (Math.round(Number(quotaMb) * MB) !== quota.quotaBytes ||
      Math.round(Number(maxFileMb) * MB) !== quota.maxFileSizeBytes);

  return {
    quota,
    canEdit,
    isEditing,
    onToggleEdit: () => setEditing((value) => !value),
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: query.refetch,
    quotaMb,
    setQuotaMb,
    maxFileMb,
    setMaxFileMb,
    isValid,
    isDirty,
    save: () => save.mutate(),
    reset: () => reset.mutate(),
    isSaving: save.isPending || reset.isPending,
    error: errorText(save.error ?? reset.error),
  };
}
