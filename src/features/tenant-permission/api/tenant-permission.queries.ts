"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { getTenantAppPermissionScope, setTenantAppPermissionBoundaryEnabled } from "@/services/tenant-permission";

export const tenantPermissionKeys = {
  all: ["tenant-app-permission-scope"] as const,
  scope: (tenantAppId: string) => [...tenantPermissionKeys.all, tenantAppId] as const,
};

/** Scope and boundary switch of one tenant app grant; disabled until an app is picked */
export function useTenantAppPermissionScopeQuery(tenantAppId: string | null) {
  return useQuery({
    queryKey: tenantPermissionKeys.scope(tenantAppId ?? ""),
    queryFn: () => getTenantAppPermissionScope(tenantAppId as string),
    enabled: tenantAppId !== null,
  });
}

export function useSetTenantAppPermissionBoundaryMutation(tenantAppId: string | null) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (enabled: boolean) => setTenantAppPermissionBoundaryEnabled(tenantAppId as string, enabled),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: tenantPermissionKeys.scope(tenantAppId ?? "") });
    },
  });
}
