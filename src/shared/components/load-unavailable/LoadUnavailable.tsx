"use client";

import { RefreshButton, UnavailableState } from "@novacore-ecosystem/frontend-next-shadcn";

import { useAppTranslation } from "@/shared/i18n";

export interface LoadUnavailableProps {
  onRetry: () => void;
  isRetrying?: boolean;
  /** Overrides the default "could not load" line */
  description?: string;
  className?: string;
}

/** Quiet stand-in for a region whose data failed to load, styled like an empty list */
export function LoadUnavailable({ onRetry, isRetrying, description, className }: LoadUnavailableProps) {
  const { t } = useAppTranslation();

  return (
    <UnavailableState
      className={className}
      title={t("common.unavailable.title", "Could not load data")}
      description={description ?? t("common.unavailable.description", "Try again in a moment.")}
      action={
        <RefreshButton
          label={t("common.actions.refresh", "Refresh")}
          cooldownSeconds={5}
          isRefreshing={isRetrying}
          onRefresh={onRetry}
        />
      }
    />
  );
}
