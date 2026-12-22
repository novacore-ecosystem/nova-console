"use client";

import { useAppQuery } from "@/features/app/api/app.queries";

export function useAppDetailPage(appId: string) {
  const appQuery = useAppQuery(appId);

  return {
    app: appQuery.data ?? null,
    isLoading: appQuery.isLoading,
    isError: appQuery.isError,
  };
}
