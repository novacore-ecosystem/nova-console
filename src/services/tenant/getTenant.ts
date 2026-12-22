import type { ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import { BASE_PATH } from "./_base";
import { isActive } from "./listTenants";
import type { TenantDetailDto } from "./types";

/** `GET /tenancy/admin/tenants/{id}`, `tenant-service:tenants:view`. */
export async function getTenant(id: string): Promise<TenantDetailDto> {
  const response = await httpClient.get<ApiResponse<Omit<TenantDetailDto, "isActive">>>(`${BASE_PATH}/${id}`);
  const tenant = unwrapApiResponse(response);
  return { ...tenant, isActive: isActive(tenant.status) };
}
