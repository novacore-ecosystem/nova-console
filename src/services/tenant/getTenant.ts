import type { ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import { BASE_PATH } from "@/services/tenant/_base";
import { isActive } from "@/services/tenant/listTenants";
import type { TenantDetailDto } from "@/services/tenant/types";

/** `GET /tenancy/admin/tenants/{id}`, `tenant:view`. */
export async function getTenant(id: string): Promise<TenantDetailDto> {
  const response = await httpClient.get<ApiResponse<Omit<TenantDetailDto, "isActive">>>(`${BASE_PATH}/${id}`);
  const tenant = unwrapApiResponse(response);
  return { ...tenant, isActive: isActive(tenant.status) };
}
