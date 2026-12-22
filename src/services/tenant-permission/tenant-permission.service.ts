import type { ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import { BASE_PATH } from "@/services/tenant/_base";

/**
 * Real backend adapter for the tenant permission boundary - replaces
 * `tenant-permission.dev-adapter.ts`. Backs `GET/PUT /auth/tenants/{id}/permissions`
 * (`tenant-service:tenants:view`/`tenant-service:tenants:manage`) added alongside `AccountAuthorizationGuard.
 * EnsureWithinTenantBoundary` on the Auth service - see that service's
 * `Auth.Application/Features/Tenants/{Queries/GetTenantPermissions,Commands/AssignTenantPermissions}`.
 */

interface TenantPermissionsResponseDto {
  permissionKeys: string[];
  boundaryEnabled: boolean;
}

export async function getTenantPermissionScope(tenantId: string): Promise<string[]> {
  const response = await httpClient.get<ApiResponse<TenantPermissionsResponseDto>>(
    `${BASE_PATH}/${tenantId}/permissions`,
  );
  return unwrapApiResponse(response).permissionKeys;
}

export async function getTenantPermissionBoundaryEnabled(tenantId: string): Promise<boolean> {
  const response = await httpClient.get<ApiResponse<TenantPermissionsResponseDto>>(
    `${BASE_PATH}/${tenantId}/permissions`,
  );
  return unwrapApiResponse(response).boundaryEnabled;
}

/**
 * Applies an explicit `{ grant, revoke }` delta - matches
 * `@novacore-ecosystem/frontend-next-shadcn`'s `PermissionAssignmentService.assignPermissions` contract
 * exactly (see its docs' "Grant/revoke semantics" section).
 */
export async function mutateTenantPermissionScope(
  tenantId: string,
  { grant, revoke }: { grant: string[]; revoke: string[] },
): Promise<void> {
  const response = await httpClient.put<ApiResponse<object>>(`${BASE_PATH}/${tenantId}/permissions`, {
    grant,
    revoke,
  });
  unwrapApiResponse(response);
}

/** ROOT's own opt-in switch for whether the tenant boundary is enforced at all - see
 * TenantMetadata.PermissionBoundaryEnabled. Defaults false backend-side, so a tenant is
 * unrestricted until ROOT explicitly enables enforcement here. */
export async function setTenantPermissionBoundaryEnabled(tenantId: string, enabled: boolean): Promise<void> {
  const response = await httpClient.put<ApiResponse<object>>(`${BASE_PATH}/${tenantId}/permission-boundary`, {
    enabled,
  });
  unwrapApiResponse(response);
}
