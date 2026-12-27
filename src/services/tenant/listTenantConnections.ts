import type { ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import { BASE_PATH } from "./_base";
import type { TenantConnectionDto } from "./types";

/** `GET /tenancy/admin/tenants/{id}/connections`, `tenant-service:tenants:view-connections`. Values come back masked. */
export async function listTenantConnections(tenantId: string): Promise<TenantConnectionDto[]> {
  const response = await httpClient.get<ApiResponse<TenantConnectionDto[]>>(
    `${BASE_PATH}/${tenantId}/connections`,
  );
  return unwrapApiResponse(response);
}
