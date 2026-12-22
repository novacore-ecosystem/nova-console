import type { TranslationDictionary } from "@novacore-ecosystem/frontend-foundation";

import { en } from "@/shared/i18n/locales/en";
import { vi } from "@/shared/i18n/locales/vi";
import { zhCN } from "@/shared/i18n/locales/zh-CN";

/**
 * nova-console's own application dictionary, layered above frontend-foundation's
 * TRANSLATION_RESOURCES fallback (see rules/localization.md). Every locale is type-checked against
 * `locales/en.ts`, so a key added there without its `vi`/`zh-CN` translation fails to compile.
 * Values here take priority over the fallback bundle.
 */
export const APP_DICTIONARY: Record<string, TranslationDictionary> = {
  en,
  vi,
  "zh-CN": zhCN,
};
