"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { usePermissionCheck } from "@/features/auth";
import { Permissions } from "@/shared/authorization/permissions";
import { listTenantApps, setTenantAppStatus, type TenantAppStatus } from "@/services/tenant-app";

/** Not cached across tab switches: every mount reads the server again */
export function useTenantAppsPanel(tenantId: string) {
  const queryClient = useQueryClient();
  const check = usePermissionCheck();
  const canLink = check(Permissions.Tenant.Create);
  const canChangeStatus = check(Permissions.Tenant.Update);
  const [isLinkOpen, setLinkOpen] = useState(false);
  const key = ["tenant-apps", tenantId];

  const query = useQuery({
    queryKey: key,
    queryFn: () => listTenantApps(tenantId),
    gcTime: 0,
    staleTime: 0,
  });

  const statusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: TenantAppStatus }) => setTenantAppStatus(id, status),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: key }),
  });

  return {
    apps: query.data ?? [],
    canLink,
    canChangeStatus,
    isLinkOpen,
    onOpenLink: () => setLinkOpen(true),
    onLinkOpenChange: setLinkOpen,
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: query.refetch,
    setStatus: (id: string, status: TenantAppStatus) => statusMutation.mutate({ id, status }),
    isChanging: statusMutation.isPending,
  };
}
