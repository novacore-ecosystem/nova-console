export { listTenantApps } from "./listTenantApps";
export { grantTenantApp } from "./grantTenantApp";
export { setTenantAppStatus } from "./setTenantAppStatus";
export {
  getTenantApp,
  getConfigOwner,
  type ConfigOwner,
  patchRegistration,
  resetRegistration,
  patchLanguage,
  resetLanguage,
  getResource,
  mergeResource,
  removeResource,
  BASE_LANGUAGE,
} from "./tenantAppConfig";
export type {
  TenantAppListItemDto,
  TenantAppStatus,
  TenantAppDetailDto,
  ResourceDto,
  RegistrationSettings,
  ConfigOwnerDto,
} from "./types";
