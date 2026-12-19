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
