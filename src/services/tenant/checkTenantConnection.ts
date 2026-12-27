import type { ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import { BASE_PATH } from "./_base";
import type { ConnectionCheckResultDto, ConnectionPartsInput } from "./types";

/**
 * `POST /tenancy/admin/tenants/{id}/connections/check`, `tenant-service:tenants:update-connections`. Opens a real connection.
 * With `parts` it tests those values and saves nothing (a missing password falls back to the stored one);
 * without them it tests the saved connection and records the result on it.
 */
export async function checkTenantConnection(
  tenantId: string,
  serviceCode: string,
  name: string,
  parts?: ConnectionPartsInput,
): Promise<ConnectionCheckResultDto> {
  const response = await httpClient.post<ApiResponse<ConnectionCheckResultDto>>(
    `${BASE_PATH}/${tenantId}/connections/check`,
    { serviceCode, name, parts },
  );
  return unwrapApiResponse(response);
}
