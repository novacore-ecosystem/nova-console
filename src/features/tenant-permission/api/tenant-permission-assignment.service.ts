import type { AccessControlServices } from "@novacore-ecosystem/frontend-next-shadcn";

import { getTenantPermissionScope, mutateTenantPermissionScope } from "@/services/tenant-permission";

/**
 * The `PermissionAssignmentService` half of `AccessControlServices` — the only piece nova-console
 * actually needs from the shared Access Control module (`@novacore-ecosystem/frontend-next-shadcn`). Backs
 * `<PermissionAssignment subjectType="tenant" subjectId={tenantId}>` on `TenantPermissionPage`.
 *
 * nova-console has no Role/Position/User domain of its own (Root manages Tenants, not a tenant's
 * internal org chart), so `roles`/`positions`/`roleAssignments` are deliberately never implemented —
 * `AccessControlProvider` accepts a partial `services` bundle for exactly this reason (see
 * `@novacore-ecosystem/frontend-next-shadcn/docs/access-control.md`'s "Provider setup" section).
 *
 * `subjectType` is always `"tenant"` here in practice — this adapter ignores it rather than
 * asserting, since `PermissionAssignmentService`'s contract is generic across subject types and this
 * app only ever mounts one `AccessControlProvider` for the one subject type it has.
 */
export const tenantPermissionAssignmentService: AccessControlServices["assignments"] = {
  async getAssignedPermissions(_subjectType, subjectId) {
    const permissionIds = await getTenantPermissionScope(subjectId);
    return { permissionIds };
  },
  async assignPermissions(_subjectType, subjectId, mutation) {
    await mutateTenantPermissionScope(subjectId, mutation);
  },
};
