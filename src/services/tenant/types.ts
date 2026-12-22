export type TenantStatus = "Active" | "Suspended" | "Disabled";

/** Mirrors Tenancy's `TenantListItemDto`; `isActive` is derived from `status` for list filters. */
export interface TenantSummaryDto {
  id: string;
  code: string;
  name: string;
  status: TenantStatus;
  isActive: boolean;
  createdAt: string;
}

/** Mirrors Tenancy's `TenantDetailDto`. */
export interface TenantDetailDto {
  id: string;
  code: string;
  name: string;
  logoUrl: string | null;
  faviconUrl: string | null;
  status: TenantStatus;
  isActive: boolean;
  version: number;
  createdAt: string;
  updatedAt: string;
}

/** Mirrors Tenancy's `SetTenantConnectionRequest`. */
export interface SetTenantConnectionInput {
  serviceCode: string;
  name: string;
  provider: "PostgreSql";
  connectionString: string;
}

export type ConnectionCheckStatus = "Succeeded" | "Failed";

/** Mirrors Tenancy's `ConnectionCheckResultDto`. */
export interface ConnectionCheckResultDto {
  status: ConnectionCheckStatus;
  checkedAt: string;
  error: string | null;
}

/** Mirrors Tenancy's `TenantConnectionDto`; the connection string is masked. */
export interface TenantConnectionDto {
  serviceCode: string;
  name: string;
  provider: string;
  maskedValue: string;
  lastCheckStatus: ConnectionCheckStatus | null;
  lastCheckedAt: string | null;
  lastCheckError: string | null;
}
