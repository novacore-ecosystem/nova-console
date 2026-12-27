import type { ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";

/** `PUT /tenancy/admin/tenant-app-clients/{id}/revoke`, `tenant-service:tenants:revoke-client`. A revoked key is replaced, never reactivated. */
export async function revokeTenantAppClient(clientId: string): Promise<void> {
  const response = await httpClient.put<ApiResponse<unknown>>(`/tenancy/admin/tenant-app-clients/${clientId}/revoke`);
  unwrapApiResponse(response);
}
