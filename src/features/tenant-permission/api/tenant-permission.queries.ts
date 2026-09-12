"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { tenantPermissionService } from "@/features/tenant-permission/api/tenant-permission.service";
import { setTenantPermissionBoundaryEnabled } from "@/services/tenant-permission";

export const tenantPermissionKeys = {
  all: ["tenant-permission-scope"] as const,
  scope: (tenantId: string) => [...tenantPermissionKeys.all, tenantId] as const,
  boundaryEnabled: (tenantId: string) => [...tenantPermissionKeys.all, "boundary-enabled", tenantId] as const,
};

/** Backs `PermissionScopePanel`'s read-only summary. Writes happen via `PermissionAssignment` directly against `tenantPermissionAssignmentService` — see `TenantPermissionPage`'s `onSaved`, which invalidates this query key so the summary panel stays in sync. */
export function useTenantPermissionScopeQuery(tenantId: string) {
  return useQuery({
    queryKey: tenantPermissionKeys.scope(tenantId),
    queryFn: () => tenantPermissionService.getScope(tenantId),
  });
}

/** Whether the tenant's boundary is currently enforced (`TenantMetadata.PermissionBoundaryEnabled`
 * backend-side) — while disabled, the granted scope above is stored but not yet enforced against
 * the tenant's own Role/User grants. */
export function useTenantPermissionBoundaryEnabledQuery(tenantId: string) {
  return useQuery({
    queryKey: tenantPermissionKeys.boundaryEnabled(tenantId),
    queryFn: () => tenantPermissionService.getBoundaryEnabled(tenantId),
  });
}

export function useSetTenantPermissionBoundaryEnabledMutation(tenantId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (enabled: boolean) => setTenantPermissionBoundaryEnabled(tenantId, enabled),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: tenantPermissionKeys.boundaryEnabled(tenantId) });
    },
  });
}
