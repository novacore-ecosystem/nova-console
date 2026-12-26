import type { AccessControlServices } from "@novacore-ecosystem/frontend-next-shadcn";

import { getTenantAppPermissionScope, mutateTenantAppPermissionScope } from "@/services/tenant-permission";

/**
 * The `PermissionAssignmentService` half of `AccessControlServices` - the only piece nova-console
 * needs from the shared Access Control module. The subject id is the tenant app grant id, so the
 * subject type is ignored: this app mounts one provider for the one subject it has.
 */
export const tenantPermissionAssignmentService: AccessControlServices["assignments"] = {
  async getAssignedPermissions(_subjectType, subjectId) {
    const scope = await getTenantAppPermissionScope(subjectId);
    return { permissionIds: scope.permissionKeys };
  },
  async assignPermissions(_subjectType, subjectId, mutation) {
    await mutateTenantAppPermissionScope(subjectId, mutation);
  },
};
