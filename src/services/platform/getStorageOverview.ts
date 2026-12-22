import type { ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import type { StoragePlatformOverviewDto } from "@/services/platform/types";

/** `GET /storage/admin/storage/overview` through the gateway, `storage.usage.read` + `storage.cross-tenant`. */
export async function getStorageOverview(): Promise<StoragePlatformOverviewDto> {
  const response = await httpClient.get<ApiResponse<StoragePlatformOverviewDto>>("/storage/admin/storage/overview");
  return unwrapApiResponse(response);
}
