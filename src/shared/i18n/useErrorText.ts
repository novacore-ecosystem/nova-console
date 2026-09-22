"use client";

import { useCallback } from "react";
import { HttpError, translateError } from "@novacore/frontend-foundation";

import { useAppTranslation } from "@/shared/i18n/useAppTranslation";
import { useLocale } from "@/shared/i18n/useLocale";

/**
 * The one way a mutation/query error becomes user-facing text: backend `messageCode`s resolve through
 * the localized error catalog (`translateError`), anything else falls back to a generic localized line
 * rather than leaking a raw English `Error.message`. Returns `null` when there is no error.
 */
export function useErrorText() {
  const { t } = useAppTranslation();
  const { locale } = useLocale();

  return useCallback(
    (error: unknown): string | null => {
      if (!error) return null;
      if (error instanceof HttpError) {
        return translateError({ messageCode: error.code, message: error.message }, { locale });
      }
      return t("errors.generic", "Something went wrong. Please try again.");
    },
    [t, locale],
  );
}
