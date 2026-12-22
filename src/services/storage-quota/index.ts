import type { ApiResponse } from "@novacore-ecosystem/frontend-foundation";

import { httpClient, unwrapApiResponse } from "@/shared/lib/api/client";

/** Mirrors Storage's `QuotaConfigurationDto`. */
export interface QuotaConfigurationDto {
  tenantId: string;
  appId: string | null;
  quotaBytes: number;
  maxFileSizeBytes: number;
  isDefault: boolean;
  usedBytes: number;
}

export interface PatchQuotaInput {
  quotaBytes?: number | null;
  maxFileSizeBytes?: number | null;
}

const path = (tenantId: string) => `/storage/admin/storage/tenants/${tenantId}/quota`;

/** `GET .../quota`, `storage.usage.read` + `storage.cross-tenant`. */
export async function getTenantQuota(tenantId: string): Promise<QuotaConfigurationDto> {
  const response = await httpClient.get<ApiResponse<QuotaConfigurationDto>>(path(tenantId));
  return unwrapApiResponse(response);
}

/** `PATCH .../quota`, `storage.quota.manage`. A missing field keeps the stored value. */
export async function patchTenantQuota(tenantId: string, input: PatchQuotaInput): Promise<void> {
  const response = await httpClient.patch<ApiResponse<string>>(path(tenantId), input);
  unwrapApiResponse(response);
}

/** `DELETE .../quota`, `storage.quota.manage`. Back to the platform defaults. */
export async function resetTenantQuota(tenantId: string): Promise<void> {
  const response = await httpClient.delete<ApiResponse<unknown>>(path(tenantId));
  unwrapApiResponse(response);
}
