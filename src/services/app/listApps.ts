import type { ApiResponse, PaginatedResult } from "@novacore/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import { BASE_PATH } from "@/services/app/_base";
import type { AppSummaryDto } from "@/services/app/types";

export interface ListAppsParams {
  search?: string;
  page: number;
  pageSize: number;
}

/** `GET /auth/apps?search&page&pageSize` — real endpoint, `app:view`. Search + pagination happen server-side. */
export async function listApps(params: ListAppsParams): Promise<PaginatedResult<AppSummaryDto>> {
  const response = await httpClient.get<ApiResponse<PaginatedResult<AppSummaryDto>>>(BASE_PATH, {
    query: { search: params.search || undefined, page: params.page, pageSize: params.pageSize },
  });
  return unwrapApiResponse(response);
}
