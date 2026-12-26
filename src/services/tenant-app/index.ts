export { listTenantApps } from "./listTenantApps";
export { listTenantAppClients } from "./listTenantAppClients";
export { createTenantAppClient } from "./createTenantAppClient";
export { revokeTenantAppClient } from "./revokeTenantAppClient";
export { setTenantAppNote } from "./setTenantAppNote";
export { createTenantAppFirstAdmin } from "./createTenantAppFirstAdmin";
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
  TenantAppClientListItemDto,
  TenantAppStatus,
  TenantAppDetailDto,
  ResourceDto,
  RegistrationSettings,
  ConfigOwnerDto,
} from "./types";
