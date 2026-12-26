"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { usePermissionCheck } from "@/features/auth";
import { Permissions } from "@/shared/authorization/permissions";
import { createTenantAppClient, listTenantAppClients, revokeTenantAppClient } from "@/services/tenant-app";

export function useTenantAppClientsPanel(tenantAppId: string) {
  const queryClient = useQueryClient();
  const canManage = usePermissionCheck()(Permissions.Tenant.Manage);
  const key = ["tenant-app-clients", tenantAppId];
  const [name, setName] = useState("");
  const [revokingId, setRevokingId] = useState<string | null>(null);

  const query = useQuery({
    queryKey: key,
    queryFn: () => listTenantAppClients(tenantAppId),
  });

  const createMutation = useMutation({
    mutationFn: () => createTenantAppClient(tenantAppId, name.trim()),
    onSuccess: () => {
      setName("");
      queryClient.invalidateQueries({ queryKey: key });
    },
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
    canManage,
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: query.refetch,
    name,
    onNameChange: setName,
    canCreate: name.trim().length > 0 && !createMutation.isPending,
    isCreating: createMutation.isPending,
    isCreateError: createMutation.isError,
    onCreate: () => createMutation.mutate(),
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
