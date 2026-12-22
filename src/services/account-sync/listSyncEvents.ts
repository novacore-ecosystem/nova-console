import type { ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import type { SyncEventDto } from "./types";

/** `GET /accounts/admin/tenants/{id}/sync-events` through the gateway, root only. Empty when the service has none. */
export async function listSyncEvents(tenantId: string): Promise<SyncEventDto[]> {
  const response = await httpClient.get<ApiResponse<SyncEventDto[]>>(
    `/accounts/admin/tenants/${tenantId}/sync-events`,
  );
  return unwrapApiResponse(response);
}
