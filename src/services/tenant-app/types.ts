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
  note: string | null;
}

/** Mirrors Tenancy's `TenantAppDetailDto`; `settingsJson` holds only the operational groups. */
export interface TenantAppDetailDto {
  id: string;
  tenantId: string;
  appId: string;
  appCode: string;
  status: TenantAppStatus;
  expiresAt: string | null;
  revision: number;
  settingsJson: string;
  languages: Array<string | null>;
  note: string | null;
}

/** Mirrors Tenancy's `ResourceDto`: what one level stores for a language, not the merged result. */
export interface ResourceDto {
  language: string;
  configurationJson: string;
  dictionaryJson: string;
  baseConfigurationJson: string;
  baseDictionaryJson: string;
}

export interface RegistrationSettings {
  requireApproval?: boolean | null;
  fields?: {
    displayName?: { required?: boolean | null } | null;
    phone?: { required?: boolean | null } | null;
  } | null;
}

/** What an app and a tenant app share: the operational groups and the languages that have content. */
export interface ConfigOwnerDto {
  id: string;
  revision: number;
  settingsJson: string;
  languages: Array<string | null>;
}

/** Mirrors Tenancy's `TenantAppClientListItemDto`; only the public key is ever returned. */
export interface TenantAppClientListItemDto {
  id: string;
  name: string;
  publicKey: string;
  status: "Active" | "Revoked";
  expiresAt: string | null;
}

/** Mirrors Tenancy's `TenantAppAdminDto`; `status` is the account status */
export interface TenantAppAdminDto {
  id: string;
  email: string;
  name: string;
  status: string;
}

export type AdminEmailState = "Available" | "Invited" | "Admin" | "Taken";
