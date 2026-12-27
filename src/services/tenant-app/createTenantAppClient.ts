import type { ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";

/** `POST /tenancy/admin/tenant-apps/{id}/clients`, `tenant-service:tenants:create-client`. Returns the id and public key of the new client. */
export async function createTenantAppClient(
  tenantAppId: string,
  name: string,
  expiresAt: string | null = null,
): Promise<{ id: string; publicKey: string }> {
  const response = await httpClient.post<ApiResponse<{ id: string; publicKey: string }>>(
    `/tenancy/admin/tenant-apps/${tenantAppId}/clients`,
    { name, expiresAt },
  );
  return unwrapApiResponse(response);
}
