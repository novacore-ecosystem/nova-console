import type { ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import type { TenantAppStatus } from "@/services/tenant-app/types";

/** `PUT /tenancy/admin/tenant-apps/{id}/status`, `tenant:manage`. */
export async function setTenantAppStatus(
  id: string,
  status: TenantAppStatus,
  expiresAt: string | null = null,
): Promise<void> {
  const response = await httpClient.put<ApiResponse<unknown>>(`/tenancy/admin/tenant-apps/${id}/status`, {
    status,
    expiresAt,
  });
  unwrapApiResponse(response);
}
