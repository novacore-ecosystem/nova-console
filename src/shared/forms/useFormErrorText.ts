"use client";

import { useCallback } from "react";

import { useAppTranslation } from "@/shared/i18n";
import { parseValidationMessage } from "@/shared/forms/validation-message";

/** Wrap a field's `errors.x?.message` with this — see `validation-message.ts` for the message format. */
export function useFormErrorText() {
  const { t } = useAppTranslation();

  return useCallback(
    (message: string | undefined) => {
      if (!message) return undefined;
      const { key, params } = parseValidationMessage(message);
      return t(key, undefined, params);
    },
    [t],
  );
}
