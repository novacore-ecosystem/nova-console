"use client";

import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { usePermissionCheck } from "@/features/auth";
import { Permissions } from "@/shared/authorization/permissions";
import { getTenantQuota, patchTenantQuota, resetTenantQuota } from "@/services/storage-quota";
import { useErrorText } from "@/shared/i18n";

/** Not cached across tab switches: every mount reads the server again */
export function useTenantStoragePanel(tenantId: string) {
  const errorText = useErrorText();
  const queryClient = useQueryClient();
  const key = ["tenant-quota", tenantId];

  const query = useQuery({ queryKey: key, queryFn: () => getTenantQuota(tenantId), gcTime: 0, staleTime: 0 });
  const quota = query.data;
  const canEdit = usePermissionCheck()(Permissions.Tenant.Update);
  const [isEditing, setEditing] = useState(false);

  const [quotaBytes, setQuotaBytes] = useState<number | null>(null);
  const [maxFileBytes, setMaxFileBytes] = useState<number | null>(null);

  useEffect(() => {
    if (!quota) return;

    setQuotaBytes(quota.quotaBytes);
    setMaxFileBytes(quota.maxFileSizeBytes);
  }, [quota]);

  const save = useMutation({
    mutationFn: () =>
      patchTenantQuota(tenantId, {
        quotaBytes,
        maxFileSizeBytes: maxFileBytes,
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

  const isComplete = quotaBytes !== null && maxFileBytes !== null;
  const isValid = isComplete && maxFileBytes <= quotaBytes;
  const isDirty =
    !!quota &&
    (quotaBytes !== quota.quotaBytes || maxFileBytes !== quota.maxFileSizeBytes);
  const usedPercent = quota?.quotaBytes
    ? Math.min(100, (quota.usedBytes / quota.quotaBytes) * 100)
    : 0;
  const isBelowUsed =
    !!quota && quotaBytes !== null && quotaBytes < quota.usedBytes;

  return {
    quota,
    canEdit,
    isEditing,
    onToggleEdit: () => {
      // Leaving edit mode drops what was not saved
      if (isEditing && quota) {
        setQuotaBytes(quota.quotaBytes);
        setMaxFileBytes(quota.maxFileSizeBytes);
      }
      setEditing(!isEditing);
    },
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: query.refetch,
    quotaBytes,
    setQuotaBytes,
    maxFileBytes,
    setMaxFileBytes,
    usedPercent,
    isBelowUsed,
    isValid,
    isDirty,
    save: () => save.mutate(),
    reset: () => reset.mutate(),
    isSaving: save.isPending || reset.isPending,
    error: errorText(save.error ?? reset.error),
  };
}
