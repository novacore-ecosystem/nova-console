import type { ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import { BASE_PATH } from "@/services/app/_base";
import type { AppDetailDto } from "@/services/app/types";

/** `GET /tenancy/admin/apps/{id}`, `app:view`. */
export async function getApp(id: string): Promise<AppDetailDto> {
  const response = await httpClient.get<ApiResponse<AppDetailDto>>(`${BASE_PATH}/${id}`);
  return unwrapApiResponse(response);
}
