/** Mirrors Tenancy's `AppListItemDto`. */
export interface AppSummaryDto {
  id: string;
  code: string;
  name: string;
  isActive: boolean;
  revision: number;
}

/** Mirrors Tenancy's `AppDetailDto`; content and translations are read through the config tabs. */
export interface AppDetailDto {
  id: string;
  code: string;
  name: string;
  description: string | null;
  isActive: boolean;
  revision: number;
  settingsJson: string;
  languages: Array<string | null>;
}
