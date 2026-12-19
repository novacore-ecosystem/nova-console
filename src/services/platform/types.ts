export interface TenantStorageDto {
  tenantId: string;
  quotaBytes: number;
  usedBytes: number;
  isDefault: boolean;
}

export interface StoragePlatformOverviewDto {
  platformCapacityBytes: number;
  defaultQuotaBytes: number;
  defaultMaxFileSizeBytes: number;
  allocatedBytes: number;
  usedBytes: number;
  reservedBytes: number;
  tenants: TenantStorageDto[];
}

export interface TenantAppCountDto {
  tenantId: string;
  code: string;
  name: string;
  status: "Active" | "Suspended" | "Disabled";
  activeApps: number;
}

export interface AppUsageDto {
  appId: string;
  code: string;
  name: string;
  activeTenants: number;
}

export interface TenantsOverviewDto {
  totalTenants: number;
  activeTenants: number;
  suspendedTenants: number;
  disabledTenants: number;
  activeTenantApps: number;
  tenants: TenantAppCountDto[];
  apps: AppUsageDto[];
}

export interface UserStatsDto {
  total: number;
  active: number;
  inactive: number;
  suspended: number;
  locked: number;
  pendingVerification: number;
}
