import type { ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";

/** `PUT /tenancy/admin/tenant-apps/{id}/note`, `tenant-service:tenants:update`. Up to 500 characters; blank clears it. */
export async function setTenantAppNote(tenantAppId: string, note: string | null): Promise<void> {
  const response = await httpClient.put<ApiResponse<string>>(`/tenancy/admin/tenant-apps/${tenantAppId}/note`, { note });
  unwrapApiResponse(response);
}
