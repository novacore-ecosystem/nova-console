/** Mirrors Tenancy's `AppListItemDto`. */
export interface AppSummaryDto {
  id: string;
  code: string;
  name: string;
  isActive: boolean;
  /** Part of the platform itself; only seeding sets it */
  isSystem: boolean;
  createdAt: string;
  revision: number;
}

/** Mirrors Tenancy's `AppDetailDto`; content and translations are read through the config tabs. */
export interface AppDetailDto {
  id: string;
  code: string;
  name: string;
  description: string | null;
  isActive: boolean;
  isSystem: boolean;
  createdAt: string;
  revision: number;
  settingsJson: string;
  languages: Array<string | null>;
}
