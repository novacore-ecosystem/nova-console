import type { ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";

/**
 * Permission scope of one tenant app grant. Backs `GET/PUT /tenancy/admin/tenant-apps/{id}/permissions`
 * and `PUT /tenancy/admin/tenant-apps/{id}/permission-boundary` (`tenant-service:tenants:view` / `:assign-permission`).
 * The id is the tenant app grant id, not the tenant id.
 */

const BASE_PATH = "/tenancy/admin/tenant-apps";

export interface TenantAppPermissionScopeDto {
  permissionKeys: string[];
  boundaryEnabled: boolean;
  version: number;
}

export async function getTenantAppPermissionScope(tenantAppId: string): Promise<TenantAppPermissionScopeDto> {
  const response = await httpClient.get<ApiResponse<TenantAppPermissionScopeDto>>(
    `${BASE_PATH}/${tenantAppId}/permissions`,
  );
  return unwrapApiResponse(response);
}

/**
 * Applies an explicit `{ grant, revoke }` delta - matches
 * `@novacore-ecosystem/frontend-next-shadcn`'s `PermissionAssignmentService.assignPermissions` contract.
 */
export async function mutateTenantAppPermissionScope(
  tenantAppId: string,
  { grant, revoke }: { grant: string[]; revoke: string[] },
): Promise<void> {
  const response = await httpClient.put<ApiResponse<object>>(`${BASE_PATH}/${tenantAppId}/permissions`, {
    grant,
    revoke,
  });
  unwrapApiResponse(response);
}

/** Whether the scope is enforced at all; off by default, so an app grant is unrestricted until Root enables it */
export async function setTenantAppPermissionBoundaryEnabled(tenantAppId: string, enabled: boolean): Promise<void> {
  const response = await httpClient.put<ApiResponse<object>>(`${BASE_PATH}/${tenantAppId}/permission-boundary`, {
    enabled,
  });
  unwrapApiResponse(response);
}
