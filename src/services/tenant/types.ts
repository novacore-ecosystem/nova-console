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
  /** A full connection string, or send `parts` instead */
  connectionString?: string;
  /** Joined on the server; a missing password keeps the stored one */
  parts?: ConnectionPartsInput;
}

/** Parts of a connection sent to the server */
export interface ConnectionPartsInput {
  host: string;
  port?: number;
  database: string;
  username?: string;
  password?: string;
  options?: Record<string, string>;
}

/** Parts of a stored connection; the password is masked */
export interface ConnectionPartsDto {
  host: string | null;
  port: number | null;
  database: string | null;
  username: string | null;
  maskedPassword: string | null;
  options: Record<string, string>;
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
  parts: ConnectionPartsDto | null;
  note: string | null;
  lastCheckStatus: ConnectionCheckStatus | null;
  lastCheckedAt: string | null;
  lastCheckError: string | null;
}
