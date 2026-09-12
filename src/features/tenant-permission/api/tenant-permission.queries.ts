"use client";

import { useQuery } from "@tanstack/react-query";

import { tenantPermissionService } from "@/features/tenant-permission/api/tenant-permission.service";

export const tenantPermissionKeys = {
  all: ["tenant-permission-scope"] as const,
  scope: (tenantId: string) => [...tenantPermissionKeys.all, tenantId] as const,
};

/** Backs `PermissionScopePanel`'s read-only summary. Writes happen via `PermissionAssignment` directly against `tenantPermissionAssignmentService` — see `TenantPermissionPage`'s `onSaved`, which invalidates this query key so the summary panel stays in sync. */
export function useTenantPermissionScopeQuery(tenantId: string) {
  return useQuery({
    queryKey: tenantPermissionKeys.scope(tenantId),
    queryFn: () => tenantPermissionService.getScope(tenantId),
  });
}
