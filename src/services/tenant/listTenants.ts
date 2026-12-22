import type { ApiResponse, PaginatedResult } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";
import { BASE_PATH } from "@/services/tenant/_base";
import type { TenantStatus, TenantSummaryDto } from "@/services/tenant/types";

export interface ListTenantsParams {
  search?: string;
  page: number;
  pageSize: number;
}

type TenantListItem = Omit<TenantSummaryDto, "isActive">;

/** `GET /tenancy/admin/tenants?search&page&pageSize`, `tenant:view`. Search + pagination happen server-side. */
export async function listTenants(params: ListTenantsParams): Promise<PaginatedResult<TenantSummaryDto>> {
  const response = await httpClient.get<ApiResponse<PaginatedResult<TenantListItem>>>(BASE_PATH, {
    query: { search: params.search || undefined, page: params.page, pageSize: params.pageSize },
  });
  const result = unwrapApiResponse(response);
  return { ...result, items: result.items.map((item) => ({ ...item, isActive: isActive(item.status) })) };
}

export function isActive(status: TenantStatus): boolean {
  return status === "Active";
}
