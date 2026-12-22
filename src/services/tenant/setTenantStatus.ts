import type { ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import { BASE_PATH } from "./_base";
import type { TenantStatus } from "./types";

/** `PUT /tenancy/admin/tenants/{id}/status`, `tenant-service:tenants:manage`. */
export async function setTenantStatus(id: string, status: TenantStatus): Promise<void> {
  const response = await httpClient.put<ApiResponse<string>>(`${BASE_PATH}/${id}/status`, { status });
  unwrapApiResponse(response);
}
