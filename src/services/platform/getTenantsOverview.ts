import type { ApiResponse } from "@novacore/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import type { TenantsOverviewDto } from "@/services/platform/types";

/** `GET /tenancy/admin/tenants/overview` through the gateway, `tenant:view`. */
export async function getTenantsOverview(): Promise<TenantsOverviewDto> {
  const response = await httpClient.get<ApiResponse<TenantsOverviewDto>>("/tenancy/admin/tenants/overview");
  return unwrapApiResponse(response);
}
