"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { usePermissionCheck } from "@/features/auth";
import { Permissions } from "@/shared/authorization/permissions";
import { listTenantAppClients, revokeTenantAppClient } from "@/services/tenant-app";

export function useTenantAppClientsPanel(tenantAppId: string) {
  const queryClient = useQueryClient();
  const check = usePermissionCheck();
  const canAdd = check(Permissions.Tenant.CreateClient);
  const canRevoke = check(Permissions.Tenant.RevokeClient);
  const key = ["tenant-app-clients", tenantAppId];
  const [isAdding, setIsAdding] = useState(false);
  const [revokingId, setRevokingId] = useState<string | null>(null);

  const query = useQuery({
    queryKey: key,
    queryFn: () => listTenantAppClients(tenantAppId),
  });

  const revokeMutation = useMutation({
    mutationFn: (clientId: string) => revokeTenantAppClient(clientId),
    onSuccess: () => {
      setRevokingId(null);
      queryClient.invalidateQueries({ queryKey: key });
    },
  });

  return {
    clients: query.data ?? [],
    canAdd,
    canRevoke,
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: query.refetch,
    isAdding,
    onAdd: () => setIsAdding(true),
    onCloseAdd: () => setIsAdding(false),
    revokingId,
    onAskRevoke: setRevokingId,
    onCancelRevoke: () => setRevokingId(null),
    onConfirmRevoke: () => {
      if (revokingId) revokeMutation.mutate(revokingId);
    },
    isRevoking: revokeMutation.isPending,
    onCopy: (publicKey: string) => navigator.clipboard.writeText(publicKey),
  };
}
