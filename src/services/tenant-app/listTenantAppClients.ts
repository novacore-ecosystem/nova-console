import type { ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import type { TenantAppClientListItemDto } from "./types";

/** `GET /tenancy/admin/tenant-apps/{id}/clients`, `tenant-service:tenants:view`. Public keys only. */
export async function listTenantAppClients(tenantAppId: string): Promise<TenantAppClientListItemDto[]> {
  const response = await httpClient.get<ApiResponse<TenantAppClientListItemDto[]>>(
    `/tenancy/admin/tenant-apps/${tenantAppId}/clients`,
  );
  return unwrapApiResponse(response);
}
