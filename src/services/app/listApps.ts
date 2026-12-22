import type { ApiResponse, PaginatedResult } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import { BASE_PATH } from "@/services/app/_base";
import type { AppSummaryDto } from "@/services/app/types";

export interface ListAppsParams {
  search?: string;
  page: number;
  pageSize: number;
}

/** `GET /tenancy/admin/apps`, `app:view`. The service returns every app, so search and paging happen here. */
export async function listApps(params: ListAppsParams): Promise<PaginatedResult<AppSummaryDto>> {
  const response = await httpClient.get<ApiResponse<AppSummaryDto[]>>(BASE_PATH);
  const apps = unwrapApiResponse(response);

  const term = params.search?.trim().toLowerCase();
  const matches = term
    ? apps.filter((app) => app.name.toLowerCase().includes(term) || app.code.toLowerCase().includes(term))
    : apps;

  const start = (params.page - 1) * params.pageSize;
  const items = matches.slice(start, start + params.pageSize);

  return {
    items,
    pageNumber: params.page,
    pageSize: params.pageSize,
    totalCount: matches.length,
    totalPages: Math.max(1, Math.ceil(matches.length / params.pageSize)),
    hasPreviousPage: params.page > 1,
    hasNextPage: start + params.pageSize < matches.length,
  } as PaginatedResult<AppSummaryDto>;
}
