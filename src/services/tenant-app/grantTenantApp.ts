import type { ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";

/** `POST /tenancy/admin/tenants/{tenantId}/apps`, `tenant-service:tenants:manage`. Returns the id of the tenant app. */
export async function grantTenantApp(
  tenantId: string,
  appId: string,
  expiresAt: string | null = null,
): Promise<string> {
  const response = await httpClient.post<ApiResponse<string>>(`/tenancy/admin/tenants/${tenantId}/apps`, {
    appId,
    expiresAt,
  });
  return unwrapApiResponse(response);
}
