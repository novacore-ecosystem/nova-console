import type { ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import { BASE_PATH } from "./_base";
import type { AppDetailDto } from "./types";

/** `GET /tenancy/admin/apps/{id}`, `tenant-service:apps:view`. */
export async function getApp(id: string): Promise<AppDetailDto> {
  const response = await httpClient.get<ApiResponse<AppDetailDto>>(`${BASE_PATH}/${id}`);
  return unwrapApiResponse(response);
}
