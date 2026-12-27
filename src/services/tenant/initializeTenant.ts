import type { ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import { BASE_PATH } from "./_base";

/** `POST /tenancy/admin/tenants/{id}/initialize`, `tenant-service:tenants:initialize`. 409 unless every connection check succeeded. */
export async function initializeTenant(tenantId: string): Promise<void> {
  const response = await httpClient.post<ApiResponse<string>>(
    `${BASE_PATH}/${tenantId}/initialize`,
    {},
  );
  unwrapApiResponse(response);
}
