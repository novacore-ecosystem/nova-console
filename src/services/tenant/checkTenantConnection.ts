import type { ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import { BASE_PATH } from "./_base";
import type { ConnectionCheckResultDto } from "./types";

/** `POST /tenancy/admin/tenants/{id}/connections/check`, `tenant-service:tenants:manage`. Opens a real connection. */
export async function checkTenantConnection(
  tenantId: string,
  serviceCode: string,
  name: string,
): Promise<ConnectionCheckResultDto> {
  const response = await httpClient.post<ApiResponse<ConnectionCheckResultDto>>(
    `${BASE_PATH}/${tenantId}/connections/check`,
    { serviceCode, name },
  );
  return unwrapApiResponse(response);
}
