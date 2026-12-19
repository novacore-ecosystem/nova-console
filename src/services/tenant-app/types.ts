export type TenantAppStatus = "Active" | "Suspended" | "Revoked";

/** Mirrors Tenancy's `TenantAppListItemDto`. */
export interface TenantAppListItemDto {
  id: string;
  appId: string;
  appCode: string;
  appName: string;
  status: TenantAppStatus;
  expiresAt: string | null;
  revision: number;
}
