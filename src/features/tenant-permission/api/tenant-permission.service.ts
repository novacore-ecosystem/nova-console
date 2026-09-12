import { getTenantPermissionScope, getTenantPermissionBoundaryEnabled } from "@/services/tenant-permission";

/**
 * Read-only — writes now go through `tenantPermissionAssignmentService`
 * (`tenant-permission-assignment.service.ts`), the shared Access Control module's
 * `PermissionAssignmentService` adapter, which owns the explicit grant/revoke contract. This keeps
 * `useTenantPermissionScopeQuery` (still used by `PermissionScopePanel`'s read-only summary) working
 * without a parallel, less-safe write path living alongside it.
 */
export const tenantPermissionService = {
  async getScope(tenantId: string): Promise<string[]> {
    return getTenantPermissionScope(tenantId);
  },
  async getBoundaryEnabled(tenantId: string): Promise<boolean> {
    return getTenantPermissionBoundaryEnabled(tenantId);
  },
};
