export { listTenantApps } from "@/services/tenant-app/listTenantApps";
export { setTenantAppStatus } from "@/services/tenant-app/setTenantAppStatus";
export {
  getTenantApp,
  patchRegistration,
  resetRegistration,
  patchLanguage,
  resetLanguage,
  getResource,
  mergeResource,
  BASE_LANGUAGE,
} from "@/services/tenant-app/tenantAppConfig";
export type {
  TenantAppListItemDto,
  TenantAppStatus,
  TenantAppDetailDto,
  ResourceDto,
  RegistrationSettings,
} from "@/services/tenant-app/types";
