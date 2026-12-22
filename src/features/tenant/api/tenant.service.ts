import type { PaginatedResult } from "@novacore-ecosystem/frontend-foundation";

import {
  createTenant,
  getTenant,
  listTenants,
  setTenantStatus,
  updateTenant,
  type CreateTenantInput,
  type ListTenantsParams,
  type TenantDetailDto,
  type TenantStatus,
  type TenantSummaryDto,
  type UpdateTenantInput,
} from "@/services/tenant";

export const tenantService = {
  async list(params: ListTenantsParams): Promise<PaginatedResult<TenantSummaryDto>> {
    return listTenants(params);
  },
  async getById(id: string): Promise<TenantDetailDto> {
    return getTenant(id);
  },
  async create(input: CreateTenantInput): Promise<string> {
    return createTenant(input);
  },
  async update(id: string, input: UpdateTenantInput): Promise<void> {
    return updateTenant(id, input);
  },
  async setStatus(id: string, status: TenantStatus): Promise<void> {
    return setTenantStatus(id, status);
  },
};
