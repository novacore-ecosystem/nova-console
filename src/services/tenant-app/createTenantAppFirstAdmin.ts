import type { ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";

/** `POST /tenancy/admin/tenant-apps/{id}/first-admin`, `tenant-service:tenants:manage`. Seeds the app roles, then invites the admin by email; returns the account id. */
export async function createTenantAppFirstAdmin(
  tenantAppId: string,
  request: { email: string; name: string },
): Promise<string> {
  const response = await httpClient.post<ApiResponse<string>>(
    `/tenancy/admin/tenant-apps/${tenantAppId}/first-admin`,
    request,
  );
  return unwrapApiResponse(response);
}
