import type { ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import { BASE_PATH } from "./_base";
import type { SetTenantConnectionInput } from "./types";

/** `PUT /tenancy/admin/tenants/{id}/connections`, `tenant-service:tenants:update-connections`. The connection string is write-only. */
export async function setTenantConnection(
  tenantId: string,
  input: SetTenantConnectionInput,
): Promise<void> {
  const response = await httpClient.put<ApiResponse<string>>(
    `${BASE_PATH}/${tenantId}/connections`,
    input,
  );
  unwrapApiResponse(response);
}
