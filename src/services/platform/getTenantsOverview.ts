import type { ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import type { TenantsOverviewDto } from "./types";

/** `GET /tenancy/admin/tenants/overview` through the gateway, `tenant-service:tenants:view`. */
export async function getTenantsOverview(): Promise<TenantsOverviewDto> {
  const response = await httpClient.get<ApiResponse<TenantsOverviewDto>>("/tenancy/admin/tenants/overview");
  return unwrapApiResponse(response);
}
