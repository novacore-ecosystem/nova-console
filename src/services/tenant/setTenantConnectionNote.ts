import type { ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import { BASE_PATH } from "./_base";

/** `PUT /tenancy/admin/tenants/{id}/connections/note`, `tenant-service:tenants:update-connections`. Changes only the note, up to 500 characters; blank clears it. */
export async function setTenantConnectionNote(
  tenantId: string,
  serviceCode: string,
  name: string,
  note: string | null,
): Promise<void> {
  const response = await httpClient.put<ApiResponse<string>>(`${BASE_PATH}/${tenantId}/connections/note`, {
    serviceCode,
    name,
    note,
  });
  unwrapApiResponse(response);
}
