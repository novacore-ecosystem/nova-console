/** Mirrors Auth.API's `AppSummaryResponse` — listing shape, no translations. */
export interface AppSummaryDto {
  id: string;
  code: string;
  name: string;
  isActive: boolean;
}

/** Mirrors Auth.API's `AppTranslationResponse`. */
export interface AppTranslationDto {
  languageCode: string;
  displayName: string;
  description: string | null;
}

/** Mirrors Auth.API's `AppDetailResponse` — the App Management editing payload. */
export interface AppDetailDto {
  id: string;
  code: string;
  name: string;
  isActive: boolean;
  translations: AppTranslationDto[];
  createdAt: string;
  updatedAt: string;
}

/**
 * Mirrors `LanguageCodeConstant.SupportedLanguages` (Auth service) — the only two
 * language codes `PUT /auth/apps/{id}/translations` accepts. No endpoint returns this
 * set, so it's hardcoded here rather than fetched.
 */
export const APP_SUPPORTED_LANGUAGES = ["en", "vi"] as const;
