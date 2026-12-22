import type { ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import type { TenantAppListItemDto } from "@/services/tenant-app/types";

/** `GET /tenancy/admin/tenants/{tenantId}/apps`, `tenant:view`. */
export async function listTenantApps(tenantId: string): Promise<TenantAppListItemDto[]> {
  const response = await httpClient.get<ApiResponse<TenantAppListItemDto[]>>(
    `/tenancy/admin/tenants/${tenantId}/apps`,
  );
  return unwrapApiResponse(response);
}
