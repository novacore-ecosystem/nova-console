import type { ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import type { TenantAppAdminDto } from "./types";

/** `GET /tenancy/admin/tenant-apps/{id}/admins`, `tenant-service:tenants:manage` */
export async function listTenantAppAdmins(tenantAppId: string): Promise<TenantAppAdminDto[]> {
  const response = await httpClient.get<ApiResponse<TenantAppAdminDto[]>>(
    `/tenancy/admin/tenant-apps/${tenantAppId}/admins`,
  );
  return unwrapApiResponse(response);
}
